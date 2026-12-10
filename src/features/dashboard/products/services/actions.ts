"use server";
import { prisma } from "@/lib/prisma";
import {
  DiscountCodeFormValues,
  NewBrandFormValues,
  ProductFormValues,
} from "../types/schema";
import { executeAction } from "@/lib/executeAction";
import { Prisma } from "../../../../../generated/prisma/client";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import { CommentStatus } from "../../../../../generated/prisma/enums";
import { ProductCommentWhereInput } from "../../../../../generated/prisma/models";
import getDiscountStatus from "@/lib/getDiscountStatus";
import { LOW_STOCK_THRESHOLD } from "../../product-stock/lib/stock";
type FilteredProductsParams = {
  search?: string;
  status?: string;
  category?: string;
  sortBy?: string;
  perPage?: string;
  page?: string;
};

type ProductCommentsParams = {
  search?: string;
  status?: CommentStatus | "DEFAULT";
  perPage?: string;
  page?: string;
};

export const getCategoryAttributes = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      if (!id) {
        throw new Error("Category id is required");
      }
      return prisma.category.findUnique({
        where: {
          id,
        },
        include: {
          attributes: true,
        },
      });
    },
  });
};

export const createNewProduct = async (data: ProductFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const categoryAttributes = await prisma.categoryAttribute.findMany({
        where: {
          categoryId: data.categoryId,
        },
        select: {
          id: true,
          slug: true,
        },
      });

      const attributeMap = new Map(
        categoryAttributes.map((attribute) => [attribute.slug, attribute.id]),
      );

      const attributeValues = Object.entries(data.attributes ?? {})
        .map(([slug, value]) => {
          const attributeId = attributeMap.get(slug);

          if (!attributeId) return null;

          return {
            attributeId,
            value: String(value),
          };
        })
        .filter(
          (item): item is { attributeId: string; value: string } =>
            item !== null,
        );

      return prisma.product.create({
        data: {
          name: data.name,
          description: data.description,
          price: data.price,
          stock: data.stock,
          content: data.content,
          categoryId: data.categoryId,
          slug: data.slug,
          thumbnail: data.thumbnail,
          images: data.images,
          brandId: data.brandId,
          attributes: {
            create: attributeValues,
          },
        },
        include: {
          attributes: true,
        },
      });
    },
  });
};

export const updateProduct = async (id: string, data: ProductFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const categoryAttributes = await prisma.categoryAttribute.findMany({
        where: { categoryId: data.categoryId },
        select: { id: true, slug: true },
      });

      const attributeMap = new Map(
        categoryAttributes.map((attribute) => [attribute.slug, attribute.id]),
      );

      const attributeValues = Object.entries(data.attributes ?? {})
        .map(([slug, value]) => {
          const attributeId = attributeMap.get(slug);
          if (!attributeId) return null;

          return {
            attributeId,
            value: String(value),
          };
        })
        .filter(
          (item): item is { attributeId: string; value: string } =>
            item !== null,
        );

      return prisma.product.update({
        where: { id },
        data: {
          name: data.name,
          slug: data.slug,
          description: data.description,
          price: data.price,
          stock: data.stock,
          thumbnail: data.thumbnail,
          images: data.images,
          content: data.content,
          categoryId: data.categoryId,
          brandId: data.brandId,
          attributes: {
            deleteMany: {},
            create: attributeValues,
          },
        },
      });
    },
  });
};

export const getFilteredProducts = async (params: FilteredProductsParams) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const page = Math.max(1, parseInt(params.page || "1", 10) || 1);

      const perPage = Math.max(1, parseInt(params.perPage || "12", 10) || 12);

      const skip = (page - 1) * perPage;

      const where: Prisma.ProductWhereInput = {};

      if (params.search) {
        where.name = {
          contains: params.search,
          mode: "insensitive",
        };
      }

      if (params.category && params.category !== "ALL") {
        where.categoryId = params.category;
      }

      // Stock status
      if (params.status && params.status !== "ALL") {
        switch (params.status) {
          case "INSTOCK":
            where.stock = { gt: 0 };
            break;

          case "HEALTHY":
            where.stock = {
              gt: LOW_STOCK_THRESHOLD,
            };
            break;

          case "LOWSTOCK":
            where.stock = {
              gt: 0,
              lte: LOW_STOCK_THRESHOLD,
            };
            break;

          case "OUTOFSTOCK":
            where.stock = { lte: 0 };
            break;
        }
      }

      // Sorting
      const orderBy: Prisma.ProductOrderByWithRelationInput = {};

      if (params.sortBy && params.sortBy !== "DEFAULT") {
        switch (params.sortBy) {
          case "PRICEASC":
            orderBy.price = "asc";
            break;

          case "PRICEDESC":
            orderBy.price = "desc";
            break;

          case "STOCKASC":
            orderBy.stock = "asc";
            break;

          case "STOCKDESC":
            orderBy.stock = "desc";
            break;

          case "NEWEST":
            orderBy.createdAt = "desc";
            break;

          case "OLDEST":
            orderBy.createdAt = "asc";
            break;

          default:
            orderBy.createdAt = "desc";
            break;
        }
      }

      const [products, totalCount] = await prisma.$transaction([
        prisma.product.findMany({
          where,
          orderBy: orderBy.stock ? [orderBy, { id: "asc" }] : orderBy,
          skip,
          take: perPage,
          include: {
            category: true,
          },
        }),

        prisma.product.count({ where }),
      ]);

      return {
        products,
        totalCount,
        perPage,
        totalPages: Math.ceil(totalCount / perPage),
        currentPage: page,
      };
    },
  });
};

