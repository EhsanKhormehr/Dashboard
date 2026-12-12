"use server";

import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import type { Prisma } from "../../../../../generated/prisma/client";
import { slugifyBlogCategory } from "../lib/category-utils";

type GetArticlesParams = {
  search?: string;
  sortBy?: string;
  category?: string | string[];
  page?: string;
  perPage?: string;
};

type GetArticlesPaginationParams = Pick<GetArticlesParams, "page" | "perPage">;

const publicArticleWhere: Prisma.BlogWhereInput = {
  status: "PUBLISHED",
};

const getPagination = (params: GetArticlesPaginationParams = {}) => {
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const perPage = Math.min(
    48,
    Math.max(1, Number.parseInt(params.perPage ?? "12", 10) || 12),
  );

  return { page, perPage };
};

const getPaginatedArticles = async (
  where: Prisma.BlogWhereInput,
  params: GetArticlesPaginationParams = {},
) => {
  const { page: requestedPage, perPage } = getPagination(params);
  const totalCount = await prisma.blog.count({ where });
  const totalPages = Math.ceil(totalCount / perPage);
  const page = Math.min(requestedPage, Math.max(1, totalPages));

  const articles = await prisma.blog.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * perPage,
    take: perPage,
    include: {
      user: {
        select: { userName: true },
      },
    },
  });

  return { articles, totalCount, page, perPage, totalPages };
};

export const getBlogCategories = async () => {
  return executeAction({
    actionFn: async () => {
      const categories = await prisma.blog.findMany({
        where: {
          ...publicArticleWhere,
          category: { not: "" },
        },
        select: { category: true },
        distinct: ["category"],
        orderBy: { category: "asc" },
      });

      const uniqueCategories = new Map<string, { name: string; slug: string }>();

      categories.forEach(({ category }) => {
        const slug = slugifyBlogCategory(category);
        if (slug && !uniqueCategories.has(slug)) {
          uniqueCategories.set(slug, { name: category, slug });
        }
      });

      return Array.from(uniqueCategories.values());
    },
  });
};

export const getArticles = async (params: GetArticlesParams = {}) => {
  return executeAction({
    actionFn: async () => {
      const where: Prisma.BlogWhereInput = { ...publicArticleWhere };
      const search = params.search?.trim();
      const categories = Array.isArray(params.category)
        ? params.category
        : params.category
          ? [params.category]
          : [];

      if (search) {
        where.OR = [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ];
      }

      if (categories.length) {
        const availableCategories = await prisma.blog.findMany({
          where: publicArticleWhere,
          select: { category: true },
          distinct: ["category"],
        });
        const matchingCategories = availableCategories
          .filter((item) => categories.includes(slugifyBlogCategory(item.category)))
          .map((item) => item.category);

        where.category = { in: matchingCategories };
      }

      const { page: requestedPage, perPage } = getPagination(params);
      const totalCount = await prisma.blog.count({ where });
      const totalPages = Math.ceil(totalCount / perPage);
      const page = Math.min(requestedPage, Math.max(1, totalPages));

      const articles = await prisma.blog.findMany({
        where,
        orderBy: {
          createdAt: params.sortBy === "OLDEST" ? "asc" : "desc",
        },
        skip: (page - 1) * perPage,
        take: perPage,
        include: {
          user: {
            select: { userName: true },
          },
        },
      });

      return { articles, totalCount, page, perPage, totalPages };
    },
  });
};

export const getLatestArticles = async () => {
  return executeAction({
    actionFn: async () => {
      return prisma.blog.findMany({
        where: publicArticleWhere,
        orderBy: { createdAt: "desc" },
        take: 4,
        select: {
          id: true,
          title: true,
          category: true,
          slug: true,
          createdAt: true,
          thumbnail: true,
        },
      });
    },
  });
};

export const getArticle = async (slug: string) => {
  return executeAction({
    actionFn: async () => {
      return prisma.blog.findFirst({
        where: {
          slug,
          status: "PUBLISHED",
        },
        include: {
          user: {
            select: { userName: true },
          },
          tags: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
      });
    },
  });
};

export const getRelatedArticles = async (category: string, articleId: string) => {
  return executeAction({
    actionFn: async () => {
      return prisma.blog.findMany({
        where: {
          ...publicArticleWhere,
          category,
          id: { not: articleId },
        },
        orderBy: { createdAt: "desc" },
        take: 4,
        include: {
          user: {
            select: { userName: true },
          },
        },
      });
    },
  });
};

export const getArticlesByCategory = async (
  categorySlug: string,
  params: GetArticlesPaginationParams = {},
) => {
  return executeAction({
    actionFn: async () => {
      const categories = await prisma.blog.findMany({
        where: publicArticleWhere,
        select: { category: true },
        distinct: ["category"],
      });
      const matchingCategories = categories.filter(
        (item) => slugifyBlogCategory(item.category) === categorySlug,
      );

      if (matchingCategories.length === 0) {
        const { perPage } = getPagination(params);
        return {
          articles: [],
          totalCount: 0,
          page: 1,
          perPage,
          totalPages: 0,
          categoryName: null,
        };
      }

      const result = await getPaginatedArticles(
        {
          ...publicArticleWhere,
          category: { in: matchingCategories.map((item) => item.category) },
        },
        params,
      );

      return { ...result, categoryName: matchingCategories[0].category };
    },
  });
};

export const getArticlesByTag = async (
  tagSlug: string,
  params: GetArticlesPaginationParams = {},
) => {
  return executeAction({
    actionFn: async () => {
      const tag = await prisma.blogTag.findUnique({
        where: { slug: tagSlug },
        select: { name: true },
      });

      const where: Prisma.BlogWhereInput = {
        ...publicArticleWhere,
        tags: {
          some: { slug: tagSlug },
        },
      };
      const result = await getPaginatedArticles(where, params);

      return { ...result, tagName: tag?.name ?? tagSlug };
    },
  });
};

export const getArticleComments = async (blogId: string) => {
  return executeAction({
    actionFn: async () => {
      return prisma.blogComment.findMany({
        where: {
          blogId,
          status: "APPROVED",
        },
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: { userName: true },
          },
        },
      });
    },
  });
};

export const submitArticleComment = async (
  content: string,
  blogId: string,
  _userId: string,
) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedContent = z.string().trim().min(5).max(2000).parse(content);
      const validatedBlogId = z.string().min(1).parse(blogId);

      const article = await prisma.blog.findFirst({
        where: {
          id: validatedBlogId,
          status: "PUBLISHED",
        },
        select: { id: true },
      });

      if (!article) {
        throw new Error("Article not found.");
      }

      return prisma.blogComment.create({
        data: {
          content: validatedContent,
          blogId: article.id,
          userId: currentUser.id,
        },
      });
    },
  });
};
