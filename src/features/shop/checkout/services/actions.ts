"use server";

import { randomBytes } from "node:crypto";
import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { SHIPPING_COST } from "../types/constants";
import { z } from "zod";

const discountCodeInputSchema = z
  .string()
  .trim()
  .min(2, "Please enter a discount code.")
  .max(32, "Discount code is too long.")
  .regex(/^[a-zA-Z0-9_-]+$/, "Invalid discount code.")
  .transform((value) => value.toUpperCase());

const placeOrderSchema = z
  .object({
    addressId: z.string().min(1),
    deliveryMethod: z.enum(["STANDARD", "EXPRESS"]),
    expectedSubTotal: z.number().int().min(0),
    discountCode: discountCodeInputSchema.optional(),
    expectedDiscountAmount: z.number().int().min(0).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.discountCode && data.expectedDiscountAmount === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["expectedDiscountAmount"],
        message: "Please apply the discount code again.",
      });
    }

    if (!data.discountCode && data.expectedDiscountAmount !== undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["expectedDiscountAmount"],
        message: "A discount amount requires a discount code.",
      });
    }
  });

export type PlaceOrderInput = z.infer<typeof placeOrderSchema>;

export type DiscountPreview = {
  code: string;
  name: string;
  discountType: "FIXED" | "PERCENTAGE";
  discountValue: number;
  discountAmount: number;
};

type DiscountRecord = {
  code: string;
  name: string;
  isActive: boolean;
  discountType: "FIXED" | "PERCENTAGE";
  amount: number | null;
  percentage: number | null;
  usageLimit: number;
  usageCount: number;
  startDate: Date;
  endDate: Date;
};

const getDiscountPreview = (
  discount: DiscountRecord,
  subTotal: number,
  now: Date,
): DiscountPreview => {
  if (!discount.isActive) {
    throw new Error("This discount code is disabled.");
  }

  if (now < discount.startDate) {
    throw new Error("This discount code is not available yet.");
  }

  if (now >= discount.endDate) {
    throw new Error("This discount code has expired.");
  }

  if (discount.usageCount >= discount.usageLimit) {
    throw new Error("This discount code has reached its usage limit.");
  }

  const discountValue =
    discount.discountType === "FIXED"
      ? discount.amount ?? 0
      : discount.percentage ?? 0;

  if (discountValue <= 0) {
    throw new Error("This discount code is not configured correctly.");
  }

  const calculatedDiscount =
    discount.discountType === "FIXED"
      ? discountValue
      : Math.round((subTotal * discountValue) / 100);

  const discountAmount = Math.min(subTotal, calculatedDiscount);

  if (discountAmount <= 0) {
    throw new Error("This discount code does not apply to the current order.");
  }

  return {
    code: discount.code,
    name: discount.name,
    discountType: discount.discountType,
    discountValue,
    discountAmount,
  };
};

export const validateDiscountCode = async (input: string) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const code = discountCodeInputSchema.parse(input);

      const cart = await prisma.cart.findUnique({
        where: { userId: currentUser.id },
        include: {
          items: {
            include: {
              product: {
                select: { price: true },
              },
            },
          },
        },
      });

      if (!cart || cart.items.length === 0) {
        throw new Error("Your cart is empty.");
      }

      const subTotal = cart.items.reduce(
        (total, item) => total + Math.round(item.product.price) * item.quantity,
        0,
      );

      const discount = await prisma.discountCode.findFirst({
        where: { code: { equals: code, mode: "insensitive" } },
      });

      if (!discount) {
        throw new Error("This discount code is invalid.");
      }

      return getDiscountPreview(discount, subTotal, new Date());
    },
  });
};

