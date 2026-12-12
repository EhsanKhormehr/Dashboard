"use server";

import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import type { ProductGetPayload } from "../../../../../generated/prisma/models";

export type HomeProduct = ProductGetPayload<{
  select: {
    id: true;
    name: true;
    slug: true;
    thumbnail: true;
    price: true;
    category: {
      select: {
        name: true;
        slug: true;
      };
    };
  };
}>;

export type HomeRatedProduct = HomeProduct & {
  averageRating: number;
  reviewCount: number;
};

export const getHomeData = async () => {
  return executeAction({
    actionFn: async () => {
      const [
        categories,
        brands,
        newArrivals,
        bestSellerRows,
        topRatedRows,
        banners,
      ] = await Promise.all([
          prisma.category.findMany({
            where: {
              products: {
                some: {
                  stock: {
                    gt: 0,
                  },
                },
              },
            },
            orderBy: {
              createdAt: "desc",
            },
            take: 7,
            select: {
              id: true,
              name: true,
              slug: true,
              icon: true,
            },
          }),
          prisma.brand.findMany({
            where: {
              products: {
                some: {
                  stock: {
                    gt: 0,
                  },
                },
              },
            },
            orderBy: {
              createdAt: "desc",
            },
            take: 7,
            select: {
              id: true,
              name: true,
              slug: true,
              logo: true,
            },
          }),
          prisma.product.findMany({
            where: {
              stock: {
                gt: 0,
              },
            },
            orderBy: {
              createdAt: "desc",
            },
            take: 8,
            select: {
              id: true,
              name: true,
              slug: true,
              thumbnail: true,
              price: true,
              category: {
                select: {
                  name: true,
                  slug: true,
                },
              },
            },
          }),
          prisma.orderItem.groupBy({
            by: ["productId"],
            where: {
              productId: {
                not: null,
              },
              order: {
                is: {
                  paymentStatus: "PAID",
                },
              },
            },
            _sum: {
              quantity: true,
            },
            orderBy: {
              _sum: {
                quantity: "desc",
              },
            },
            take: 8,
          }),
          prisma.productComment.groupBy({
            by: ["productId"],
            where: {
              status: "APPROVED",
              productId: {
                not: null,
              },
              product: {
                is: {
                  stock: {
                    gt: 0,
                  },
                },
              },
            },
            _avg: {
              rate: true,
            },
            _count: {
              _all: true,
            },
            orderBy: [
              {
                _avg: {
                  rate: "desc",
                },
              },
              {
                _count: {
                  rate: "desc",
                },
              },
            ],
            take: 8,
          }),
          prisma.banner.findMany({
            where: {
              isActive: true,
            },
            orderBy: [
              { type: "asc" },
              { sortOrder: "asc" },
              { createdAt: "asc" },
            ],
            select: {
              id: true,
              title: true,
              imageUrl: true,
              linkUrl: true,
              type: true,
              sortOrder: true,
            },
          }),
        ]);

      const bestSellerIds = bestSellerRows
        .map((item) => item.productId)
        .filter((id): id is string => id !== null);

      const topRatedIds = topRatedRows
        .map((item) => item.productId)
        .filter((id): id is string => id !== null);

      const [bestSellingProductsData, topRatedProductsData] =
        await Promise.all([
          prisma.product.findMany({
            where: {
              id: {
                in: bestSellerIds,
              },
              stock: {
                gt: 0,
              },
            },
            select: {
              id: true,
              name: true,
              slug: true,
              thumbnail: true,
              price: true,
              category: {
                select: {
                  name: true,
                  slug: true,
                },
              },
            },
          }),
          prisma.product.findMany({
            where: {
              id: {
                in: topRatedIds,
              },
              stock: {
                gt: 0,
              },
            },
            select: {
              id: true,
              name: true,
              slug: true,
              thumbnail: true,
              price: true,
              category: {
                select: {
                  name: true,
                  slug: true,
                },
              },
            },
          }),
        ]);

      const bestSellingProductsMap = new Map(
        bestSellingProductsData.map((product) => [product.id, product] as const),
      );
      const topRatedProductsMap = new Map(
        topRatedProductsData.map((product) => [product.id, product] as const),
      );

      const bestSellingProducts = bestSellerIds.flatMap((id) => {
        const product = bestSellingProductsMap.get(id);
        return product ? [product] : [];
      });

      const topRatedProducts = topRatedRows.flatMap((review) => {
        if (!review.productId) return [];

        const product = topRatedProductsMap.get(review.productId);
        if (!product) return [];

        return [
          {
            ...product,
            averageRating: review._avg.rate ?? 0,
            reviewCount: review._count?._all ?? 0,
          },
        ];
      });

      return {
        categories,
        brands,
        newArrivals,
        bestSellingProducts,
        topRatedProducts,
        banners,
      };
    },
  });
};
