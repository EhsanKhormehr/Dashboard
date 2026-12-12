"use server";

import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { Prisma } from "../../../../../generated/prisma/client";
import {
  OrderStatus,
  PaymentStatus,
  type OrderStatus as OrderStatusValue,
  type PaymentStatus as PaymentStatusValue,
} from "../../../../../generated/prisma/enums";
import { z } from "zod";

export type GetOrdersParams = {
  search?: string;
  status?: string;
  paymentStatus?: string;
  perPage?: string;
  page?: string;
  userId?: string;
};

const updateOrderSchema = z.object({
  orderId: z.string().min(1, "Order id is required"),
  status: z.enum(["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"]),
  paymentStatus: z.enum(["UNPAID", "PAID", "FAILED"]),
  trackingCode: z.string().trim().max(100, "Tracking code is too long").optional(),
  note: z.string().trim().max(500, "Status note is too long").optional(),
});

export type UpdateOrderInput = z.infer<typeof updateOrderSchema>;

const isOrderStatus = (value: string): value is OrderStatusValue =>
  Object.values(OrderStatus).includes(value as OrderStatusValue);

const isPaymentStatus = (value: string): value is PaymentStatusValue =>
  Object.values(PaymentStatus).includes(value as PaymentStatusValue);

export const getAllOrders = async (params: GetOrdersParams) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const requestedPage = Math.max(1, Number.parseInt(params.page || "1", 10) || 1);
      const perPage = Math.min(
        48,
        Math.max(1, Number.parseInt(params.perPage || "12", 10) || 12),
      );
      const search = params.search?.trim();

      const where: Prisma.OrderWhereInput = {};

      if (params.userId) where.userId = params.userId;

      if (search) {
        where.OR = [
          { orderNumber: { contains: search, mode: "insensitive" } },
          { customerName: { contains: search, mode: "insensitive" } },
          { customerEmail: { contains: search, mode: "insensitive" } },
          { customerPhone: { contains: search, mode: "insensitive" } },
          { recipientName: { contains: search, mode: "insensitive" } },
        ];
      }

      if (params.status && params.status !== "DEFAULT" && isOrderStatus(params.status)) {
        where.status = params.status;
      }

      if (
        params.paymentStatus &&
        params.paymentStatus !== "DEFAULT" &&
        isPaymentStatus(params.paymentStatus)
      ) {
        where.paymentStatus = params.paymentStatus;
      }

      const totalCount = await prisma.order.count({ where });
      const totalPages = Math.ceil(totalCount / perPage);
      const page = totalPages === 0 ? 1 : Math.min(requestedPage, totalPages);

      const orders = await prisma.order.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * perPage,
        take: perPage,
        include: {
          user: {
            select: {
              id: true,
              userName: true,
              firstName: true,
              lastName: true,
              email: true,
              phoneNumber: true,
            },
          },
          _count: {
            select: { items: true },
          },
        },
      });

      return {
        orders,
        totalCount,
        page,
        perPage,
        totalPages,
      };
    },
  });
};

export const getOrdersStats = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const [
        totalOrders,
        pendingOrders,
        processingOrders,
        shippedOrders,
        deliveredOrders,
        cancelledOrders,
        revenue,
      ] = await Promise.all([
        prisma.order.count(),
        prisma.order.count({ where: { status: "PENDING" } }),
        prisma.order.count({ where: { status: "PROCESSING" } }),
        prisma.order.count({ where: { status: "SHIPPED" } }),
        prisma.order.count({ where: { status: "DELIVERED" } }),
        prisma.order.count({ where: { status: "CANCELLED" } }),
        prisma.order.aggregate({
          where: {
            paymentStatus: "PAID",
            status: { not: "CANCELLED" },
          },
          _sum: { totalAmount: true },
        }),
      ]);

      return {
        totalOrders,
        pendingOrders,
        processingOrders,
        shippedOrders,
        deliveredOrders,
        cancelledOrders,
        totalRevenue: revenue._sum.totalAmount ?? 0,
      };
    },
  });
};

export const getOrderById = async (orderId: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      if (!orderId) {
        throw new Error("Order id is required");
      }

      return prisma.order.findUnique({
        where: { id: orderId },
        include: {
          user: {
            select: {
              id: true,
              userName: true,
              firstName: true,
              lastName: true,
              email: true,
              phoneNumber: true,
            },
          },
          items: {
            orderBy: { createdAt: "asc" },
          },
          statusHistory: {
            orderBy: { createdAt: "asc" },
            include: {
              changedBy: {
                select: {
                  id: true,
                  userName: true,
                  firstName: true,
                  lastName: true,
                  role: true,
                },
              },
            },
          },
        },
      });
    },
  });
};

export const updateOrder = async (input: UpdateOrderInput) => {
  return executeAction({
    actionFn: async () => {
      const admin = await requireAdmin();
      const data = updateOrderSchema.parse(input);

      return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({
          where: { id: data.orderId },
          include: {
            items: {
              select: {
                productId: true,
                productName: true,
                quantity: true,
              },
            },
          },
        });

        if (!order) {
          throw new Error("Order not found");
        }

        const wasCancelled = order.status === "CANCELLED";
        const willBeCancelled = data.status === "CANCELLED";

        if (willBeCancelled && !wasCancelled) {
          if (order.status === "SHIPPED" || order.status === "DELIVERED") {
            throw new Error("Shipped or delivered orders cannot be cancelled here.");
          }

          // Return reserved stock when an order is cancelled.
          for (const item of order.items) {
            if (!item.productId) continue;

            await tx.product.updateMany({
              where: { id: item.productId },
              data: { stock: { increment: item.quantity } },
            });
          }
        }

        if (wasCancelled && !willBeCancelled) {
          // Re-reserve stock before reopening a cancelled order.
          for (const item of order.items) {
            if (!item.productId) {
              throw new Error(`${item.productName} is no longer available.`);
            }

            const stockUpdate = await tx.product.updateMany({
              where: {
                id: item.productId,
                stock: { gte: item.quantity },
              },
              data: { stock: { decrement: item.quantity } },
            });

            if (stockUpdate.count !== 1) {
              throw new Error(`Not enough stock to reopen the order for ${item.productName}.`);
            }
          }
        }

        const updatedOrder = await tx.order.update({
          where: { id: data.orderId },
          data: {
            status: data.status,
            paymentStatus: data.paymentStatus,
            trackingCode: data.trackingCode?.trim() || null,
          },
        });

        if (order.status !== data.status) {
          await tx.orderStatusHistory.create({
            data: {
              orderId: order.id,
              fromStatus: order.status,
              toStatus: data.status,
              note: data.note?.trim() || null,
              changedById: admin.id,
              changedByRole: admin.role,
            },
          });
        }

        return updatedOrder;
      });
    },
  });
};
