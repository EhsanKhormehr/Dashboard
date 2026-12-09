"use server";
import { executeAction } from "@/lib/executeAction";
import { UpdateMyAccountData } from "../types/schema";
import { prisma } from "@/lib/prisma";
import { newPasswordSchema, emailSchema, userNameSchema } from "@/features/auth/types/credentials";
import { hashPassword, verifyPassword } from "@/features/auth/utils/password";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";

export const updateMyAccount = async (data: UpdateMyAccountData) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireAdmin();

      const updateData: UpdateMyAccountData = {
        email: emailSchema.parse(data.email),
        userName: userNameSchema.parse(data.userName),
      };

      if (updateData.email !== currentUser.email || data.password) {
        const user = await prisma.user.findUniqueOrThrow({ where: { id: currentUser.id }, select: { password: true } });
        if (typeof data.currentPassword !== "string" || !data.currentPassword || data.currentPassword.length > 1024 || !await verifyPassword(data.currentPassword, user.password)) {
          throw new Error("Current password is incorrect");
        }
      }
      if (data.password) {
        updateData.password = await hashPassword(newPasswordSchema.parse(data.password));
      }

      return prisma.$transaction(async (tx) => {
      const updated = await tx.user.update({
        where: {
          id: currentUser.id,
        },
        data: updateData,
        select: { id: true, email: true, userName: true, role: true },
      });
      if (updateData.password || updateData.email !== currentUser.email) await tx.session.deleteMany({ where: { userId: currentUser.id } });
      return { ...updated, requiresLogin: Boolean(updateData.password || updateData.email !== currentUser.email) };
      });
    },
  });
};
