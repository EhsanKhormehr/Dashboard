"use server";

import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import {
  passwordUpdateSchema,
  profileSchema,
  type ProfileFormValue,
} from "../types/schema";
import { hashPassword, verifyPassword } from "@/features/auth/utils/password";
import { requireUser } from "@/features/auth/utils/requireUser";

export const getUserInfo = async () => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const user = await prisma.user.findUnique({
        where: { id: currentUser.id },
        select: {
          firstName: true,
          lastName: true,
          email: true,
          phoneNumber: true,
          userName: true,
        },
      });

      if (!user) {
        throw new Error("User not found in database!");
      }

      return user;
    },
  });
};

export const updateUserInfo = async (data: ProfileFormValue) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedData = profileSchema.parse(data);
      const email = validatedData.email.toLowerCase();
      const phoneNumber = validatedData.phoneNumber.trim() || null;

      const [emailOwner, phoneOwner] = await Promise.all([
        prisma.user.findFirst({
          where: {
            id: { not: currentUser.id },
            email,
          },
          select: { id: true },
        }),
        phoneNumber
          ? prisma.user.findFirst({
              where: {
                id: { not: currentUser.id },
                phoneNumber,
              },
              select: { id: true },
            })
          : Promise.resolve(null),
      ]);

      if (emailOwner) {
        throw new Error("This email is already in use.");
      }

      if (phoneOwner) {
        throw new Error("This phone number is already in use.");
      }

      return prisma.user.update({
        where: { id: currentUser.id },
        data: {
          firstName: validatedData.firstName.trim() || null,
          lastName: validatedData.lastName.trim() || null,
          email,
          phoneNumber,
          userName: validatedData.userName.trim(),
        },
        select: {
          firstName: true,
          lastName: true,
          email: true,
          phoneNumber: true,
          userName: true,
        },
      });
    },
  });
};

export const updatePassword = async (
  currentPassword: string,
  newPassword: string,
) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedData = passwordUpdateSchema.parse({
        currentPassword,
        newPassword,
      });

      const user = await prisma.user.findUnique({
        where: { id: currentUser.id },
        select: { password: true },
      });

      if (!user) {
        throw new Error("User not found!");
      }

      const isPasswordCorrect = await verifyPassword(
        validatedData.currentPassword,
        user.password,
      );

      if (!isPasswordCorrect) {
        throw new Error("Current password is incorrect!");
      }

      const isSamePassword = await verifyPassword(
        validatedData.newPassword,
        user.password,
      );

      if (isSamePassword) {
        throw new Error("New password must be different from current password!");
      }

      const newHashedPassword = await hashPassword(validatedData.newPassword);
      await prisma.user.update({
        where: { id: currentUser.id },
        data: { password: newHashedPassword },
      });

      return {
        success: true,
        message: "Password updated successfully",
      };
    },
  });
};
