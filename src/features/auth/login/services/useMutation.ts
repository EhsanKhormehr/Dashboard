"use client";
import { useMutation } from "@tanstack/react-query";
import type { LoginFormValues } from "../types/schema";
import type { AuthResponse } from "../../types/shared";
import { authFetch } from "../../services/authFetch";
export const useLogin = () =>
  useMutation({
    mutationFn: (values: LoginFormValues) =>
      authFetch<AuthResponse>("/api/auth/login", values),
    onSuccess: (data) => {
      window.location.replace(
        data.user.role === "ADMIN" ? "/dashboard" : "/account",
      );
    },
  });
