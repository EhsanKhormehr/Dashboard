import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import ProductBrandTable from "@/features/dashboard/products/components/product-brand-table";
import { getPaginatedBrands } from "@/features/dashboard/products/services/actions";

import { Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

type BrandsProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

const Brands = async ({ searchParams }: BrandsProps) => {
  const params = await searchParams;

  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);

  const data = await getPaginatedBrands(page);

  if (page > data.currentPage) {
    redirect(
      data.currentPage === 1
        ? "/dashboard/brands"
        : `/dashboard/brands?page=${data.currentPage}`,
    );
  }

  return (
    <div>
      <PageHeader title="Brands" />

      <Card className="shadow-card mt-6">
        <CardHeader className="flex items-center justify-between gap-2 space-y-0 py-0 sm:flex-row">
          <CardTitle className="font-bold text-2xl">Brands</CardTitle>

          <Button
            type="button"
            className="cursor-pointer py-4.5 font-semibold"
            asChild
          >
            <Link href="/dashboard/new-brand">
              New Brand
              <Plus className="size-5" />
            </Link>
          </Button>
        </CardHeader>

        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <ProductBrandTable brands={data.brands} />

          <Pagination
            baseHref="/dashboard/brands"
            currentPage={data.currentPage}
            pageSize={String(data.perPage)}
            totalItemsCount={data.totalCount}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default Brands;
