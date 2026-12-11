"use client";

import { useQuery } from "@tanstack/react-query";
import { getTicketById, getTickets } from "./actions";
import { TicketCategory, TicketStatus } from "../../../../../generated/prisma/enums";

type UseGetTicketsVariables = {
  search?: string;
  status?: TicketStatus | "DEFAULT";
  category?: TicketCategory | "DEFAULT";
  perPage?: string;
  page?: string;
};

type TicketDetails = NonNullable<Awaited<ReturnType<typeof getTicketById>>>;

export const useGetTickets = (params: UseGetTicketsVariables) => {
  return useQuery({
    queryFn: () => getTickets(params),
    queryKey: ["tickets", params],
  });
};

export const useGetTicketById = (
  id: string,
  initialData?: TicketDetails,
) => {
  return useQuery({
    queryFn: () => getTicketById(id),
    queryKey: ["tickets", id],
    initialData,
    staleTime: 30_000,
  });
};
