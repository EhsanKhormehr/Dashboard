"use server";

import { requireAdmin } from "@/features/auth/utils/requireAdmin";
import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { Prisma } from "../../../../../generated/prisma/client";
import type { UserRole as UserRoleValue } from "../../../../../generated/prisma/enums";
import {
  updateUserBanStatusSchema,
  updateUserRoleSchema,
  type UpdateUserBanStatusInput,
  type UpdateUserRoleInput,
} from "../types/schema";
import { userDetailsSelect, userListSelect } from "../types/types";

export type GetUsersParams = {
  search?: string;
  role?: string;
  status?: string;
  perPage?: string;
  page?: string;
};

const isUserRole = (value: string): value is UserRoleValue =>
  value === "USER" || value === "ADMIN";

export const getAllUsers = async (params: GetUsersParams) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const requestedPage = Math.max(
        1,
        Number.parseInt(params.page || "1", 10) || 1,
      );
      const perPage = Math.min(
        48,
        Math.max(1, Number.parseInt(params.perPage || "12", 10) || 12),
      );
      const search = params.search?.trim().slice(0, 100);

      const where: Prisma.UserWhereInput = {};

      if (search) {
        where.OR = [
          { userName: { contains: search, mode: "insensitive" } },
          { firstName: { contains: search, mode: "insensitive" } },
          { lastName: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
          { phoneNumber: { contains: search, mode: "insensitive" } },
        ];
      }

      if (params.role && params.role !== "DEFAULT" && isUserRole(params.role)) {
        where.role = params.role;
      }

      if (params.status === "ACTIVE") where.isBanned = false;
      if (params.status === "BANNED") where.isBanned = true;

      const totalCount = await prisma.user.count({ where });
      const totalPages = Math.ceil(totalCount / perPage);
      const page = totalPages === 0 ? 1 : Math.min(requestedPage, totalPages);

      const users = await prisma.user.findMany({
        where,
        select: userListSelect,
        orderBy: [{ createdAt: "desc" }, { id: "asc" }],
        skip: (page - 1) * perPage,
        take: perPage,
      });

      return {
        users,
        totalCount,
        page,
        perPage,
        totalPages,
      };
    },
  });
};

export const getUsersStats = async () => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();

      const [totalUsers, activeUsers, bannedUsers, adminUsers] =
        await Promise.all([
          prisma.user.count(),
          prisma.user.count({ where: { role: "USER", isBanned: false } }),
          prisma.user.count({ where: { role: "USER", isBanned: true } }),
          prisma.user.count({ where: { role: "ADMIN" } }),
        ]);

      return { totalUsers, activeUsers, bannedUsers, adminUsers };
    },
  });
};

export const getUserById = async (userId: string) => {
  return executeAction({
    actionFn: async () => {
      await requireAdmin();
      if (!userId) throw new Error("User id is required");

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: userDetailsSelect,
      });

      if (!user) return null;

      const paidOrders = await prisma.order.aggregate({
        where: {
          userId,
          paymentStatus: "PAID",
          status: { not: "CANCELLED" },
        },
        _sum: { totalAmount: true },
      });

      return {
        ...user,
        totalSpent: paidOrders._sum.totalAmount ?? 0,
      };
    },
  });
};

export const updateUserRole = async (input: UpdateUserRoleInput) => {
  return executeAction({
    actionFn: async () => {
      const admin = await requireAdmin();
      const data = updateUserRoleSchema.parse(input);

      if (data.userId === admin.id) {
        throw new Error("You cannot change your own role.");
      }

      return prisma.$transaction(async (tx) => {
        const targetUser = await tx.user.findUnique({
          where: { id: data.userId },
          select: { id: true, role: true, isBanned: true },
        });

        if (!targetUser) throw new Error("User not found.");
        if (targetUser.isBanned && data.role === "ADMIN") {
          throw new Error("Unban this user before promoting them to administrator.");
        }

        if (targetUser.role === "ADMIN" && data.role === "USER") {
          const adminCount = await tx.user.count({
            where: { role: "ADMIN" },
          });
          if (adminCount <= 1) {
            throw new Error("The last administrator cannot be demoted.");
          }
        }

        return tx.user.update({
          where: { id: data.userId },
          data: { role: data.role },
          select: { id: true, role: true },
        });
      });
    },
  });
};

export const updateUserBanStatus = async (
  input: UpdateUserBanStatusInput,
) => {
  return executeAction({
    actionFn: async () => {
      const admin = await requireAdmin();
      const data = updateUserBanStatusSchema.parse(input);

      if (data.userId === admin.id) {
        throw new Error("You cannot ban your own account.");
      }

      return prisma.$transaction(async (tx) => {
        const targetUser = await tx.user.findUnique({
          where: { id: data.userId },
          select: { id: true, role: true, isBanned: true },
        });

        if (!targetUser) throw new Error("User not found.");
        if (targetUser.role === "ADMIN" && data.isBanned) {
          throw new Error("Administrator accounts cannot be banned here.");
        }

        const user = await tx.user.update({
          where: { id: data.userId },
          data: {
            isBanned: data.isBanned,
            bannedAt: data.isBanned ? new Date() : null,
            banReason: data.isBanned ? data.reason?.trim() || null : null,
          },
          select: {
            id: true,
            userName: true,
            email: true,
            isBanned: true,
            bannedAt: true,
            banReason: true,
          },
        });

        if (data.isBanned) {
          await tx.session.deleteMany({ where: { userId: data.userId } });
        }

        return user;
      });
    },
  });
};
