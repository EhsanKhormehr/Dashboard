import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import ProductExpertReview from "@/features/shop/products/components/product-expert-review";
import ProductInfoWrapper from "@/features/shop/products/components/product-info-wrapper";
import ProductPurchasePanel from "@/features/shop/products/components/product-purchase-panel";
import ProductRelated from "@/features/shop/products/components/product-related";
import ProductReviews from "@/features/shop/products/components/product-reviews";
import ProductSectionsNav from "@/features/shop/products/components/product-sections-nav";
import ProductSpecifications from "@/features/shop/products/components/product-specifications";
import {
  getProductBySlug,
  getProductReviewCount,
  getRelatedProducts,
} from "@/features/shop/products/services/actions";

type ProductProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; perPage?: string }>;
};

const Product = async ({ params, searchParams }: ProductProps) => {
  const [{ slug }, urlParams] = await Promise.all([params, searchParams]);
  const product = await getProductBySlug(slug);

  if (!product) {
    return <p>Product not found</p>;
  }

  const page = Math.max(1, Number.parseInt(urlParams.page ?? "1", 10) || 1);
  const perPage = Math.min(
    20,
    Math.max(1, Number.parseInt(urlParams.perPage ?? "5", 10) || 5),
  );

  const [commentCount, relatedProducts] = await Promise.all([
    getProductReviewCount(product.id),
    getRelatedProducts(product.categoryId),
  ]);

  return (
    <MaxWidthWrapper>
      <div className="grid grid-cols-12 mt-10 gap-5 relative">
        <ProductInfoWrapper commentCount={commentCount} />
        <ProductPurchasePanel
          productId={product.id}
          price={product.price}
          stock={product.stock}
        />
        <ProductSectionsNav />
        <ProductSpecifications attributes={product.attributes} />
        <ProductExpertReview content={product.content} />
        <ProductRelated products={relatedProducts} />
        <ProductReviews
          productId={product.id}
          page={page}
          perPage={perPage}
          baseHref={`/products/${slug}`}
        />
      </div>
    </MaxWidthWrapper>
  );
};

export default Product;
