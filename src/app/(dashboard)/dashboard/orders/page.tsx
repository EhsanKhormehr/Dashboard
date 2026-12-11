import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import OrdersFilter from "@/features/dashboard/orders/components/orders-filter";
import OrdersStats from "@/features/dashboard/orders/components/orders-stats";
import OrdersTable from "@/features/dashboard/orders/components/orders-table";
import {
  getAllOrders,
  getOrdersStats,
  type GetOrdersParams,
} from "@/features/dashboard/orders/services/actions";

type DashboardOrdersProps = {
  searchParams: Promise<GetOrdersParams>;
};

const DashboardOrders = async ({ searchParams }: DashboardOrdersProps) => {
  const params = await searchParams;
  const [ordersData, stats] = await Promise.all([
    getAllOrders(params),
    getOrdersStats(),
  ]);

  return (
    <div>
      <PageHeader title="Orders" />

      <div className="mt-6 space-y-6">
        <OrdersStats stats={stats} />

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">All Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <OrdersFilter />
            <OrdersTable orders={ordersData.orders} />
            <Pagination
              baseHref="/dashboard/orders"
              currentPage={ordersData.page}
              pageSize={String(ordersData.perPage)}
              totalItemsCount={ordersData.totalCount}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardOrders;
