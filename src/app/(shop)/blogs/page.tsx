import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import ShopTitle from "@/components/common/shop-title";
import BlogsFilter from "@/features/shop/blogs/components/blogs-filter";
import BlogsLatestWrapper from "@/features/shop/blogs/components/blogs-latest-wrapper";
import BlogsWrapper from "@/features/shop/blogs/components/blogs-wrapper";
import BlogsCategoryCard from "@/features/shop/blogs/components/blogs-category-card";
import {
  getArticles,
  getBlogCategories,
} from "@/features/shop/blogs/services/actions";
import { formatBlogCategoryLabel } from "@/features/shop/blogs/lib/category-utils";

type BlogsProps = {
  searchParams: Promise<{
    search?: string;
    sortBy?: string;
    category?: string | string[];
    page?: string;
    perPage?: string;
  }>;
};

const Blogs = async ({ searchParams }: BlogsProps) => {
  const params = await searchParams;
  const [articlesResult, categories] = await Promise.all([
    getArticles(params),
    getBlogCategories(),
  ]);

  return (
    <div>
      <MaxWidthWrapper className="py-15">
        <div>
          <ShopTitle title="Latest Articles" />
          <span className="text-xs text-muted-foreground">
            News, reviews, guides, and insights about tech
          </span>
        </div>
        <div className="grid grid-cols-2 gap-8 mt-6">
          <BlogsLatestWrapper />
        </div>
        <div className="mt-10">
          <div>
            <ShopTitle title="Popular Categories" />
            <span className="text-xs text-muted-foreground">
              Find the topics everyone is talking about.
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6">
            {categories.map((category) => (
              <BlogsCategoryCard
                label={formatBlogCategoryLabel(category.name)}
                slug={category.slug}
                key={category.slug}
              />
            ))}
          </div>
        </div>
        <div className="mt-10 grid grid-cols-12 gap-5">
          <div className="col-span-3 hidden lg:inline">
            <BlogsFilter categories={categories} />
          </div>
          <div className="col-span-12 lg:col-span-9">
            <BlogsWrapper
              articles={articlesResult.articles}
              categories={categories}
              currentPage={articlesResult.page}
              perPage={articlesResult.perPage}
              totalCount={articlesResult.totalCount}
            />
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
};

export default Blogs;
