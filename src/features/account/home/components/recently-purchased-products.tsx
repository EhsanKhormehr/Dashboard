import ShopTitle from "@/components/common/shop-title";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import RecentlyPurchasedCard from "./recently-purchased-card";
import type { getAccountDashboardData } from "../services/actions";

type RecentProducts = Awaited<ReturnType<typeof getAccountDashboardData>>["recentProducts"];

type RecentlyPurchasedProductsProps = {
  products: RecentProducts;
};

const RecentlyPurchasedProducts = ({ products }: RecentlyPurchasedProductsProps) => {
  return (
    <div className="bg-surface shadow-card rounded-2xl w-full mt-5 px-4 py-8">
      <div className="flex justify-between items-center">
        <ShopTitle title="Recently Purchased Products" className="text-md" />
        <Button asChild variant="secondary" size="icon" aria-label="View all orders">
          <Link href="/account/orders">
            <ArrowRight />
          </Link>
        </Button>
      </div>
      {products.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
          Products from your orders will appear here.
          <div className="mt-3">
            <Button asChild variant="outline" size="sm">
              <Link href="/products">Browse products</Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-5">
          {products.map((product) => (
            <RecentlyPurchasedCard product={product} key={product.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentlyPurchasedProducts;
