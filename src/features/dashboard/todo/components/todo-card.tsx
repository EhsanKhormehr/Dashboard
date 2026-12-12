"use client";

import { CircleX, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import ConfirmDialog from "@/components/common/confirm-dialog";
import {
  useDeleteTodo,
  useToggleFavoriteTodo,
  useToggleTodoCompletion,
} from "../services/useMutation";

type TodoCardProps = {
  id: string;
  title: string;
  isFavorite: boolean;
  isCompleted: boolean;
};

export default function TodoCard({
  id,
  title,
  isFavorite,
  isCompleted,
}: TodoCardProps) {
  const { mutate: toggleFavorite, isPending: isUpdatingFavorite } =
    useToggleFavoriteTodo();
  const { mutate: toggleCompletion, isPending: isUpdatingCompletion } =
    useToggleTodoCompletion();
  const { mutate: deleteTodo, isPending: isDeleting } = useDeleteTodo();

  const toggleFavoriteHandler = () => {
    toggleFavorite({ id, isFavorite });
  };

  const toggleCompletionHandler = (checked: boolean | "indeterminate") => {
    toggleCompletion({ id, isCompleted: checked === true });
  };

  return (
    <div className="border rounded-xl bg-surface p-5 md:p-8 flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-4">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={toggleCompletionHandler}
          disabled={isUpdatingCompletion}
          aria-label={
            isCompleted ? `Reopen task: ${title}` : `Complete task: ${title}`
          }
        />

        <div className="flex min-w-0 flex-col gap-1">
          <span
            className={`font-semibold break-words ${
              isCompleted ? "line-through text-muted-foreground" : ""
            }`}
          >
            {title}
          </span>
          <Badge
            variant={isCompleted ? "secondary" : "outline"}
            className="w-fit"
          >
            {isCompleted ? "Completed" : "In Progress"}
          </Badge>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleFavoriteHandler}
          disabled={isUpdatingFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Star
            strokeWidth={1}
            className={
              isFavorite
                ? "fill-[#FFD56D] stroke-[#FFD56D]"
                : "text-dashboard-text/50"
            }
          />
        </Button>

        <ConfirmDialog
          title="Are you sure to delete this todo?"
          trigger={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={isDeleting}
              aria-label="Delete task"
            >
              <CircleX className="text-dashboard-text/50 hover:text-destructive" />
            </Button>
          }
          cancelText="Cancel"
          confirmText={isDeleting ? "Deleting..." : "Delete"}
          onConfirm={() => deleteTodo(id)}
          confirmVariant="destructive"
        />
      </div>
    </div>
  );
}
