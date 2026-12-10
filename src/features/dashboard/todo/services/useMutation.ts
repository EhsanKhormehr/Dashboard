"use client";

import { useMutation } from "@tanstack/react-query";
import { createTodo, deleteTodo, toggleTodoFavorite } from "./actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ToggleFavoriteTodoVariables = {
  id: string;
  isFavorite: boolean;
};

export const useCreateTodo = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: createTodo,

    onSuccess: () => {
      router.refresh();
      toast.success("Todo created successfully!");
    },
  });
};

export const useToggleFavoriteTodo = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: ({ id, isFavorite }: ToggleFavoriteTodoVariables) => {
      return toggleTodoFavorite(id, isFavorite);
    },

    onSuccess: () => {
      router.refresh();
    },
  });
};

export const useDeleteTodo = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: deleteTodo,

    onSuccess: () => {
      router.refresh();
      toast.success("Todo deleted successfully!");
    },
  });
};