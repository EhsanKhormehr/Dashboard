import { Button } from "@/components/ui/button";
import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type ProductCardProps = {
  title: string;
  category: string;
  image: string;
  price: number;
  slug: string;
  categorySlug: string;
  rating?: number;
  reviewCount?: number;
};

const ProductCard = ({
  title,
  category,
  image,
  price,
  slug,
  categorySlug,
  rating,
  reviewCount,
}: ProductCardProps) => {
  return (
    <div className="shadow-soft-card rounded-xl hover:-translate-y-1.5 transition-transform h-full flex flex-col bg-surface">
      <Link
        href={`/products/${slug}`}
        className="w-full flex justify-center pb-2"
      >
        <Image
          src={image || "/iphone-14.png"}
          width={500}
          height={500}
          alt={title}
          className="aspect-video object-cover py-3 rounded-xl"
        />
      </Link>
      <div className="px-4">
        <Link
          href={`/products?category=${encodeURIComponent(categorySlug)}`}
          className="block text-xs text-muted-foreground font-semibold"
        >
          {category}
        </Link>
        <Link href={`/products/${slug}`} className="font-bold my-3 block">
          {title}
        </Link>
        {rating !== undefined && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-rating stroke-rating" />
            <span className="font-semibold">{rating.toFixed(1)}</span>
            <span>({reviewCount ?? 0} reviews)</span>
          </div>
        )}
      </div>
      <div className="flex justify-between items-center mt-auto px-4 pb-4 pt-3">
        <span className="font-bold">${price.toLocaleString("en-US")}</span>
        <Button asChild className="cursor-pointer">
          <Link href={`/products/${slug}`} aria-label={`View ${title}`}>
            <ArrowUpRight className="size-[22px]" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
