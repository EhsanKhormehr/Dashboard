import ShopTitle from "@/components/common/shop-title";
import OrdersTable from "@/features/account/orders/components/orders-table";
import { getOrders } from "@/features/account/orders/services/actions";
import React from "react";

const Orders = async () => {
  const orders = await getOrders();

  return (
    <div className="mt-5 w-full rounded-2xl bg-surface px-4 py-8 shadow-card">
      <ShopTitle title="Orders" />
      <span className="text-xs text-muted-foreground">
        View and manage your orders
      </span>
      <div className="mt-5">
        <OrdersTable orders={orders} />
      </div>
    </div>
  );
};

export default Orders;
