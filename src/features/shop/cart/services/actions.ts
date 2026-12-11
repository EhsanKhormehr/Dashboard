"use server";

import { getCurrentUser } from "@/features/auth/utils/getCurrentUser";
import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const cartItemInputSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(99).default(1),
});

const updateCartItemSchema = z.object({
  cartItemId: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
});

export type CartItemData = {
  id: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    stock: number;
    thumbnail: string;
  };
};

export type CartData = {
  items: CartItemData[];
  itemCount: number;
  subTotal: number;
};

export const getCart = async (): Promise<CartData | null> => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await getCurrentUser();
      if (!currentUser) return null;

      const cart = await prisma.cart.findUnique({
        where: { userId: currentUser.id },
        include: {
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                  price: true,
                  stock: true,
                  thumbnail: true,
                },
              },
            },
          },
        },
      });

      if (!cart) {
        return { items: [], itemCount: 0, subTotal: 0 };
      }

      const items: CartItemData[] = cart.items.map((item) => {
        const unitPrice = Math.round(item.product.price);
        return {
          id: item.id,
          quantity: item.quantity,
          unitPrice,
          totalPrice: unitPrice * item.quantity,
          product: item.product,
        };
      });

      return {
        items,
        itemCount: items.reduce((total, item) => total + item.quantity, 0),
        subTotal: items.reduce((total, item) => total + item.totalPrice, 0),
      };
    },
  });
};

export const addToCart = async (data: z.input<typeof cartItemInputSchema>) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await getCurrentUser();
      if (!currentUser) {
        throw new Error("Please sign in before adding products to your cart.");
      }
      const validatedData = cartItemInputSchema.parse(data);

      return prisma.$transaction(async (tx) => {
        const product = await tx.product.findUnique({
          where: { id: validatedData.productId },
          select: { id: true, name: true, stock: true },
        });

        if (!product) throw new Error("Product not found.");
        if (product.stock < 1) throw new Error("This product is out of stock.");

        const cart = await tx.cart.upsert({
          where: { userId: currentUser.id },
          create: { userId: currentUser.id },
          update: {},
        });

        const existingItem = await tx.cartItem.findUnique({
          where: {
            cartId_productId: {
              cartId: cart.id,
              productId: product.id,
            },
          },
        });

        const nextQuantity = (existingItem?.quantity ?? 0) + validatedData.quantity;
        if (nextQuantity > product.stock) {
          throw new Error(`Only ${product.stock} unit(s) of ${product.name} are available.`);
        }

        await tx.cartItem.upsert({
          where: {
            cartId_productId: {
              cartId: cart.id,
              productId: product.id,
            },
          },
          create: {
            cartId: cart.id,
            productId: product.id,
            quantity: validatedData.quantity,
          },
          update: { quantity: nextQuantity },
        });

        return { success: true };
      });
    },
  });
};

export const updateCartItemQuantity = async (
  data: z.input<typeof updateCartItemSchema>,
) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedData = updateCartItemSchema.parse(data);

      return prisma.$transaction(async (tx) => {
        const cart = await tx.cart.findUnique({
          where: { userId: currentUser.id },
          select: { id: true },
        });

        if (!cart) throw new Error("Cart not found.");

        const cartItem = await tx.cartItem.findFirst({
          where: { id: validatedData.cartItemId, cartId: cart.id },
          include: { product: { select: { name: true, stock: true } } },
        });

        if (!cartItem) throw new Error("Cart item not found.");
        if (validatedData.quantity > cartItem.product.stock) {
          throw new Error(`Only ${cartItem.product.stock} unit(s) of ${cartItem.product.name} are available.`);
        }

        await tx.cartItem.update({
          where: { id: cartItem.id },
          data: { quantity: validatedData.quantity },
        });

        return { success: true };
      });
    },
  });
};

export const removeCartItem = async (cartItemId: string) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const cart = await prisma.cart.findUnique({
        where: { userId: currentUser.id },
        select: { id: true },
      });

      if (!cart) throw new Error("Cart not found.");

      await prisma.cartItem.deleteMany({
        where: { id: cartItemId, cartId: cart.id },
      });

      return { success: true };
    },
  });
};
