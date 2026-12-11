import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ticketStatusLabels, ticketStatusVariants } from "@/features/account/shared/lib/tickets-status";
import { formatTimeAgo } from "@/features/account/shared/lib/order-status";
import Link from "next/link";
import React from "react";
import type { getAccountDashboardData } from "../services/actions";

type RecentTicket = Awaited<ReturnType<typeof getAccountDashboardData>>["recentTickets"][number];

type RecentTicketCardProps = {
  ticket: RecentTicket;
};

const RecentTicketCard = ({ ticket }: RecentTicketCardProps) => {
  const latestMessage = ticket.messages[0];

  return (
    <div className="border rounded-xl p-4 bg-background dark:bg-background/40 min-w-0">
      <div className="flex justify-between items-start gap-4">
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-semibold text-foreground truncate">
            {ticket.subject}
          </span>
          <span className="text-[11px] text-muted-foreground mt-1">
            {ticket.category.toLowerCase().replaceAll("_", " ")}
          </span>
          <span className="text-xs font-normal text-muted-foreground mt-2 line-clamp-2">
            {latestMessage?.message ?? "No messages yet"}
          </span>
          <span className="text-[11px] text-muted-foreground mt-2">
            {latestMessage
              ? `${latestMessage.isAdmin ? "Support replied" : "Your reply"} ${formatTimeAgo(latestMessage.createdAt)}`
              : `Updated ${formatTimeAgo(ticket.updatedAt)}`}
          </span>
        </div>
        <div className="flex flex-col items-end gap-3 shrink-0">
          <Button asChild variant="outline" size="sm">
            <Link href={`/account/tickets/${ticket.id}`}>View</Link>
          </Button>
          <Badge className={ticketStatusVariants[ticket.status]}>
            {ticketStatusLabels[ticket.status] ?? ticket.status}
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default RecentTicketCard;
