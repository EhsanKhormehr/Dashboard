import { categoryIcons, CategoryIconName } from "@/lib/categoryIcons";
import { Laptop } from "lucide-react";
import Link from "next/link";
import React from "react";

type HomeCategoryCardProps = {
  title: string;
  slug: string;
  iconName: string;
};

const HomeCategoryCard = ({
  title,
  slug,
  iconName,
}: HomeCategoryCardProps) => {
  const Icon = categoryIcons[iconName as CategoryIconName] ?? Laptop;

  return (
    <Link
      href={`/products?category=${encodeURIComponent(slug)}`}
      className="bg-surface flex flex-col items-center justify-center rounded-2xl shadow-card p-6 hover:-translate-y-1 transition-transform"
    >
      <Icon className="size-[45px] text-primary" strokeWidth={1} />
      <span className="font-extrabold text-xs sm:text-sm mt-3">{title}</span>
    </Link>
  );
};

export default HomeCategoryCard;
