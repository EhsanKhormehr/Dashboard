import PageHeader from "@/components/common/page-header";

import DashboardCard from "@/features/dashboard/home/components/dashboard-card";
import DashboardChart from "@/features/dashboard/home/components/dashboard-chart";
import DashboardDeals from "@/features/dashboard/home/components/dashboard-deals-table";

import {
  getDashboardOverview,
  getDashboardSales,
} from "@/features/dashboard/home/services/actions";

import { Users, Box, ShoppingCart, DollarSign } from "lucide-react";

export default async function Dashboard() {
  const [overview, salesData] = await Promise.all([
    getDashboardOverview(),
    getDashboardSales("12m"),
  ]);

  const { stats, recentOrders } = overview;

  return (
    <div>
      <PageHeader title="Dashboard" />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 mt-6">
        <DashboardCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString("en-US")}
          description="Registered customer accounts"
          icon={Users}
          variant="purple"
        />

        <DashboardCard
          title="Total Products"
          value={stats.totalProducts.toLocaleString("en-US")}
          description="Products in catalog"
          icon={Box}
          variant="yellow"
        />

        <DashboardCard
          title="Total Orders"
          value={stats.totalOrders.toLocaleString("en-US")}
          description="All recorded orders"
          icon={ShoppingCart}
          variant="green"
        />

        <DashboardCard
          title="Paid Revenue"
          value={`$${stats.paidRevenue.toLocaleString("en-US")}`}
          description="Revenue from paid orders"
          icon={DollarSign}
          variant="orange"
        />
      </div>

      <div className="mt-10">
        <DashboardChart initialData={salesData} />
      </div>

      <div className="mt-10">
        <DashboardDeals orders={recentOrders} />
      </div>
    </div>
  );
}
