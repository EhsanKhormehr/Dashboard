"use client";
import { useQuery } from "@tanstack/react-query";
import { authFetch } from "../../services/authFetch";
import type { MeResponse } from "../../types/shared";
export const useMeQuery = () =>
  useQuery({
    queryKey: ["me"],
    queryFn: () => authFetch<MeResponse>("/api/auth/me", undefined, "GET"),
    retry: false,
  });