export const placeOrder = async (data: PlaceOrderInput) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedData = placeOrderSchema.parse(data);

      return prisma.$transaction(async (tx) => {
        const [address, cart] = await Promise.all([
          tx.address.findFirst({
            where: {
              id: validatedData.addressId,
              userId: currentUser.id,
            },
          }),
          tx.cart.findUnique({
            where: { userId: currentUser.id },
            include: {
              items: {
                include: {
                  product: {
                    select: {
                      id: true,
                      name: true,
                      price: true,
                      stock: true,
                      thumbnail: true,
                    },
                  },
                },
              },
            },
          }),
        ]);

        if (!address) throw new Error("Please select a valid delivery address.");
        if (!cart || cart.items.length === 0) throw new Error("Your cart is empty.");

        const orderItems = cart.items.map((item) => {
          if (item.quantity > item.product.stock) {
            throw new Error(
              `${item.product.name} does not have enough stock. Available: ${item.product.stock}.`,
            );
          }

          const unitPrice = Math.round(item.product.price);
          return {
            productId: item.product.id,
            productName: item.product.name,
            productImage: item.product.thumbnail || null,
            unitPrice,
            quantity: item.quantity,
            totalPrice: unitPrice * item.quantity,
          };
        });

        const subTotal = orderItems.reduce(
          (total, item) => total + item.totalPrice,
          0,
        );
        if (validatedData.expectedSubTotal !== subTotal) {
          throw new Error("Your cart has changed. Please refresh checkout and try again.");
        }

        const shippingCost = SHIPPING_COST[validatedData.deliveryMethod];
        const now = new Date();
        let appliedDiscount: DiscountPreview | null = null;

        if (validatedData.discountCode) {
          const discount = await tx.discountCode.findFirst({
            where: { code: { equals: validatedData.discountCode, mode: "insensitive" } },
          });

          if (!discount) {
            throw new Error("This discount code is no longer available.");
          }

          appliedDiscount = getDiscountPreview(discount, subTotal, now);

          if (appliedDiscount.discountAmount !== validatedData.expectedDiscountAmount) {
            throw new Error("The discount amount has changed. Please apply the code again.");
          }

          // Atomic usage update prevents concurrent orders from exceeding the limit.
          const usageUpdate = await tx.discountCode.updateMany({
            where: {
              id: discount.id,
              code: discount.code,
              isActive: true,
              discountType: discount.discountType,
              amount: discount.amount,
              percentage: discount.percentage,
              usageLimit: discount.usageLimit,
              startDate: { equals: discount.startDate, lte: now },
              endDate: { equals: discount.endDate, gt: now },
              usageCount: { lt: discount.usageLimit },
            },
            data: {
              usageCount: { increment: 1 },
            },
          });

          if (usageUpdate.count !== 1) {
            throw new Error("This discount code is no longer available.");
          }
        }

        // Reduce stock inside the same transaction so the order is rolled back
        // if any product is no longer available.
        for (const item of orderItems) {
          const stockUpdate = await tx.product.updateMany({
            where: {
              id: item.productId,
              stock: { gte: item.quantity },
            },
            data: {
              stock: { decrement: item.quantity },
            },
          });

          if (stockUpdate.count !== 1) {
            throw new Error(
              `${item.productName} is no longer available in the requested quantity.`,
            );
          }
        }

        const discountAmount = appliedDiscount?.discountAmount ?? 0;
        const orderNumber = `ORD-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`;

        const order = await tx.order.create({
          data: {
            orderNumber,
            customerName: currentUser.userName,
            customerPhone: address.phoneNumber,
            customerEmail: currentUser.email,
            province: address.province,
            city: address.city,
            street: address.street,
            buildingNo: address.buildingNo,
            unit: address.unit,
            postalCode: address.postalCode,
            recipientName: address.recipientName,
            subTotal,
            discountCode: appliedDiscount?.code ?? null,
            discountAmount,
            shippingCost,
            totalAmount: subTotal - discountAmount + shippingCost,
            status: "PROCESSING",
            paymentStatus: "PAID",
            paymentMethod: "ONLINE",
            transactionId: `DEMO-${orderNumber}`,
            userId: currentUser.id,
            items: {
              create: orderItems,
            },
            statusHistory: {
              create: {
                fromStatus: null,
                toStatus: "PROCESSING",
                note: "Order placed",
                changedById: currentUser.id,
                changedByRole: currentUser.role,
              },
            },
          },
          select: {
            id: true,
            orderNumber: true,
          },
        });

        await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

        return order;
      });
    },
  });
};
