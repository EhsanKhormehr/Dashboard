import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatAccountCurrency,
  orderStatusLabels,
  orderStatusVariants,
} from "@/features/account/shared/lib/order-status";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import type { getAccountDashboardData } from "../services/actions";

type RecentProduct = Awaited<ReturnType<typeof getAccountDashboardData>>["recentProducts"][number];

type RecentlyPurchasedCardProps = {
  product: RecentProduct;
};

const RecentlyPurchasedCard = ({ product }: RecentlyPurchasedCardProps) => {
  const productHref = product.product?.slug
    ? `/products/${product.product.slug}`
    : `/account/orders/${product.orderId}`;

  return (
    <div className="shadow-soft-card rounded-xl flex flex-col justify-between bg-background dark:bg-background/40 min-w-0 overflow-hidden">
      <div className="relative flex justify-center items-center aspect-[4/3] border-b p-5">
        <Link href={productHref} className="relative block size-full">
          <Image
            src={product.productImage || "/iphone-14.png"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-contain"
            alt={product.productName}
          />
        </Link>
      </div>
      <div className="p-4">
        <Link href={productHref} className="font-bold line-clamp-2 min-h-10">
          {product.productName}
        </Link>
        <span className="block font-bold my-2">
          {formatAccountCurrency(product.unitPrice)}
          <span className="ml-2 text-xs font-normal text-muted-foreground">
            × {product.quantity}
          </span>
        </span>
        <div className="flex justify-between items-center gap-2">
          <Badge className={orderStatusVariants[product.orderStatus]}>
            {orderStatusLabels[product.orderStatus] ?? product.orderStatus}
          </Badge>
          <Button asChild variant="outline" size="sm">
            <Link href={productHref}>View Details</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecentlyPurchasedCard;
