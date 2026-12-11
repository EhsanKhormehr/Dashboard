"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllOrders, getOrderById, type GetOrdersParams } from "./actions";

export const useGetOrders = (params: GetOrdersParams) => {
  return useQuery({
    queryKey: ["orders", params],
    queryFn: () => getAllOrders(params),
  });
};

export const useGetOrderById = (orderId: string) => {
  return useQuery({
    queryKey: ["orders", orderId],
    queryFn: () => getOrderById(orderId),
    enabled: Boolean(orderId),
  });
};
