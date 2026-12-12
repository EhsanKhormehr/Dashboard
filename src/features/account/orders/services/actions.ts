"use server";

import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { Prisma } from "../../../../../generated/prisma/client";
import type { OrderStatus } from "../../../../../generated/prisma/enums";

type GetOrdersParams = {
  search?: string;
  status?: OrderStatus | "DEFAULT";
  sort?: "newest" | "oldest";
  perPage?: string;
  page?: string;
};

const allowedPageSizes = [12, 24, 48];
const allowedStatuses = new Set([
  "PENDING",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
]);

export const getOrders = async (params: GetOrdersParams = {}) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const parsedPerPage = Number.parseInt(params.perPage ?? "12", 10);
      const perPage = allowedPageSizes.includes(parsedPerPage)
        ? parsedPerPage
        : 12;
      const requestedPage = Math.max(
        1,
        Number.parseInt(params.page ?? "1", 10) || 1,
      );
      const search = params.search?.trim().slice(0, 100);

      const where: Prisma.OrderWhereInput = {
        userId: currentUser.id,
      };

      if (search) {
        where.orderNumber = {
          contains: search,
          mode: "insensitive",
        };
      }

      if (params.status && allowedStatuses.has(params.status)) {
        where.status = params.status as OrderStatus;
      }

      const totalCount = await prisma.order.count({ where });
      const totalPages = Math.ceil(totalCount / perPage);
      const page = totalPages > 0 ? Math.min(requestedPage, totalPages) : 1;
      const sort = params.sort === "oldest" ? "asc" : "desc";

      const orders = await prisma.order.findMany({
        where,
        orderBy: { createdAt: sort },
        skip: (page - 1) * perPage,
        take: perPage,
        select: {
          id: true,
          orderNumber: true,
          createdAt: true,
          totalAmount: true,
          status: true,
          paymentStatus: true,
          items: {
            select: {
              quantity: true,
            },
          },
        },
      });

      return {
        orders: orders.map(({ items, ...order }) => ({
          ...order,
          itemCount: items.reduce((total, item) => total + item.quantity, 0),
        })),
        totalCount,
        page,
        perPage,
        totalPages,
      };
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
