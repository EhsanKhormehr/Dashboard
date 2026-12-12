import { Prisma } from "../../../../../generated/prisma/client";

export const userListSelect = {
  id: true,
  userName: true,
  firstName: true,
  lastName: true,
  email: true,
  phoneNumber: true,
  role: true,
  isBanned: true,
  createdAt: true,
  _count: {
    select: {
      orders: true,
      tickets: true,
    },
  },
} satisfies Prisma.UserSelect;

export type DashboardUser = Prisma.UserGetPayload<{
  select: typeof userListSelect;
}>;

export const userDetailsSelect = {
  id: true,
  userName: true,
  firstName: true,
  lastName: true,
  email: true,
  phoneNumber: true,
  role: true,
  isBanned: true,
  bannedAt: true,
  banReason: true,
  createdAt: true,
  updatedAt: true,
  addresses: {
    select: {
      id: true,
      province: true,
      city: true,
      street: true,
      buildingNo: true,
      unit: true,
      postalCode: true,
      phoneNumber: true,
      recipientName: true,
      addressLabel: true,
      isDefault: true,
    },
    orderBy: { createdAt: "desc" },
  },
  orders: {
    select: {
      id: true,
      orderNumber: true,
      status: true,
      paymentStatus: true,
      totalAmount: true,
      createdAt: true,
      _count: { select: { items: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 10,
  },
  tickets: {
    select: {
      id: true,
      subject: true,
      category: true,
      status: true,
      updatedAt: true,
      _count: { select: { messages: true } },
    },
    orderBy: { updatedAt: "desc" },
    take: 10,
  },
  _count: {
    select: {
      orders: true,
      tickets: true,
      addresses: true,
    },
  },
} satisfies Prisma.UserSelect;

export type DashboardUserDetails = Prisma.UserGetPayload<{
  select: typeof userDetailsSelect;
}> & {
  totalSpent: number;
};

export type DashboardUsersStats = {
  totalUsers: number;
  activeUsers: number;
  bannedUsers: number;
  adminUsers: number;
};
