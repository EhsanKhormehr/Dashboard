"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateMyAccount } from "./actions";
import { toast } from "sonner";

export const useUpdateMyAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMyAccount,
    onSuccess: async (result) => {
      if (!result.changed) {
        toast.info("No changes to save.");
        return;
      }

      if (result.requiresLogin) {
        toast.success("Account updated. Please sign in again.");
        window.location.replace("/login");
        return;
      }

      await queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("Account updated successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Unable to update account.");
    },
  });
};
