import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import CategoriesTable from "@/features/dashboard/categories/components/categories-table";
import { getPaginatedCategories } from "@/features/dashboard/categories/services/actions";

import { Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

type CategoriesProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function Categories({ searchParams }: CategoriesProps) {
  const params = await searchParams;

  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);

  const data = await getPaginatedCategories(page);

  if (page > data.currentPage) {
    redirect(
      data.currentPage === 1
        ? "/dashboard/categories"
        : `/dashboard/categories?page=${data.currentPage}`,
    );
  }

  return (
    <div>
      <PageHeader title="Categories" />

      <Card className="shadow-card mt-6">
        <CardHeader className="flex items-center justify-between gap-2 space-y-0 py-0 sm:flex-row">
          <CardTitle className="font-bold text-2xl">Categories</CardTitle>

          <Button
            type="button"
            className="cursor-pointer py-4.5 font-semibold"
            asChild
          >
            <Link href="/dashboard/new-category">
              New Category
              <Plus className="size-5" />
            </Link>
          </Button>
        </CardHeader>

        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <CategoriesTable categories={data.categories} />

          <Pagination
            baseHref="/dashboard/categories"
            currentPage={data.currentPage}
            pageSize={String(data.perPage)}
            totalItemsCount={data.totalCount}
          />
        </CardContent>
      </Card>
    </div>
  );
}
