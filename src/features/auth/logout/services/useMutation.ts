"use client";
import { useMutation } from "@tanstack/react-query";
import { authFetch } from "../../services/authFetch";
export const useLogout = () =>
  useMutation({
    mutationFn: () => authFetch<{ message: string }>("/api/auth/logout"),
    onSuccess: () => window.location.replace("/login"),
  });
