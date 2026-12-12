"use server";

import { executeAction } from "@/lib/executeAction";
import {
  BlogFormValues,
  newBlogSchema,
  newTagSchema,
  TagFormValues,
} from "../types/schema";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import { prisma } from "@/lib/prisma";
import {
  BlogStatus,
  CommentStatus,
  Prisma,
} from "../../../../../generated/prisma/client";

type GetBlogsVariables = {
  search?: string;
  category?: string;
  status?: BlogStatus | "DEFAULT";
  perPage?: string;
  page?: string;
};

type GetBlogsCommentsVaribles = {
  search?: string;
  status?: CommentStatus | "DEFAULT";
  perPage?: string;
  page?: string;
};

export const createBlog = async (data: BlogFormValues) => {
  return executeAction({
    actionFn: async () => {
      const currentAdmin = await requireAdmin();
      const validatedData = newBlogSchema.parse(data);

      return await prisma.blog.create({
        data: {
          title: validatedData.title,
          slug: validatedData.slug,
          description: validatedData.description,
          category: validatedData.category,
          status: validatedData.status,
          thumbnail: validatedData.thumbnail ?? null,
          content: validatedData.content,
          tags: {
            connect: (validatedData.tags ?? []).map((tagId) => ({
              id: tagId,
            })),
          },
          userId: currentAdmin.id,
        },
      });
    },
  });
};

export const getBlogCategories = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const categories = await prisma.blog.findMany({
        where: { category: { not: "" } },
        select: { category: true },
        distinct: ["category"],
        orderBy: { category: "asc" },
      });

      return categories.map(({ category }) => category);
    },
  });
};

export const getBlogs = async (params: GetBlogsVariables) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const where: Prisma.BlogWhereInput = {};
      const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
      const perPage = Math.max(1, parseInt(params.perPage || "12", 10) || 12);
      const skip = (page - 1) * perPage;

      if (params.category && params.category !== "DEFAULT") {
        where.category = params.category;
      }
      if (params.search) {
        where.title = {
          contains: params.search,
          mode: "insensitive",
        };
      }
      if (params.status && params.status !== "DEFAULT") {
        where.status = params.status;
      }
      const [blogs, totalCount] = await Promise.all([
        prisma.blog.findMany({
          where: where,
          skip: skip,
          take: perPage,
          orderBy: {
            createdAt: "desc",
          },
          include: {
            user: {
              select: {
                userName: true,
              },
            },
          },
        }),
        prisma.blog.count({ where }),
      ]);
      return {
        blogs,
        totalCount,
        page,
        perPage,
        totalPages: Math.ceil(totalCount / perPage),
      };
    },
  });
};

export const deleteBlog = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      await prisma.blog.delete({
        where: {
          id,
        },
      });
    },
  });
};

export const updateBlog = async (id: string, data: BlogFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      await prisma.blog.update({
        where: {
          id,
        },
        data: {
          title: data.title,
          content: data.content,
          description: data.description,
          slug: data.slug,
          category: data.category,
          status: data.status,
          thumbnail: data.thumbnail ?? undefined,
          readingTime: data.readingTime ?? undefined,
          tags: {
            set: (data.tags ?? []).map((tagId) => ({
              id: tagId,
            })),
          },
        },
      });
    },
  });
};

// Blog Comments
export const getBlogsComments = async (params: GetBlogsCommentsVaribles) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
      const perPage = Math.max(1, parseInt(params.perPage || "12", 10) || 12);
      const skip = (page - 1) * perPage;

      const where: Prisma.BlogCommentWhereInput = {};
      if (params.search) {
        where.blog = {
          title: {
            contains: params.search,
            mode: "insensitive",
          },
        };
      }
      if (params.status && params.status !== "DEFAULT") {
        where.status = params.status;
      }
      const [comments, totalCount] = await Promise.all([
        prisma.blogComment.findMany({
          where,
          skip,
          take: perPage,
          orderBy: {
            createdAt: "desc",
          },
          include: {
            blog: {
              select: {
                title: true,
                slug: true,
              },
            },
            user: {
              select: {
                userName: true,
              },
            },
          },
        }),
        prisma.blogComment.count({ where }),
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

export const updateBlogCommentStatus = async (
  id: string,
  status: CommentStatus,
) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.blogComment.update({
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

// Blog Tags
export const createBlogTag = async (data: TagFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const validatedData = newTagSchema.parse(data);
      return await prisma.blogTag.create({
        data: {
          name: validatedData.name,
          slug: validatedData.slug,
        },
      });
    },
  });
};

export const getBlogTags = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return prisma.blogTag.findMany({
        where: {},
      });
    },
  });
};

export const getPaginatedBlogTags = async (page = 1) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const perPage = 12;

      const totalCount = await prisma.blogTag.count();

      const totalPages = Math.ceil(totalCount / perPage);

      const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

      const skip = (currentPage - 1) * perPage;

      const tags = await prisma.blogTag.findMany({
        skip,
        take: perPage,
        orderBy: [{ createdAt: "desc" }, { id: "asc" }],
      });

      return {
        tags,
        totalCount,
        totalPages,
        currentPage,
        perPage,
      };
    },
  });
};

export const getBlogTag = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.blogTag.findUnique({
        where: {
          id,
        },
      });
    },
  });
};

export const deleteBlogTag = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      return await prisma.blogTag.delete({
        where: {
          id,
        },
      });
    },
  });
};

export const updateBlogTag = async (id: string, data: TagFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const validatedData = newTagSchema.parse(data);
      const tag = await prisma.blogTag.findFirst({
        where: {
          id,
        },
      });
      if (!tag) {
        throw new Error("Tag not found");
      }
      return await prisma.blogTag.update({
        where: {
          id,
        },
        data: {
          name: validatedData.name.trim(),
          slug: validatedData.slug.trim().toLowerCase(),
        },
      });
    },
  });
};
