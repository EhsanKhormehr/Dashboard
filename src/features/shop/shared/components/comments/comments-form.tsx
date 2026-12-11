"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Send, Star } from "lucide-react";
import React, { useState } from "react";
import Link from "next/link";
import { useCommentsContext } from "./comments-context";
import { useSubmitArticleComment } from "@/features/shop/blogs/services/useMutation";
import { useSubmitProductReview } from "@/features/shop/products/services/useMutation";

const ratingLabels = {
  1: "Poor",
  2: "Fair",
  3: "Average",
  4: "Good",
  5: "Excellent",
} as const;

const ratingVariants = {
  1: {
    className:
      "bg-red-50 text-red-700 border-red-200 fill-red-500 stroke-red-500 dark:bg-red-400/10 dark:text-red-400 dark:border-red-400/20 dark:fill-red-400 dark:stroke-red-400",
  },
  2: {
    className:
      "bg-orange-50 text-orange-700 border-orange-200 fill-orange-500 stroke-orange-500 dark:bg-orange-400/10 dark:text-orange-400 dark:border-orange-400/20 dark:fill-orange-400 dark:stroke-orange-400",
  },
  3: {
    className:
      "bg-yellow-50 text-yellow-700 border-yellow-200 fill-yellow-500 stroke-yellow-500 dark:bg-yellow-400/10 dark:text-yellow-400 dark:border-yellow-400/20 dark:fill-yellow-400 dark:stroke-yellow-400",
  },
  4: {
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 fill-emerald-500 stroke-emerald-500 dark:bg-emerald-400/10 dark:text-emerald-400 dark:border-emerald-400/20 dark:fill-emerald-400 dark:stroke-emerald-400",
  },
  5: {
    className:
      "bg-blue-50 text-blue-700 border-blue-200 fill-blue-500 stroke-blue-500 dark:bg-blue-400/10 dark:text-blue-400 dark:border-blue-400/20 dark:fill-blue-400 dark:stroke-blue-400",
  },
} as const;

type RatingScore = keyof typeof ratingLabels;

type CommentsFormProps = {
  userId: string | null;
  blogId: string;
  productId: string;
};

const CommentsForm = ({ userId, blogId, productId }: CommentsFormProps) => {
  const [score, setScore] = useState<RatingScore>(1);
  const [commentValue, setCommentValue] = useState("");
  const { type } = useCommentsContext();

  const {
    mutate: submitArticleComment,
    isPending: isSubmittingArticleComment,
  } = useSubmitArticleComment();
  const {
    mutate: submitProductReview,
    isPending: isSubmittingProductReview,
  } = useSubmitProductReview();

  const isPending =
    type === "blog"
      ? isSubmittingArticleComment
      : isSubmittingProductReview;

  const submitComment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = commentValue.trim();
    if (!content || !userId || isPending) return;

    if (type === "blog") {
      submitArticleComment(
        { blogId, userId, content },
        { onSuccess: () => setCommentValue("") },
      );
      return;
    }

    submitProductReview(
      { productId, content, rate: score, userId },
      { onSuccess: () => setCommentValue("") },
    );
  };

  if (!userId) {
    return (
      <p className="mt-5 text-sm text-muted-foreground">
        Please <Link href="/login" className="text-primary underline">sign in</Link> to leave a {type === "product" ? "review" : "comment"}.
      </p>
    );
  }

  return (
    <form onSubmit={submitComment}>
      {type === "product" && (
        <div className="border py-2 px-4 mt-5 rounded-lg bg-background flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground font-semibold">
              Your Rating
            </span>
            <div className="flex items-center mt-1 gap-1">
              {Array.from({ length: 5 }).map((_, index) => {
                const value = (index + 1) as RatingScore;
                const isActive = value <= score;

                return (
                  <button
                    onClick={() => setScore(value)}
                    type="button"
                    key={value}
                    aria-label={`Rate ${value} out of 5`}
                    aria-pressed={score === value}
                  >
                    <Star
                      className={cn(
                        "size-5 cursor-pointer",
                        isActive
                          ? "stroke-rating fill-rating"
                          : "stroke-muted-foreground/20 fill-muted-foreground/20",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>
          <span
            className={`rounded-full text-sm font-semibold border px-3 py-1 ${ratingVariants[score].className}`}
          >
            {ratingLabels[score]}
          </span>
        </div>
      )}

      <div className="mt-5">
        <FieldGroup>
          <Field>
            <Textarea
              placeholder={
                type === "product"
                  ? "Share your thoughts about this product..."
                  : "Share your thoughts about this article..."
              }
              className="h-[200px] !bg-background"
              onChange={(event) => setCommentValue(event.target.value)}
              value={commentValue}
              minLength={5}
              maxLength={2000}
              required
              disabled={isPending}
            />
          </Field>
          <Field orientation="horizontal" className="flex justify-end">
            <Button
              type="submit"
              className="cursor-pointer py-4.5 px-4"
              disabled={isPending || commentValue.trim().length < 5}
            >
              <div className="flex items-center">
                <Send className="mr-1" />
                {isPending
                  ? "Submitting..."
                  : type === "product"
                    ? "Submit Review"
                    : "Submit Comment"}
              </div>
            </Button>
          </Field>
        </FieldGroup>
      </div>
    </form>
  );
};

export default CommentsForm;
