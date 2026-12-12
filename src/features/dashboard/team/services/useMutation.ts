"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { NewTeamMemberFormValues } from "../types/schema";
import {
  createTeamMember,
  deleteTeamMember,
  updateTeamMember,
} from "./actions";

type UpdateTeamMemberVariables = {
  id: string;
  data: NewTeamMemberFormValues;
};

export const useCreateTeamMember = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTeamMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
      router.refresh();
      toast.success("New Team Member Created Successfully!");
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useUpdateTeamMember = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateTeamMemberVariables) =>
      updateTeamMember(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
      router.refresh();
      toast.success("Team Member Updated Successfully!");
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useDeleteTeamMember = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTeamMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
      router.refresh();
      toast.success("Team Member Deleted Successfully!");
    },
    onError: (error) => toast.error(error.message),
  });
};
