import PageHeader from "@/components/common/page-header";
import Pagination from "@/components/common/pagination";
import { Card, CardContent } from "@/components/ui/card";

import ProductStockSearch from "@/features/dashboard/product-stock/components/product-stock-search";
import ProductStockTable from "@/features/dashboard/product-stock/components/product-stock-table";

import { getFilteredProducts } from "@/features/dashboard/products/services/actions";
import { LOW_STOCK_THRESHOLD } from "@/features/dashboard/product-stock/lib/stock";
import { getStockSummary } from "@/features/dashboard/product-stock/services/action";

type ProductStockProps = {
  searchParams: Promise<{
    search?: string;
    status?: string;
    sortBy?: string;
    page?: string;
  }>;
};

export default async function ProductStock({
  searchParams,
}: ProductStockProps) {
  const params = await searchParams;

  const [filteredProducts, summary] = await Promise.all([
    getFilteredProducts({
      ...params,
      sortBy: params.sortBy || "STOCKASC",
    }),
    getStockSummary(),
  ]);

  const cards = [
    {
      label: "Total Products",
      value: summary.total,
    },
    {
      label: `Low Stock (1–${LOW_STOCK_THRESHOLD})`,
      value: summary.lowStock,
    },
    {
      label: "Out of Stock",
      value: summary.outOfStock,
    },
  ];

  return (
    <div>
      <PageHeader title="Product Stock" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {cards.map(({ label, value }) => (
          <Card key={label} className="shadow-card">
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {label}
              </p>

              <p className="text-2xl font-bold mt-2">
                {value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-card mt-6">
        <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
          <ProductStockSearch />

          <ProductStockTable
            products={filteredProducts.products}
          />

          {filteredProducts.totalPages > 1 && (
            <Pagination
              baseHref="/dashboard/product-stock"
              currentPage={filteredProducts.currentPage}
              pageSize={String(filteredProducts.perPage)}
              totalItemsCount={filteredProducts.totalCount}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}