"use server";

import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { Prisma } from "../../../../../generated/prisma/client";
import { myAccountSchema, type UpdateMyAccountData } from "../types/schema";
import { hashPassword, verifyPassword } from "@/features/auth/utils/password";
import { destroySession } from "@/features/auth/utils/session";
import { requireAdmin } from "@/features/auth/utils/requireAdmin";

export const updateMyAccount = async (input: UpdateMyAccountData) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireAdmin();
      const data = myAccountSchema.parse(input);

      const emailChanged = data.email !== currentUser.email;
      const newPassword = data.password || null;
      const passwordChanged = Boolean(newPassword);
      const userNameChanged = data.userName !== currentUser.userName;
      const requiresLogin = emailChanged || passwordChanged;

      if (!emailChanged && !passwordChanged && !userNameChanged) {
        return { changed: false, requiresLogin: false };
      }

      if (requiresLogin) {
        if (!data.currentPassword) {
          throw new Error(
            "Current password is required to change your email or password.",
          );
        }

        const user = await prisma.user.findUnique({
          where: { id: currentUser.id },
          select: { password: true },
        });

        if (!user) {
          throw new Error("Account not found.");
        }

        const isCurrentPasswordValid = await verifyPassword(
          data.currentPassword,
          user.password,
        );

        if (!isCurrentPasswordValid) {
          throw new Error("Current password is incorrect.");
        }

        if (
          newPassword &&
          (await verifyPassword(newPassword, user.password))
        ) {
          throw new Error(
            "New password must be different from your current password.",
          );
        }
      }

      const hashedPassword = newPassword
        ? await hashPassword(newPassword)
        : undefined;

      try {
        await prisma.$transaction(async (tx) => {
          await tx.user.update({
            where: { id: currentUser.id },
            data: {
              email: data.email,
              userName: data.userName,
              ...(hashedPassword ? { password: hashedPassword } : {}),
            },
          });

          if (requiresLogin) {
            await tx.session.deleteMany({
              where: { userId: currentUser.id },
            });
          }
        });
      } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === "P2002"
        ) {
          throw new Error("This email address is already in use.");
        }

        throw error;
      }

      if (requiresLogin) {
        await destroySession();
      }

      return { changed: true, requiresLogin };
    },
  });
};
