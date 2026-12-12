"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Pagination from "@/components/common/pagination";
import { useUpdateUrlParams } from "@/hooks/use-update-url-params";
import type { Prisma } from "../../../../../generated/prisma/client";
import { Filter } from "lucide-react";
import BlogsFilter from "./blogs-filter";
import BlogsCard from "./blogs-card";
import type { BlogCategoryOption } from "../lib/category-utils";

type BlogArticle = Prisma.BlogGetPayload<{
  include: {
    user: {
      select: {
        userName: true;
      };
    };
  };
}>;

type BlogsWrapperProps = {
  articles: BlogArticle[];
  categories: BlogCategoryOption[];
  currentPage: number;
  perPage: number;
  totalCount: number;
};

const BlogsWrapper = ({
  articles,
  categories,
  currentPage,
  perPage,
  totalCount,
}: BlogsWrapperProps) => {
  const { getParam, updateParam } = useUpdateUrlParams();

  return (
    <div>
      <div className="grid grid-cols-2 lg:flex lg:items-center w-full lg:w-auto gap-5">
        <div>
          <Select
            value={getParam("sortBy") ?? "LATEST"}
            onValueChange={(value) => {
              updateParam({
                key: "sortBy",
                value,
                defaultValue: "LATEST",
              });
            }}
          >
            <SelectTrigger className="bg-surface py-6 px-4 w-full">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="LATEST">Latest</SelectItem>
                <SelectItem value="OLDEST">Oldest</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              className="bg-surface py-6 px-4 text-muted-foreground lg:hidden"
            >
              Filters <Filter />
            </Button>
          </SheetTrigger>
          <SheetContent className="overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="px-4">
              <BlogsFilter categories={categories} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="mt-6 grid grid-cols-1 min-[410px]:grid-cols-2 md:grid-cols-3 gap-5">
        {articles.map((article) => (
          <BlogsCard
            createdAt={article.createdAt}
            description={article.description}
            slug={article.slug}
            title={article.title}
            userName={article.user?.userName}
            key={article.id}
            thumbnail={article.thumbnail}
          />
        ))}
      </div>

      {articles.length === 0 && (
        <p className="py-10 text-center text-sm text-muted-foreground">
          No articles found.
        </p>
      )}

      {currentPage === 1 && perPage < 48 && totalCount > perPage && (
        <div className="flex justify-center mt-6">
          <Button
            variant="outline"
            className="h-11 px-20 font-bold"
            onClick={() =>
              updateParam({
                key: "perPage",
                value: String(Math.min(48, perPage + 12)),
                defaultValue: "12",
              })
            }
          >
            Load More
          </Button>
        </div>
      )}

      <Pagination
        baseHref="/blogs"
        currentPage={currentPage}
        pageSize={String(perPage)}
        totalItemsCount={totalCount}
      />
    </div>
  );
};

export default BlogsWrapper;
