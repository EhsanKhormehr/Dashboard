"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateMyAccount } from "./actions";
import { toast } from "sonner";

export const useUpdateMyAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMyAccount,
    onSuccess: (user) => {
      if (user.requiresLogin) {
        window.location.replace("/login");
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("User updated successfully!");
    },
  });
};
