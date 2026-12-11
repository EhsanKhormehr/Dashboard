"use server";

import { executeAction } from "@/lib/executeAction";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/features/auth/utils/requireUser";
import { addressSchema, type AddressFormValue } from "../types/schema";

export const createAddress = async (data: AddressFormValue) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedData = addressSchema.parse(data);
      const defaultAddress = await prisma.address.findFirst({
        where: {
          userId: currentUser.id,
          isDefault: true,
        },
        select: { id: true },
      });

      return prisma.address.create({
        data: {
          ...validatedData,
          addressLabel: validatedData.addressLabel || null,
          unit: validatedData.unit || null,
          isDefault: !defaultAddress,
          userId: currentUser.id,
        },
      });
    },
  });
};

export const getAddresses = async () => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();

      return prisma.address.findMany({
        where: {
          userId: currentUser.id,
        },
        orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
      });
    },
  });
};

export const makeAddressDefault = async (addressId: string) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const address = await prisma.address.findFirst({
        where: {
          id: addressId,
          userId: currentUser.id,
        },
        select: { id: true },
      });

      if (!address) {
        throw new Error("Address not found.");
      }

      await prisma.$transaction([
        prisma.address.updateMany({
          where: { userId: currentUser.id },
          data: { isDefault: false },
        }),
        prisma.address.update({
          where: { id: address.id },
          data: { isDefault: true },
        }),
      ]);

      return { success: true };
    },
  });
};

export const deleteAddress = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const address = await prisma.address.findFirst({
        where: {
          id,
          userId: currentUser.id,
        },
        select: {
          id: true,
          isDefault: true,
        },
      });

      if (!address) {
        throw new Error("Address not found.");
      }

      await prisma.$transaction(async (transaction) => {
        await transaction.address.delete({ where: { id: address.id } });

        if (address.isDefault) {
          await transaction.address.updateMany({
            where: { userId: currentUser.id },
            data: { isDefault: false },
          });

          const nextAddress = await transaction.address.findFirst({
            where: { userId: currentUser.id },
            orderBy: { updatedAt: "desc" },
            select: { id: true },
          });

          if (nextAddress) {
            await transaction.address.update({
              where: { id: nextAddress.id },
              data: { isDefault: true },
            });
          }
        }
      });

      return { success: true };
    },
  });
};

export const updateAddress = async (id: string, data: AddressFormValue) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedData = addressSchema.parse(data);
      const address = await prisma.address.findFirst({
        where: {
          id,
          userId: currentUser.id,
        },
        select: { id: true },
      });

      if (!address) {
        throw new Error("Address not found.");
      }

      return prisma.address.update({
        where: { id: address.id },
        data: {
          province: validatedData.province,
          city: validatedData.city,
          street: validatedData.street,
          buildingNo: validatedData.buildingNo,
          postalCode: validatedData.postalCode,
          phoneNumber: validatedData.phoneNumber,
          recipientName: validatedData.recipientName,
          addressLabel: validatedData.addressLabel || null,
          unit: validatedData.unit || null,
        },
      });
    },
  });
};
