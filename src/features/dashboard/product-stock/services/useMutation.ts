"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateProductStock } from "./action";

export const useUpdateProductStock = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProductStock,
    onSuccess: async ({ updated }) => {
      if (updated) {
        toast.success("Product stock updated successfully!");
      } else {
        toast.error("Stock changed or product was removed. Please try again.");
      }
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      router.refresh();
    },
  });
};
