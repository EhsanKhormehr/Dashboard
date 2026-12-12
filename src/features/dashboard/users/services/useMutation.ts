"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  updateUserBanStatus,
  updateUserRole,
} from "./actions";
import type {
  UpdateUserBanStatusInput,
  UpdateUserRoleInput,
} from "../types/schema";

export const useUpdateUserRole = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: UpdateUserRoleInput) => updateUserRole(data),
    onSuccess: () => {
      router.refresh();
      toast.success("User role updated successfully.");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Unable to update user role.",
      );
    },
  });
};

export const useUpdateUserBanStatus = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: UpdateUserBanStatusInput) =>
      updateUserBanStatus(data),
    onSuccess: (user) => {
      router.refresh();
      toast.success(
        user.isBanned
          ? "User has been banned and their sessions were revoked."
          : "User has been unbanned successfully.",
      );
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Unable to update user status.",
      );
    },
  });
};
