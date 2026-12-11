"use server";

import { requireUser } from "@/features/auth/utils/requireUser";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import type { Prisma } from "../../../../../generated/prisma/client";

type GetArticlesParams = {
  search?: string;
  sortBy?: string;
};

const publicArticleWhere: Prisma.BlogWhereInput = {
  status: "PUBLISHED",
};

export const getArticles = async (params: GetArticlesParams = {}) => {
  return executeAction({
    actionFn: async () => {
      const where: Prisma.BlogWhereInput = { ...publicArticleWhere };
      const search = params.search?.trim();

      if (search) {
        where.OR = [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ];
      }

      return prisma.blog.findMany({
        where,
        orderBy: {
          createdAt: params.sortBy === "OLDEST" ? "asc" : "desc",
        },
        include: {
          user: {
            select: { userName: true },
          },
        },
      });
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

export const getArticlesByCategory = async (categorySlug: string) => {
  return executeAction({
    actionFn: async () => {
      return prisma.blog.findMany({
        where: {
          ...publicArticleWhere,
          category: categorySlug,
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

export const getArticlesByTag = async (tagSlug: string) => {
  return executeAction({
    actionFn: async () => {
      return prisma.blog.findMany({
        where: {
          ...publicArticleWhere,
          tags: {
            some: { slug: tagSlug },
          },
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
