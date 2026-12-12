import Footer from "./footer";
import { getCategories } from "@/features/shop/products/services/actions";

const ShopFooter = async () => {
  const categoryData = await getCategories();
  const categories = categoryData.map(({ id, name, slug }) => ({
    id,
    name,
    slug,
  }));

  return <Footer categories={categories} />;
};

export default ShopFooter;
