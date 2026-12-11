"use client";

import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import ShopTitle from "@/components/common/shop-title";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import ProductCard from "../../products/components/product-card";
import "swiper/css";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { HomeProduct } from "../services/actions";

type HomeBestProductsProps = {
  products: HomeProduct[];
};

const HomeBestProducts = ({ products }: HomeBestProductsProps) => {
  if (!products.length) return null;

  return (
    <MaxWidthWrapper className="mt-15">
      <div className="flex items-center justify-between">
        <ShopTitle title="Best Sellers" />
        <Button
          variant="secondary"
          className="py-4 text-primary flex items-center hover:bg-primary/15"
          asChild
        >
          <Link href="/products">
            View All
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="bg-surface p-4 my-3 rounded-2xl">
        <Swiper
          className="discounted-slider !px-2"
          spaceBetween={24}
          slidesPerView={1}
          loop={products.length > 4}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="!h-auto flex">
              <ProductCard
                title={product.name}
                category={product.category.name}
                categorySlug={product.category.slug}
                slug={product.slug}
                image={product.thumbnail}
                price={product.price}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </MaxWidthWrapper>
  );
};

export default HomeBestProducts;
