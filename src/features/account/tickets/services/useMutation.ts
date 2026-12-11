"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTicket, replyTicket } from "./actions";
import { toast } from "sonner";

export const useCreateTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Ticket created successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Could not create the ticket.");
    },
  });
};

export const useReplyTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ message, ticketId }: { message: string; ticketId: string }) =>
      replyTicket({ message, ticketId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      toast.success("Reply sent successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Could not send your reply.");
    },
  });
};
