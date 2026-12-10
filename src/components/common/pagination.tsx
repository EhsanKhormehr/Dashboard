"use client";

import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type PaginationProps = {
  totalItemsCount: number;
  pageSize: string;
  baseHref: string;
  currentPage: number;
};

export default function Pagination({
  totalItemsCount,
  pageSize,
  baseHref,
  currentPage,
}: PaginationProps) {
  const size = Math.max(1, Number(pageSize) || 1);

  const totalPages = Math.ceil(totalItemsCount / size);

  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1,
  );

  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  const pageUrlHandler = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", page.toString());
    }

    const query = params.toString();

    return query ? `${baseHref}?${query}` : baseHref;
  };

  return (
    <div className="flex items-center justify-center mt-6">
      <div className="flex items-center">

        {isFirstPage ? (
          <Button
            type="button"
            variant="outline"
            className="mr-4"
            aria-label="Previous page"
            disabled
          >
            <ChevronLeft />
          </Button>
        ) : (
          <Button variant="outline" className="mr-4" asChild>
            <Link
              href={pageUrlHandler(currentPage - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft />
            </Link>
          </Button>
        )}

        <div className="flex">
          {pages.map((page) =>
            currentPage === page ? (
              <Button
                key={page}
                type="button"
                variant="default"
                className="mx-0.5 disabled:opacity-100"
                aria-current="page"
                disabled
              >
                {page}
              </Button>
            ) : (
              <Button
                key={page}
                variant="outline"
                className="mx-0.5"
                asChild
              >
                <Link href={pageUrlHandler(page)}>
                  {page}
                </Link>
              </Button>
            ),
          )}
        </div>

        {isLastPage ? (
          <Button
            type="button"
            variant="outline"
            className="ml-4"
            aria-label="Next page"
            disabled
          >
            <ChevronRight />
          </Button>
        ) : (
          <Button variant="outline" className="ml-4" asChild>
            <Link
              href={pageUrlHandler(currentPage + 1)}
              aria-label="Next page"
            >
              <ChevronRight />
            </Link>
          </Button>
        )}

      </div>
    </div>
  );
}