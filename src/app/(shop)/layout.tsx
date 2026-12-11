import Footer from "@/components/layout/shop/footer";
import ShopTopBar from "@/components/layout/shop/shop-header";
import { getCategories } from "@/features/shop/products/services/actions";
import React from "react";

export const dynamic = "force-dynamic";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const categoryData = await getCategories();
  const categories = categoryData.map(({ id, name, slug }) => ({
    id,
    name,
    slug,
  }));

  return (
    <div>
      <ShopTopBar categories={categories} />
      {children}
      <Footer categories={categories} />
    </div>
  );
};

export default Layout;
