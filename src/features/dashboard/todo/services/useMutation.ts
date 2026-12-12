"use client";

import { useMutation } from "@tanstack/react-query";
import {
  createTodo,
  deleteTodo,
  toggleTodoCompletion,
  toggleTodoFavorite,
} from "./actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ToggleFavoriteTodoVariables = {
  id: string;
  isFavorite: boolean;
};

type ToggleTodoCompletionVariables = {
  id: string;
  isCompleted: boolean;
};

export const useCreateTodo = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      router.refresh();
      toast.success("Todo created successfully!");
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useToggleFavoriteTodo = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: ({ id, isFavorite }: ToggleFavoriteTodoVariables) =>
      toggleTodoFavorite(id, isFavorite),
    onSuccess: () => {
      router.refresh();
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useToggleTodoCompletion = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: ({ id, isCompleted }: ToggleTodoCompletionVariables) =>
      toggleTodoCompletion(id, isCompleted),
    onSuccess: (_data, variables) => {
      router.refresh();
      toast.success(
        variables.isCompleted
          ? "Task marked as completed!"
          : "Task reopened successfully!",
      );
    },
    onError: (error) => toast.error(error.message),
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
    onError: (error) => toast.error(error.message),
  });
};
