import React from "react";
import { connection } from "next/server";
import HeaderTop from "./header-top";
import HeaderNav from "./header-nav";
import MobileNav from "./mobile-nav";
import { getShopMenus } from "@/features/shop/shared/services/actions";
import { getCategories } from "@/features/shop/products/services/actions";

const ShopHeader = async () => {
  await connection();

  const [categories, menus] = await Promise.all([
    getCategories(),
    getShopMenus(),
  ]);

  return (
    <div>
      <HeaderTop categories={categories} />
      <HeaderNav categories={categories} menus={menus} />
      <MobileNav categories={categories} menus={menus} />
    </div>
  );
};

export default ShopHeader;
