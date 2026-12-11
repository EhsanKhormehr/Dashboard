"use client";

import { useQuery } from "@tanstack/react-query";
import { getCart } from "./actions";

export const useGetCart = (enabled = true) => {
  return useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
    enabled,
    retry: false,
  });
};
