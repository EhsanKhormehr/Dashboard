"use server";

import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";

export const getShopMenus = async () => {
  return executeAction({
    actionFn: async () => {
      return prisma.menu.findMany({
        orderBy: [{ createdAt: "asc" }, { id: "asc" }],
        select: {
          id: true,
          name: true,
          href: true,
          subMenus: {
            orderBy: [{ createdAt: "asc" }, { id: "asc" }],
            select: {
              id: true,
              name: true,
              href: true,
            },
          },
        },
      });
    },
  });
};
