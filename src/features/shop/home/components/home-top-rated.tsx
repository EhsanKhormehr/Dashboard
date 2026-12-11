"use client";

import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import ShopTitle from "@/components/common/shop-title";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import ProductCard from "../../products/components/product-card";
import type { HomeRatedProduct } from "../services/actions";

type HomeTopRatedProductsProps = {
  products: HomeRatedProduct[];
};

const HomeTopRatedProducts = ({ products }: HomeTopRatedProductsProps) => {
  if (!products.length) return null;

  return (
    <MaxWidthWrapper className="mt-15">
      <ShopTitle title="Top Rated Products" />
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
                rating={product.averageRating}
                reviewCount={product.reviewCount}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </MaxWidthWrapper>
  );
};

export default HomeTopRatedProducts;
