"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateOrder, type UpdateOrderInput } from "./actions";

export const useUpdateOrder = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: UpdateOrderInput) => updateOrder(data),
    onSuccess: () => {
      router.refresh();
      toast.success("Order updated successfully!");
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Unable to update order.");
    },
  });
};
