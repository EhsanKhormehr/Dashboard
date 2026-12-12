"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { placeOrder, validateDiscountCode } from "./actions";

export const useValidateDiscountCode = () => {
  return useMutation({
    mutationFn: validateDiscountCode,
    onSuccess: () => {
      toast.success("Discount code applied successfully.");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

export const usePlaceOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: placeOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Your order has been placed successfully.");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
