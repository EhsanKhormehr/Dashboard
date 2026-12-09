"use client";
import { useMutation } from "@tanstack/react-query";
import type { SignUpFormValues } from "../types/schema";
import type { AuthResponse } from "../../types/shared";
import { authFetch } from "../../services/authFetch";
export const useSignUp = () =>
  useMutation({
    mutationFn: (values: SignUpFormValues) =>
      authFetch<AuthResponse>("/api/auth/signup", values),
    onSuccess: () => {
      window.location.replace("/login");
    },
  });
