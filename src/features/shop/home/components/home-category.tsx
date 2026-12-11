import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import React from "react";
import HomeCategoryCard from "./home-category-card";

type HomeCategoryProps = {
  categories: {
    id: string;
    name: string;
    slug: string;
    icon: string;
  }[];
};

const HomeCategory = ({ categories }: HomeCategoryProps) => {
  if (!categories.length) return null;

  return (
    <MaxWidthWrapper className="grid grid-cols-2 min-[380px]:grid-cols-3 min-[450px]:grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 lg:gap-12 my-12 gap-3">
      {categories.map((category) => (
        <HomeCategoryCard
          key={category.id}
          title={category.name}
          slug={category.slug}
          iconName={category.icon}
        />
      ))}
    </MaxWidthWrapper>
  );
};

export default HomeCategory;
