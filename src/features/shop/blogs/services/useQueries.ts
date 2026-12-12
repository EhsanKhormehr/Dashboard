"use client";

import { useQuery } from "@tanstack/react-query";
import { getArticles } from "./actions";

type GetArticlesVaribles = {
  search?: string;
  sortBy?: string;
  category?: string | string[];
  page?: string;
  perPage?: string;
};

export const useGetArticles = (params: GetArticlesVaribles) => {
  return useQuery({
    queryFn: () => getArticles(params),
    queryKey: ["blog", params],
  });
};
