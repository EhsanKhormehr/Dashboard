import TicketUserDetailsWrapper from "@/features/account/tickets/components/ticket-user-details";
import { getTicketById } from "@/features/account/tickets/services/actions";
import { notFound } from "next/navigation";
import React from "react";

type TicketDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const TicketDetailsPage = async ({ params }: TicketDetailsPageProps) => {
  const { id } = await params;
  const ticket = await getTicketById(id);

  if (!ticket) {
    notFound();
  }

  return (
    <div className="mt-5 w-full rounded-2xl bg-surface px-4 py-8 shadow-card">
      <TicketUserDetailsWrapper ticketId={id} initialTicket={ticket} />
    </div>
  );
};

export default TicketDetailsPage;
