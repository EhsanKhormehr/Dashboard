"use client";

import React from "react";
import { useGetTicketById } from "../services/useQueries";
import TicketDetailsWrapper from "@/features/shared/tickets/components/ticket-details-wrapper";
import type { getTicketById } from "../services/actions";

type TicketUserDetailsWrapperProps = {
  ticketId: string;
  initialTicket: NonNullable<Awaited<ReturnType<typeof getTicketById>>>;
};

const TicketUserDetailsWrapper = ({
  ticketId,
  initialTicket,
}: TicketUserDetailsWrapperProps) => {
  const { data: ticket, isError } = useGetTicketById(ticketId, initialTicket);

  if (!ticket) {
    return (
      <div className="p-6 text-center text-sm text-muted-foreground">
        {isError ? "Could not load this ticket." : "Loading ticket..."}
      </div>
    );
  }

  return <TicketDetailsWrapper ticket={ticket} role="USER" />;
};

export default TicketUserDetailsWrapper;
