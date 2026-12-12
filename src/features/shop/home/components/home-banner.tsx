"use client";

import Image from "next/image";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { HomeBannerItem } from "@/types/banner";

import "swiper/css";
import "swiper/css/pagination";

type HomeBannerProps = {
  banners: HomeBannerItem[];
};

const HomeBanner = ({ banners }: HomeBannerProps) => {
  if (banners.length === 0) return null;

  const hasMultipleBanners = banners.length > 1;

  return (
    <div>
      <Swiper
        slidesPerView={1}
        modules={[Pagination, Autoplay]}
        pagination={hasMultipleBanners ? { clickable: true } : false}
        autoplay={
          hasMultipleBanners
            ? {
                delay: 4000,
                disableOnInteraction: false,
              }
            : false
        }
        loop={hasMultipleBanners}
        className="home-banner-swiper"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <Link href={banner.linkUrl} aria-label={banner.title}>
              <Image
                src={banner.imageUrl}
                width={1900}
                height={600}
                alt={banner.title}
                priority={index === 0}
                className="h-auto w-full object-contain"
              />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeBanner;
