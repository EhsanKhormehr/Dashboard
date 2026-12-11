import ShopTitle from "@/components/common/shop-title";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import RecentOrderTable from "./recent-order-table";
import type { getAccountDashboardData } from "../services/actions";

type RecentOrders = Awaited<ReturnType<typeof getAccountDashboardData>>["recentOrders"];

type RecentOrderProps = {
  orders: RecentOrders;
};

const RecentOrder = ({ orders }: RecentOrderProps) => {
  return (
    <div className="bg-surface shadow-card rounded-2xl w-full mt-5 px-4 py-8">
      <div className="flex justify-between items-center">
        <ShopTitle title="Recent Orders" className="text-md" />
        <Button asChild variant="secondary" size="icon" aria-label="View all orders">
          <Link href="/account/orders">
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-5 overflow-x-auto">
        <RecentOrderTable orders={orders} />
      </div>
    </div>
  );
};

export default RecentOrder;
