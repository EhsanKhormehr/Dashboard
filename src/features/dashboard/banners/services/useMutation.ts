"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  createBanner,
  deleteBanner,
  toggleBannerActive,
  updateBanner,
} from "./actions";
import type { BannerFormValues } from "../types/schema";

export const useCreateBanner = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: createBanner,
    onSuccess: () => {
      router.push("/dashboard/banners");
      router.refresh();
      toast.success("Banner created successfully!");
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useUpdateBanner = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: BannerFormValues }) =>
      updateBanner(id, data),
    onSuccess: () => {
      router.push("/dashboard/banners");
      router.refresh();
      toast.success("Banner updated successfully!");
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useToggleBannerActive = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: toggleBannerActive,
    onSuccess: (_, variables) => {
      router.refresh();
      toast.success(
        variables.isActive
          ? "Banner activated successfully!"
          : "Banner disabled successfully!",
      );
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useDeleteBanner = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: deleteBanner,
    onSuccess: () => {
      router.refresh();
      toast.success("Banner deleted successfully!");
    },
    onError: (error) => toast.error(error.message),
  });
};
