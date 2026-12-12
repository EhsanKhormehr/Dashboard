import Image from "next/image";
import Link from "next/link";

import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import type { HomeBannerItem } from "@/types/banner";

type HomePromoBannersProps = {
  banners: HomeBannerItem[];
};

const HomePromoBanners = ({ banners }: HomePromoBannersProps) => {
  if (banners.length === 0) return null;

  return (
    <MaxWidthWrapper className="mt-15">
      <div
        className={`grid grid-cols-1 gap-8 ${
          banners.length > 1 ? "lg:grid-cols-2" : ""
        }`}
      >
        {banners.map((banner) => (
          <Link
            key={banner.id}
            href={banner.linkUrl}
            className="rounded-2xl"
            aria-label={banner.title}
          >
            <Image
              className="aspect-[5/2] h-auto w-full rounded-2xl object-cover"
              src={banner.imageUrl}
              width={750}
              height={300}
              alt={banner.title}
            />
          </Link>
        ))}
      </div>
    </MaxWidthWrapper>
  );
};

export default HomePromoBanners;
