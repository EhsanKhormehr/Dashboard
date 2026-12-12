import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import Pagination from "@/components/common/pagination";
import BlogsCard from "@/features/shop/blogs/components/blogs-card";
import { getArticlesByCategory } from "@/features/shop/blogs/services/actions";
import { formatBlogCategoryLabel } from "@/features/shop/blogs/lib/category-utils";

type BlogsCategoryProps = {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string; perPage?: string }>;
};

const BlogsCategory = async ({ params, searchParams }: BlogsCategoryProps) => {
  const [{ category }, paginationParams] = await Promise.all([params, searchParams]);
  const result = await getArticlesByCategory(category, paginationParams);

  return (
    <MaxWidthWrapper className="mt-15">
      <h3 className="capitalize text-center text-2xl font-extrabold">
        <span className="text-primary">
          {formatBlogCategoryLabel(result.categoryName ?? category)}
        </span>{" "}
        Category
      </h3>
      <div className="mt-10 grid grid-cols-1 min-[410px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {result.articles.map((article) => (
          <BlogsCard
            title={article.title}
            createdAt={article.createdAt}
            description={article.description}
            slug={article.slug}
            key={article.id}
            userName={article.user?.userName}
            thumbnail={article.thumbnail}
          />
        ))}
      </div>
      {result.articles.length === 0 && (
        <p className="py-10 text-center text-sm text-muted-foreground">
          No articles found in this category.
        </p>
      )}
      <Pagination
        baseHref={`/blogs/category/${category}`}
        currentPage={result.page}
        pageSize={String(result.perPage)}
        totalItemsCount={result.totalCount}
      />
    </MaxWidthWrapper>
  );
};

export default BlogsCategory;
