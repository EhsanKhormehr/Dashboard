"use server";

import { prisma } from "@/lib/prisma";
import { executeAction } from "@/lib/executeAction";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import { LOW_STOCK_THRESHOLD } from "../lib/stock";
import z from "zod";
import { stockSchema } from "../../products/types/schema";

export const getStockSummary = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const [total, lowStock, outOfStock] = await prisma.$transaction([
        prisma.product.count(),
        prisma.product.count({
          where: { stock: { gt: 0, lte: LOW_STOCK_THRESHOLD } },
        }),
        prisma.product.count({ where: { stock: { lte: 0 } } }),
      ]);
      return { total, lowStock, outOfStock };
    },
  });
};

export const updateProductStock = async (input: {
  id: string;
  stock: number;
  previousStock: number;
}) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const { id, stock, previousStock } = z
        .object({
          id: z.string().min(1),
          stock: stockSchema,
          previousStock: z.number().int().min(-2147483648).max(2147483647),
        })
        .parse(input);

      const result = await prisma.product.updateMany({
        where: { id, stock: previousStock },
        data: { stock },
      });

      return { updated: result.count === 1 };
    },
  });
};
