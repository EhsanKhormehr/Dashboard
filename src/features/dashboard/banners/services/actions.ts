"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { bannerSchema, type BannerFormValues } from "../types/schema";

const refreshBannerPages = () => {
  revalidatePath("/", "page");
  revalidatePath("/dashboard/banners", "page");
};

export const getAllBanners = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return prisma.banner.findMany({
        orderBy: [
          { type: "asc" },
          { sortOrder: "asc" },
          { createdAt: "asc" },
        ],
      });
    },
  });
};

export const getBannerById = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      if (!id) throw new Error("Banner id is required");

      return prisma.banner.findUnique({
        where: { id },
      });
    },
  });
};

export const createBanner = async (input: BannerFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const data = bannerSchema.parse(input);

      const lastBanner = await prisma.banner.findFirst({
        where: { type: data.type },
        orderBy: { sortOrder: "desc" },
        select: { sortOrder: true },
      });

      const sortOrder =
        data.sortOrder === 0 ? (lastBanner?.sortOrder ?? 0) + 1 : data.sortOrder;

      const banner = await prisma.banner.create({
        data: {
          ...data,
          sortOrder,
        },
      });
      refreshBannerPages();

      return banner;
    },
  });
};

export const updateBanner = async (id: string, input: BannerFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const bannerId = z.string().min(1).parse(id);
      const data = bannerSchema.parse(input);

      const banner = await prisma.banner.update({
        where: { id: bannerId },
        data,
      });

      refreshBannerPages();
      return banner;
    },
  });
};

export const toggleBannerActive = async (input: {
  id: string;
  isActive: boolean;
}) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const { id, isActive } = z
        .object({
          id: z.string().min(1),
          isActive: z.boolean(),
        })
        .parse(input);

      const banner = await prisma.banner.update({
        where: { id },
        data: { isActive },
      });

      refreshBannerPages();
      return banner;
    },
  });
};

export const deleteBanner = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const bannerId = z.string().min(1).parse(id);
      const banner = await prisma.banner.delete({
        where: { id: bannerId },
      });

      refreshBannerPages();
      return banner;
    },
  });
};
