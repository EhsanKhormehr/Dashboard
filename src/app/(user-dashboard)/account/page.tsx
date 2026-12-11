import AccountStatsSection from "@/features/account/home/components/account-stats-section";
import RecentAddresses from "@/features/account/home/components/recent-addresses";
import RecentOrder from "@/features/account/home/components/recent-order";
import RecentTickets from "@/features/account/home/components/recent-tickets";
import RecentlyPurchasedProducts from "@/features/account/home/components/recently-purchased-products";
import { getAccountDashboardData } from "@/features/account/home/services/actions";
import React from "react";

const Account = async () => {
  const dashboardData = await getAccountDashboardData();

  return (
    <div>
      <AccountStatsSection stats={dashboardData.stats} />
      <RecentlyPurchasedProducts products={dashboardData.recentProducts} />
      <RecentOrder orders={dashboardData.recentOrders} />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <RecentTickets tickets={dashboardData.recentTickets} />
        <RecentAddresses addresses={dashboardData.addresses} />
      </div>
    </div>
  );
};

export default Account;
