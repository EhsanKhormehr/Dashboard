"use client";

import React from "react";
import { useGetTicketById } from "../services/useQueries";
import TicketDetailsWrapper from "@/features/shared/tickets/components/ticket-details-wrapper";
import type { getTicketById } from "../services/actions";
import { TicketDetailsLoadingSkeleton } from "@/components/common/loading-skeletons";

type TicketUserDetailsWrapperProps = {
  ticketId: string;
  initialTicket: NonNullable<Awaited<ReturnType<typeof getTicketById>>>;
};

const TicketUserDetailsWrapper = ({
  ticketId,
  initialTicket,
}: TicketUserDetailsWrapperProps) => {
  const { data: ticket, isLoading, isError } = useGetTicketById(ticketId, initialTicket);

  if (isLoading) {
    return <TicketDetailsLoadingSkeleton />;
  }

  if (isError || !ticket) {
    return (
      <div className="p-6 text-center text-sm text-destructive">
        Could not load this ticket. Please refresh the page and try again.
      </div>
    );
  }

  return <TicketDetailsWrapper ticket={ticket} role="USER" />;
};

export default TicketUserDetailsWrapper;
