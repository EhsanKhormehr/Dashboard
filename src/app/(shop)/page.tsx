import HomeArrivals from "@/features/shop/home/components/home-arrivals";
import HomeBanner from "@/features/shop/home/components/home-banner";
import HomeBenefits from "@/features/shop/home/components/home-benefits";
import HomeBestProducts from "@/features/shop/home/components/home-best-products";
import HomeCategory from "@/features/shop/home/components/home-category";
import HomeFeaturedBrands from "@/features/shop/home/components/home-featured-brands";
import HomePromoBanners from "@/features/shop/home/components/home-promo-banners";
import HomeTopRatedProducts from "@/features/shop/home/components/home-top-rated";
import { getHomeData } from "@/features/shop/home/services/actions";
import React from "react";

const HomePage = async () => {
  const homeData = await getHomeData();

  return (
    <div>
      <HomeBanner banners={homeData.banners.filter((banner) => banner.type === "HERO")} />
      <HomeCategory categories={homeData.categories} />
      <HomeTopRatedProducts products={homeData.topRatedProducts} />
      <HomeBestProducts products={homeData.bestSellingProducts} />
      <HomeBenefits />
      <HomePromoBanners banners={homeData.banners.filter((banner) => banner.type === "PROMO")} />
      <HomeFeaturedBrands brands={homeData.brands} />
      <HomeArrivals products={homeData.newArrivals} />
    </div>
  );
};

export default HomePage;
