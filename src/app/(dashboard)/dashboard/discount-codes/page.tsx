import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DiscountCodeTable from "@/features/dashboard/products/components/discount-code-table";
import DiscountCodesFilter from "@/features/dashboard/products/components/discount-codes-filter";
import {
  getDiscountCodes,
  type GetDiscountCodesParams,
} from "@/features/dashboard/products/services/actions";
import { Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

type DiscountCodesProps = {
  searchParams: Promise<GetDiscountCodesParams>;
};

const DiscountCodes = async ({ searchParams }: DiscountCodesProps) => {
  const params = await searchParams;
  const data = await getDiscountCodes(params);
  const requestedPage = Math.max(1, Number.parseInt(params.page || "1", 10) || 1);

  if (requestedPage > data.page) {
    const query = new URLSearchParams();
    if (params.search) query.set("search", params.search);
    if (params.isActive) query.set("isActive", params.isActive);
    if (params.perPage) query.set("perPage", params.perPage);
    if (data.page > 1) query.set("page", String(data.page));
    const queryString = query.toString();
    redirect(queryString ? `/dashboard/discount-codes?${queryString}` : "/dashboard/discount-codes");
  }

  return (
    <div>
      <PageHeader title="Discount Codes" />
      <Card className="mt-6 shadow-card">
        <CardHeader className="flex items-center justify-between gap-2 space-y-0 sm:flex-row">
          <CardTitle className="text-2xl font-bold">Discount Codes</CardTitle>
          <Button asChild className="cursor-pointer font-semibold">
            <Link href="/dashboard/new-discount-code">
              New Discount Code
              <Plus className="size-5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <DiscountCodesFilter />
          <DiscountCodeTable discountCodes={data.discountCodes} />
          <Pagination
            baseHref="/dashboard/discount-codes"
            currentPage={data.page}
            pageSize={String(data.perPage)}
            totalItemsCount={data.totalCount}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default DiscountCodes;
