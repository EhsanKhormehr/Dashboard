import { Prisma } from "../../../../../generated/prisma/client";

const orderUserSelect = {
  id: true,
  userName: true,
  firstName: true,
  lastName: true,
  email: true,
  phoneNumber: true,
} as const;

export type DashboardOrder = Prisma.OrderGetPayload<{
  include: {
    user: {
      select: typeof orderUserSelect;
    };
    _count: {
      select: {
        items: true;
      };
    };
  };
}>;

export type DashboardOrderDetails = Prisma.OrderGetPayload<{
  include: {
    user: {
      select: typeof orderUserSelect;
    };
    items: {
      orderBy: {
        createdAt: "asc";
      };
    };
    statusHistory: {
      orderBy: {
        createdAt: "asc";
      };
      include: {
        changedBy: {
          select: {
            id: true;
            userName: true;
            firstName: true;
            lastName: true;
            role: true;
          };
        };
      };
    };
  };
}>;
