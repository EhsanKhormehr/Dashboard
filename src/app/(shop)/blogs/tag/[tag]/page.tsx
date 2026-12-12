import MaxWidthWrapper from "@/components/common/max-width-wrapper";
import Pagination from "@/components/common/pagination";
import BlogsCard from "@/features/shop/blogs/components/blogs-card";
import { getArticlesByTag } from "@/features/shop/blogs/services/actions";

type BlogsTagProps = {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string; perPage?: string }>;
};

const BlogsTag = async ({ params, searchParams }: BlogsTagProps) => {
  const [{ tag }, paginationParams] = await Promise.all([params, searchParams]);
  const result = await getArticlesByTag(tag, paginationParams);

  return (
    <MaxWidthWrapper className="mt-15">
      <h3 className="capitalize text-center text-2xl font-extrabold">
        <span className="text-primary">{result.tagName}</span> Tag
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
          No articles found with this tag.
        </p>
      )}
      <Pagination
        baseHref={`/blogs/tag/${tag}`}
        currentPage={result.page}
        pageSize={String(result.perPage)}
        totalItemsCount={result.totalCount}
      />
    </MaxWidthWrapper>
  );
};

export default BlogsTag;
