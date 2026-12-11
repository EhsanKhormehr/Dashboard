import React from "react";
import HeaderTop from "./header-top";
import HeaderNav from "./header-nav";
import MobileNav from "./mobile-nav";

type ShopCategory = {
  id: string;
  name: string;
  slug: string;
};

type ShopHeaderProps = {
  categories: ShopCategory[];
};

const ShopHeader = ({ categories }: ShopHeaderProps) => {
  return (
    <div>
      <HeaderTop categories={categories} />
      <HeaderNav categories={categories} />
      <MobileNav categories={categories} />
    </div>
  );
};

export default ShopHeader;
