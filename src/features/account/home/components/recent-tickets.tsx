import ShopTitle from "@/components/common/shop-title";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import React from "react";
import RecentTicketCard from "./recent-ticket-card";
import type { getAccountDashboardData } from "../services/actions";

type RecentTickets = Awaited<ReturnType<typeof getAccountDashboardData>>["recentTickets"];

type RecentTicketsProps = {
  tickets: RecentTickets;
};

const RecentTickets = ({ tickets }: RecentTicketsProps) => {
  return (
    <div className="bg-surface shadow-card rounded-2xl mt-5 px-4 py-8 min-w-0">
      <div className="flex justify-between items-center gap-3">
        <ShopTitle title="Latest Support Tickets" className="text-md" />
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/account/tickets/new">
              <Plus />
              New
            </Link>
          </Button>
          <Button asChild variant="secondary" size="icon" aria-label="View all tickets">
            <Link href="/account/tickets">
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
      {tickets.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
          You haven&apos;t created any support tickets yet.
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {tickets.map((ticket) => (
            <RecentTicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentTickets;
