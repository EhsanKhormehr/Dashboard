"use server";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { CategoryFormValues } from "../types/schema";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";

export const createCategory = async (data: CategoryFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.category.create({
        data: {
          name: data.name,
          slug: data.slug,
          icon: data.icon,
          attributes: {
            create: data.attributes.map((attribute) => ({
              name: attribute.name,
              slug: attribute.slug,
              type: attribute.type,
              required: attribute.required,
              options:
                attribute.type === "SELECT"
                  ? (attribute.options ?? "")
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                  : [],
            })),
          },
        },
      });
    },
  });
};

export const getCategories = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.category.findMany({
        orderBy: {
          createdAt: "desc",
        },
        include: {
          _count: {
            select: {
              attributes: true,
            },
          },
        },
      });
    },
  });
};

export const deleteCategory = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.category.delete({
        where: {
          id: id,
        },
      });
    },
  });
};

export const editCategory = async (id: string, data: CategoryFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.category.update({
        where: {
          id,
        },
        data: {
          name: data.name,
          slug: data.slug,
          attributes: {
            deleteMany: {},
            create: data.attributes.map((attribute) => ({
              name: attribute.name,
              slug: attribute.slug,
              type: attribute.type,
              required: attribute.required,
              options:
                attribute.type === "SELECT"
                  ? (attribute.options ?? "")
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                  : [],
            })),
          },
        },
      });
    },
  });
};

export const getPaginatedCategories = async (page = 1) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const perPage = 12;

      const totalCount = await prisma.category.count();

      const totalPages = Math.ceil(totalCount / perPage);

      const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

      const skip = (currentPage - 1) * perPage;

      const categories = await prisma.category.findMany({
        skip,
        take: perPage,
        orderBy: [{ createdAt: "desc" }, { id: "asc" }],
        include: {
          _count: {
            select: {
              attributes: true,
              products: true,
            },
          },
        },
      });

      return {
        categories,
        totalCount,
        totalPages,
        currentPage,
        perPage,
      };
    },
  });
};
