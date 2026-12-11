import { Card, CardContent } from "@/components/ui/card";
import {
  CircleDollarSign,
  Clock3,
  PackageCheck,
  ShoppingBag,
} from "lucide-react";
import type { getOrdersStats } from "../services/actions";

type OrdersStatsProps = {
  stats: Awaited<ReturnType<typeof getOrdersStats>>;
};

const OrdersStats = ({ stats }: OrdersStatsProps) => {
  const cards = [
    {
      title: "Total Orders",
      value: stats.totalOrders.toLocaleString("en-US"),
      icon: ShoppingBag,
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders.toLocaleString("en-US"),
      icon: Clock3,
    },
    {
      title: "Processing Orders",
      value: stats.processingOrders.toLocaleString("en-US"),
      icon: PackageCheck,
    },
    {
      title: "Paid Revenue",
      value: `$${stats.totalRevenue.toLocaleString("en-US")}`,
      icon: CircleDollarSign,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.title} className="shadow-card">
            <CardContent className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-sm text-muted-foreground">{item.title}</p>
                <p className="mt-2 text-2xl font-bold">{item.value}</p>
              </div>
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default OrdersStats;
