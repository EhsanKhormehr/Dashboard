"use server";

import { executeAction } from "@/lib/executeAction";
import { NewTeamMemberFormValues, newTeamMemberSchema } from "../types/schema";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";

export const createTeamMember = async (data: NewTeamMemberFormValues) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      const validatedData = newTeamMemberSchema.parse(data);

      return prisma.team.create({
        data: {
          firstName: validatedData.firstName,
          lastName: validatedData.lastName,
          email: validatedData.email,
          phoneNumber: validatedData.phoneNumber,
          position: validatedData.position,
          gender: validatedData.gender,
          imageUrl: validatedData.imageUrl || null,
        },
      });
    },
  });
};

export const getAllTeamMembers = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      return prisma.team.findMany({
        orderBy: [{ createdAt: "desc" }, { id: "asc" }],
      });
    },
  });
};

export const getPaginatedTeamMembers = async (page = 1) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const perPage = 12;
      const totalCount = await prisma.team.count();
      const totalPages = Math.ceil(totalCount / perPage);
      const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));
      const skip = (currentPage - 1) * perPage;

      const members = await prisma.team.findMany({
        skip,
        take: perPage,
        orderBy: [{ createdAt: "desc" }, { id: "asc" }],
      });

      return {
        members,
        totalCount,
        totalPages,
        currentPage,
        perPage,
      };
    },
  });
};
