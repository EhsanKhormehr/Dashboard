"use server";

import { executeAction } from "@/lib/executeAction";
import { CreateTodoInput } from "../types/todo";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import z from "zod";

export const createTodo = async (data: CreateTodoInput) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return prisma.todo.create({
        data: {
          title: data.title,
        },
      });
    },
  });
};

export const getPaginatedTodos = async (page = 1) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const perPage = 10;

      const totalCount = await prisma.todo.count();

      const totalPages = Math.ceil(totalCount / perPage);

      const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

      const skip = (currentPage - 1) * perPage;

      const todos = await prisma.todo.findMany({
        skip,
        take: perPage,
        orderBy: [
          { isCompleted: "asc" },
          { createdAt: "asc" },
          { id: "asc" },
        ],
      });

      return {
        todos,
        totalCount,
        totalPages,
        currentPage,
        perPage,
      };
    },
  });
};

export const toggleTodoFavorite = async (id: string, isFavorite: boolean) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return prisma.todo.update({
        where: {
          id,
        },
        data: {
          isFavorite: !isFavorite,
        },
      });
    },
  });
};


export const toggleTodoCompletion = async (
  id: string,
  isCompleted: boolean,
) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const validatedData = z
        .object({
          id: z.string().min(1),
          isCompleted: z.boolean(),
        })
        .parse({ id, isCompleted });

      return prisma.todo.update({
        where: { id: validatedData.id },
        data: { isCompleted: validatedData.isCompleted },
      });
    },
  });
};

export const deleteTodo = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return prisma.todo.delete({
        where: {
          id,
        },
      });
    },
  });
};
