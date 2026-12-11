import Image from "next/image";
import Link from "next/link";
import React from "react";

type HomeFeaturedBrandsCardProps = {
  name: string;
  image: string;
  href: string;
};

const HomeFeaturedBrandsCard = ({
  name,
  image,
  href,
}: HomeFeaturedBrandsCardProps) => {
  return (
    <div className="bg-surface p-4 rounded-2xl shadow-card">
      <Link href={href} className="w-full flex flex-col items-center gap-3">
        {image ? (
          <Image
            src={image}
            width={75}
            height={75}
            alt={`${name} logo`}
            className="h-[75px] w-[75px] object-contain dark:invert"
          />
        ) : (
          <span className="flex h-[75px] w-[75px] items-center justify-center rounded-full bg-muted text-xl font-bold">
            {name.slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="text-xs font-semibold">{name}</span>
      </Link>
    </div>
  );
};

export default HomeFeaturedBrandsCard;
