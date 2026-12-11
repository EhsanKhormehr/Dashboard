import React from "react";
import { Headphones, Package, ShoppingBag, Wallet } from "lucide-react";
import AccountStatsBox, { AccountStatsBoxProps } from "./account-stats-box";
import { formatAccountCurrency } from "@/features/account/shared/lib/order-status";
import type { getAccountDashboardData } from "../services/actions";

type AccountStats = Awaited<ReturnType<typeof getAccountDashboardData>>["stats"];

type AccountStatsSectionProps = {
  stats: AccountStats;
};

const AccountStatsSection = ({ stats }: AccountStatsSectionProps) => {
  const cards: AccountStatsBoxProps[] = [
    {
      title: "Total Spent",
      value: formatAccountCurrency(stats.totalSpent),
      description: "Across successfully paid orders",
      icon: Wallet,
      variant: "green",
    },
    {
      title: "My Orders",
      value: `${stats.totalOrders} Orders`,
      description: `${stats.activeOrders} active orders`,
      icon: ShoppingBag,
      variant: "purple",
    },
    {
      title: "Purchased Items",
      value: `${stats.purchasedItems} Items`,
      description: `${stats.deliveredItems} items delivered`,
      icon: Package,
      variant: "orange",
    },
    {
      title: "Support Tickets",
      value: `${stats.openTickets} Open Tickets`,
      description: `${stats.totalTickets} total support tickets`,
      icon: Headphones,
      variant: "yellow",
    },
  ];

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-8">
      {cards.map((card) => (
        <AccountStatsBox key={card.title} {...card} />
      ))}
    </div>
  );
};

export default AccountStatsSection;
