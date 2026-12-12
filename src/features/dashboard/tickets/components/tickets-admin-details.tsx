"use client"
import React from "react";
import { useGetTicketById } from "../services/useQueries";
import TicketDetailsWrapper from "@/features/shared/tickets/components/ticket-details-wrapper";
import { TicketDetailsLoadingSkeleton } from "@/components/common/loading-skeletons";

type TicketAdminDetailsWrapperProps = {
  ticketId: string;
};

const TicketAdminDetailsWrapper =  ({
  ticketId,
}: TicketAdminDetailsWrapperProps) => {
  const { data: ticket, isLoading, isError } = useGetTicketById(ticketId);

  if (isLoading) {
    return <TicketDetailsLoadingSkeleton />;
  }

  if (isError || !ticket) {
    return (
      <div className="p-8 text-center text-sm text-destructive">
        Unable to load this ticket. Please refresh the page and try again.
      </div>
    );
  }

  return <TicketDetailsWrapper ticket={ticket} role="ADMIN" />;
};

export default TicketAdminDetailsWrapper;
