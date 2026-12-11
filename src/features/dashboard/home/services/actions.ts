"use server";

import { prisma } from "@/lib/prisma";
import { executeAction } from "@/lib/executeAction";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import z from "zod";

const salesPeriodSchema = z.enum(["7d", "30d", "12m"]);

export type DashboardSalesPeriod = z.infer<typeof salesPeriodSchema>;

export type DashboardSalesPoint = {
  label: string;
  sales: number;
};

export const getDashboardOverview = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const [totalUsers, totalProducts, totalOrders, revenue, recentOrders] =
        await Promise.all([
          prisma.user.count({
            where: { role: "USER" },
          }),

          prisma.product.count(),

          prisma.order.count(),

          prisma.order.aggregate({
            where: { paymentStatus: "PAID" },
            _sum: { totalAmount: true },
          }),

          prisma.order.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            select: {
              id: true,
              orderNumber: true,
              customerName: true,
              city: true,
              province: true,
              createdAt: true,
              totalAmount: true,
              status: true,
              items: {
                select: {
                  productName: true,
                  quantity: true,
                },
              },
            },
          }),
        ]);

      return {
        stats: {
          totalUsers,
          totalProducts,
          totalOrders,
          paidRevenue: revenue._sum.totalAmount ?? 0,
        },
        recentOrders,
      };
    },
  });
};

const getDateKey = (date: Date) => {
  return date.toISOString().slice(0, 10);
};

const getMonthKey = (date: Date) => {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(
    2,
    "0",
  )}`;
};

const getSalesBuckets = (period: DashboardSalesPeriod, now: Date) => {
  if (period === "12m") {
    const startDate = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11, 1),
    );

    const buckets = Array.from({ length: 12 }, (_, index) => {
      const date = new Date(
        Date.UTC(
          startDate.getUTCFullYear(),
          startDate.getUTCMonth() + index,
          1,
        ),
      );

      return {
        key: getMonthKey(date),
        label: date.toLocaleDateString("en-US", {
          month: "short",
          year: "2-digit",
          timeZone: "UTC",
        }),
      };
    });

    return { startDate, buckets };
  }

  const days = period === "7d" ? 7 : 30;

  const today = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );

  const startDate = new Date(today);
  startDate.setUTCDate(startDate.getUTCDate() - days + 1);

  const buckets = Array.from({ length: days }, (_, index) => {
    const date = new Date(startDate);
    date.setUTCDate(startDate.getUTCDate() + index);

    return {
      key: getDateKey(date),
      label: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }),
    };
  });

  return { startDate, buckets };
};

export const getDashboardSales = async (
  period: DashboardSalesPeriod = "12m",
) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const selectedPeriod = salesPeriodSchema.parse(period);
      const now = new Date();

      const { startDate, buckets } = getSalesBuckets(selectedPeriod, now);

      const orders = await prisma.order.findMany({
        where: {
          paymentStatus: "PAID",
          createdAt: {
            gte: startDate,
            lte: now,
          },
        },
        select: {
          totalAmount: true,
          createdAt: true,
        },
      });

      const totals = new Map<string, number>();

      buckets.forEach(({ key }) => {
        totals.set(key, 0);
      });

      orders.forEach((order) => {
        const key =
          selectedPeriod === "12m"
            ? getMonthKey(order.createdAt)
            : getDateKey(order.createdAt);

        totals.set(key, (totals.get(key) ?? 0) + order.totalAmount);
      });

      return buckets.map(({ key, label }) => ({
        label,
        sales: totals.get(key) ?? 0,
      }));
    },
  });
};