export const deleteProduct = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return prisma.product.delete({
        where: {
          id,
        },
      });
    },
  });
};

export const getProductById = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.product.findUnique({
        where: {
          id,
        },
        include: {
          attributes: {
            include: {
              attribute: {
                select: {
                  slug: true,
                },
              },
            },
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
      return prisma.category.findMany({});
    },
  });
};

// Brand
export const createNewBrand = async (data: NewBrandFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.brand.create({
        data: {
          name: data.name,
          slug: data.slug,
          logo: data.logo,
        },
      });
    },
  });
};

export const getBrands = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return await prisma.brand.findMany({
        where: {},
        orderBy: {
          createdAt: "desc",
        },
        include: {
          _count: {
            select: {
              products: true,
            },
          },
        },
      });
    },
  });
};

export const getPaginatedBrands = async (page = 1) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const perPage = 12;

      const totalCount = await prisma.brand.count();

      const totalPages = Math.ceil(totalCount / perPage);

      const currentPage = Math.min(
        Math.max(1, page),
        Math.max(1, totalPages),
      );

      const skip = (currentPage - 1) * perPage;

      const brands = await prisma.brand.findMany({
        skip,
        take: perPage,
        orderBy: [
          { createdAt: "desc" },
          { id: "asc" },
        ],
        include: {
          _count: {
            select: {
              products: true,
            },
          },
        },
      });

      return {
        brands,
        totalCount,
        totalPages,
        currentPage,
        perPage,
      };
    },
  });
};

export const getBrandBySlug = async (slug: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return await prisma.brand.findUnique({
        where: {
          slug,
        },
      });
    },
  });
};

export const updateBrand = async (id: string, data: NewBrandFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return await prisma.brand.update({
        where: {
          id,
        },
        data: {
          name: data.name,
          slug: data.slug,
          logo: data.logo,
        },
      });
    },
  });
};

export const deleteBrand = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      try {
        return await prisma.brand.delete({
          where: {
            id,
          },
        });
      } catch (error) {
        const code = (error as any)?.code ?? (error as any)?.cause?.code;
        if (code === "23001") {
          throw new Error(
            "This brand cannot be deleted because it is linked to other records.",
          );
        }
        throw error;
      }
    },
  });
};

// Comments
export const getProductComments = async (params: ProductCommentsParams) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
      const perPage = Math.max(1, parseInt(params.perPage || "12", 10) || 12);
      const skip = (page - 1) * perPage;

      const where: ProductCommentWhereInput = {};
      if (params.search?.trim()) {
        where.product = {
          name: {
            contains: params.search,
          },
        };
      }
      if (params.status !== "DEFAULT") {
        where.status = params.status;
      }
      const [comments, totalCount] = await Promise.all([
        prisma.productComment.findMany({
          where,
          skip,
          take: perPage,
          include: {
            user: {
              select: {
                userName: true,
              },
            },
            product: {
              select: {
                name: true,
                slug: true,
              },
            },
          },
        }),
        prisma.productComment.count({ where }),
      ]);
      return {
        comments,
        totalCount,
        page,
        perPage,
        totalPages: Math.ceil(totalCount / perPage),
      };
    },
  });
};

export const changeProductCommentStatus = async (
  id: string,
  status: CommentStatus,
) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.productComment.update({
        where: {
          id,
        },
        data: {
          status,
        },
      });
    },
  });
};

// Discount code

export const createDiscountCode = async (data: DiscountCodeFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.discountCode.create({
        data: {
          name: data.name,
          code: data.code,
          usageLimit: data.usageLimit,
          discountType: data.discountType,
          startDate: data.startDate!,
          endDate: data.endDate!,
          amount: data.amount,
          percentage: data.percentage,
        },
      });
    },
  });
};

export const getDiscountCodes = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.discountCode.findMany({
        where: {},
        orderBy: { createdAt: "desc" },
      });
    },
  });
};

export const toggleDiscountCodeActive = async (
  id: string,
  isActive: boolean,
) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return await prisma.discountCode.update({
        where: {
          id,
        },
        data: {
          isActive,
        },
      });
    },
  });
};

export const deleteDiscountCode = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.discountCode.delete({
        where: {
          id,
        },
      });
    },
  });
};

export const getDiscountCodeById = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.discountCode.findUnique({
        where: {
          id,
        },
      });
    },
  });
};

export const updateDiscountCode = async (
  id: string,
  data: DiscountCodeFormValues,
) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.discountCode.update({
        where: {
          id,
        },
        data: {
          name: data.name,
          code: data.code,
          discountType: data.discountType,
          percentage: data.percentage,
          amount: data.amount,
          usageLimit: data.usageLimit,
          startDate: data.startDate,
          endDate: data.endDate,
        },
      });
    },
  });
};
