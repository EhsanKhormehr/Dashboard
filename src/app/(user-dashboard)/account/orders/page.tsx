import ShopTitle from "@/components/common/shop-title";
import OrdersFilter from "@/features/account/orders/components/orders-filter";
import OrdersPagination from "@/features/account/orders/components/orders-pagination";
import OrdersTable from "@/features/account/orders/components/orders-table";
import { getOrders } from "@/features/account/orders/services/actions";
import type { OrderStatus } from "../../../../../generated/prisma/enums";
import React from "react";

type OrdersPageProps = {
  searchParams: Promise<{
    search?: string;
    status?: OrderStatus | "DEFAULT";
    sort?: "newest" | "oldest";
    perPage?: string;
    page?: string;
  }>;
};

const Orders = async ({ searchParams }: OrdersPageProps) => {
  const params = await searchParams;
  const ordersData = await getOrders(params);

  return (
    <div className="mt-5 w-full rounded-2xl bg-surface px-4 py-8 shadow-card">
      <ShopTitle title="Orders" />
      <span className="text-xs text-muted-foreground">
        View and manage your orders
      </span>
      <div className="mt-5">
        <OrdersFilter />
        <div className="overflow-x-auto">
          <OrdersTable orders={ordersData.orders} />
        </div>
        <OrdersPagination
          currentPage={ordersData.page}
          pageSize={String(ordersData.perPage)}
          totalItemsCount={ordersData.totalCount}
        />
      </div>
    </div>
  );
};

export default Orders;
