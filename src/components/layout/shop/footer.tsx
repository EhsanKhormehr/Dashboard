import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import ShopTitle from "@/components/common/shop-title";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type FooterProps = {
  categories: {
    id: string;
    name: string;
    slug: string;
  }[];
};

const Footer = ({ categories }: FooterProps) => {
  return (
    <div className="bg-surface mt-15">
      <MaxWidthWrapper className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-14">
        <div id="about" className="flex flex-col justify-between">
          <Link href="/">
            <Image src="/LogoLight.png" width={127} height={30} alt="DashStack" />
          </Link>
          <p className="text-xs text-muted-foreground mt-2">
            Best tech products for your setup.
          </p>
          <div id="contact">
            <span className="text-[13px] font-extrabold">Address : </span>
            <span className="text-[13px] text-muted-foreground font-semibold">
              Iran, Esfahan
            </span>
          </div>
          <div className="leading-4">
            <span className="text-[13px] font-extrabold">Phone Number : </span>
            <span className="text-[13px] text-muted-foreground font-semibold">
              09023555444
            </span>
          </div>
          <div className="flex gap-4 mt-3">
            <Link href="/" aria-label="Telegram">
              <Image
                src="/telegram.svg"
                width={30}
                height={30}
                alt="Telegram"
                className="dark:invert"
              />
            </Link>
            <Link href="/" aria-label="Instagram">
              <Image
                src="/instagram.svg"
                width={30}
                height={30}
                alt="Instagram"
                className="dark:invert"
              />
            </Link>
          </div>
        </div>
        <div>
          <ShopTitle title="Quick Links" className="text-sm sm:text-lg" />
          <ul className="text-xs leading-8 mt-2 font-semibold sm:text-sm">
            <li>
              <Link href="/#about">About Us</Link>
            </li>
            <li>
              <Link href="/#contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/products">All Products</Link>
            </li>
            <li>
              <Link href="/blogs">Blog</Link>
            </li>
          </ul>
        </div>
        <div>
          <ShopTitle title="Product Categories" className="text-sm sm:text-lg" />
          <ul className="text-xs leading-8 mt-2 font-semibold sm:text-sm">
            {categories.slice(0, 4).map((category) => (
              <li key={category.id}>
                <Link href={`/products?category=${encodeURIComponent(category.slug)}`}>
                  {category.name}
                </Link>
              </li>
            ))}
            {!categories.length && (
              <li className="text-muted-foreground">No categories available.</li>
            )}
          </ul>
        </div>
        <div>
          <ShopTitle title="Customer Services" className="text-sm sm:text-lg" />
          <ul className="text-xs leading-8 mt-2 font-semibold sm:text-sm">
            <li>
              <Link href="/account/tickets">Customer Support</Link>
            </li>
            <li>
              <Link href="/account/orders">Order Tracking</Link>
            </li>
            <li>
              <Link href="/products">Shop Products</Link>
            </li>
            <li>
              <Link href="/account">My Account</Link>
            </li>
          </ul>
        </div>
      </MaxWidthWrapper>
      <div className="border-t">
        <MaxWidthWrapper className="py-5">
          <p className="text-center font-semibold text-muted-foreground text-sm">
            © 2026 DashStack. All rights reserved.
          </p>
        </MaxWidthWrapper>
      </div>
    </div>
  );
};

export default Footer;
