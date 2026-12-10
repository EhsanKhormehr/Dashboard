import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import BlogTagsTable from "@/features/dashboard/blog/components/blog-tags-table";
import { getPaginatedBlogTags } from "@/features/dashboard/blog/services/actions";

import { Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

type BlogTagsProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function BlogTags({ searchParams }: BlogTagsProps) {
  const params = await searchParams;

  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);

  const data = await getPaginatedBlogTags(page);

  if (page > data.currentPage) {
    redirect(
      data.currentPage === 1
        ? "/dashboard/blog-tags"
        : `/dashboard/blog-tags?page=${data.currentPage}`,
    );
  }

  return (
    <div>
      <PageHeader title="Blog Tags" />

      <Card className="shadow-card mt-6">
        <CardHeader className="flex items-center justify-between gap-2 space-y-0 py-0 sm:flex-row">
          <CardTitle className="font-bold text-2xl">Blog Tags</CardTitle>

          <Button
            type="button"
            className="cursor-pointer py-4.5 font-semibold"
            asChild
          >
            <Link href="/dashboard/new-blog-tag">
              New Blog Tag
              <Plus className="size-5" />
            </Link>
          </Button>
        </CardHeader>

        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <BlogTagsTable tags={data.tags} />

          <Pagination
            baseHref="/dashboard/blog-tags"
            currentPage={data.currentPage}
            pageSize={String(data.perPage)}
            totalItemsCount={data.totalCount}
          />
        </CardContent>
      </Card>
    </div>
  );
}
