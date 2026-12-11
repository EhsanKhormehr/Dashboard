"use server";

import { randomBytes } from "node:crypto";
import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { SHIPPING_COST } from "../types/constants";
import { z } from "zod";

const placeOrderSchema = z.object({
  addressId: z.string().min(1),
  deliveryMethod: z.enum(["STANDARD", "EXPRESS"]),
});

export type PlaceOrderInput = z.infer<typeof placeOrderSchema>;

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
        const shippingCost = SHIPPING_COST[validatedData.deliveryMethod];
        const orderNumber = `ORD-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`;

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
            throw new Error(`${item.productName} is no longer available in the requested quantity.`);
          }
        }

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
            shippingCost,
            totalAmount: subTotal + shippingCost,
            status: "PROCESSING",
            paymentStatus: "PAID",
            paymentMethod: "ONLINE",
            transactionId: `DEMO-${orderNumber}`,
            userId: currentUser.id,
            items: {
              create: orderItems,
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
