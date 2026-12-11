"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePassword, updateUserInfo } from "./actions";
import { toast } from "sonner";

type UpdatePasswordVariables = {
  currentPassword: string;
  newPassword: string;
};

const handleProfileError = (error: Error) => {
  toast.error(error.message || "Something went wrong. Please try again.");
};

export const useUpdateUserInfo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserInfo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("User information updated successfully!");
    },
    onError: handleProfileError,
  });
};

export const useUpdatePassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ currentPassword, newPassword }: UpdatePasswordVariables) =>
      updatePassword(currentPassword, newPassword),
    onSuccess: () => {
      toast.success("Password updated successfully!");
    },
    onError: handleProfileError,
  });
};
