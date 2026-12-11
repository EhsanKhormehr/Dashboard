import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import ShopTitle from "@/components/common/shop-title";
import React from "react";
import HomeFeaturedBrandsCard from "./home-featured-brands-card";

type HomeFeaturedBrandsProps = {
  brands: {
    id: string;
    name: string;
    slug: string;
    logo: string;
  }[];
};

const HomeFeaturedBrands = ({ brands }: HomeFeaturedBrandsProps) => {
  if (!brands.length) return null;

  return (
    <MaxWidthWrapper className="mt-15">
      <ShopTitle title="Featured Brands" />
      <div className="my-3 grid grid-cols-2 min-[380px]:grid-cols-3 min-[450px]:grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 lg:gap-12 gap-3">
        {brands.map((brand) => (
          <HomeFeaturedBrandsCard
            key={brand.id}
            href={`/products?brand=${encodeURIComponent(brand.slug)}`}
            image={brand.logo}
            name={brand.name}
          />
        ))}
      </div>
    </MaxWidthWrapper>
  );
};

export default HomeFeaturedBrands;
