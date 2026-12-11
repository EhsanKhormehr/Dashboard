"use server";

import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";

export const getAccountDashboardData = async () => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const userWhere = { userId: currentUser.id };

      const [
        totalOrders,
        activeOrders,
        paidOrdersTotal,
        purchasedItemsTotal,
        deliveredItemsTotal,
        openTickets,
        totalTickets,
        recentOrders,
        recentTickets,
        addresses,
      ] = await Promise.all([
        prisma.order.count({ where: userWhere }),
        prisma.order.count({
          where: {
            ...userWhere,
            status: { in: ["PENDING", "PROCESSING", "SHIPPED"] },
          },
        }),
        prisma.order.aggregate({
          where: { ...userWhere, paymentStatus: "PAID" },
          _sum: { totalAmount: true },
        }),
        prisma.orderItem.aggregate({
          where: {
            order: {
              userId: currentUser.id,
              status: { not: "CANCELLED" },
            },
          },
          _sum: { quantity: true },
        }),
        prisma.orderItem.aggregate({
          where: {
            order: {
              userId: currentUser.id,
              status: "DELIVERED",
            },
          },
          _sum: { quantity: true },
        }),
        prisma.ticket.count({
          where: {
            ...userWhere,
            status: { in: ["OPEN", "PENDING"] },
          },
        }),
        prisma.ticket.count({ where: userWhere }),
        prisma.order.findMany({
          where: userWhere,
          orderBy: { createdAt: "desc" },
          take: 4,
          select: {
            id: true,
            orderNumber: true,
            createdAt: true,
            totalAmount: true,
            status: true,
            paymentStatus: true,
            items: {
              orderBy: { createdAt: "desc" },
              select: {
                id: true,
                productName: true,
                productImage: true,
                unitPrice: true,
                quantity: true,
                totalPrice: true,
                product: {
                  select: { slug: true },
                },
              },
            },
          },
        }),
        prisma.ticket.findMany({
          where: userWhere,
          orderBy: { updatedAt: "desc" },
          take: 4,
          select: {
            id: true,
            subject: true,
            category: true,
            status: true,
            updatedAt: true,
            messages: {
              orderBy: { createdAt: "desc" },
              take: 1,
              select: {
                message: true,
                createdAt: true,
                isAdmin: true,
              },
            },
          },
        }),
        prisma.address.findMany({
          where: userWhere,
          orderBy: [{ isDefault: "desc" }, { updatedAt: "desc" }],
          take: 2,
          select: {
            id: true,
            addressLabel: true,
            province: true,
            city: true,
            street: true,
            buildingNo: true,
            unit: true,
            postalCode: true,
            recipientName: true,
            phoneNumber: true,
            isDefault: true,
          },
        }),
      ]);

      const recentProducts = recentOrders
        .filter((order) => order.status !== "CANCELLED")
        .flatMap((order) =>
          order.items.map((item) => ({
            ...item,
            orderId: order.id,
            orderNumber: order.orderNumber,
            orderStatus: order.status,
            purchasedAt: order.createdAt,
          })),
        )
        .slice(0, 4);

      return {
        stats: {
          totalSpent: paidOrdersTotal._sum.totalAmount ?? 0,
          totalOrders,
          activeOrders,
          purchasedItems: purchasedItemsTotal._sum.quantity ?? 0,
          deliveredItems: deliveredItemsTotal._sum.quantity ?? 0,
          openTickets,
          totalTickets,
        },
        recentOrders: recentOrders.map((order) => ({
          ...order,
          itemCount: order.items.reduce((total, item) => total + item.quantity, 0),
        })),
        recentProducts,
        recentTickets,
        addresses,
      };
    },
  });
};
