"use client";

import { useMutation } from "@tanstack/react-query";
import { createTeamMember } from "./actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const useCreateTeamMember = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: createTeamMember,

    onSuccess: () => {
      router.refresh();
      toast.success("New Team Member Created Successfully!");
    },
  });
};
