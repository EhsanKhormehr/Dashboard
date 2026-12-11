"use server";

import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";

export const getOrders = async () => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();

      return prisma.order.findMany({
        where: { userId: currentUser.id },
        orderBy: { createdAt: "desc" },
        include: {
          _count: {
            select: { items: true },
          },
        },
      });
    },
  });
};

export const getOrderById = async (orderId: string) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();

      return prisma.order.findFirst({
        where: {
          id: orderId,
          userId: currentUser.id,
        },
        include: {
          items: {
            orderBy: { createdAt: "asc" },
          },
        },
      });
    },
  });
};
