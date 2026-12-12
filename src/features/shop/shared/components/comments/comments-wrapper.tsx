import { Star } from "lucide-react";
import CommentsBox from "./comments-box";
import CommentsForm from "./comments-form";
import { CommentsProvider } from "./comments-context";
import { getArticleComments } from "@/features/shop/blogs/services/actions";
import {
  getAverageReviewsScore,
  getProductReviews,
} from "@/features/shop/products/services/actions";
import Pagination from "@/components/common/pagination";

type CommentsWrapperProps = {
  type: "product" | "blog";
  userId: string | null;
  targetId: string;
  page?: number;
  perPage?: number;
  baseHref?: string;
};

const CommentsWrapper = async ({
  type,
  userId,
  targetId,
  page = 1,
  perPage = 5,
  baseHref,
}: CommentsWrapperProps) => {
  const [blogComments, productReviews, productAvgScore] = await Promise.all([
    type === "blog" ? getArticleComments(targetId) : Promise.resolve([]),
    type === "product"
      ? getProductReviews(targetId, {
          page: String(page),
          perPage: String(perPage),
        })
      : Promise.resolve(null),
    type === "product"
      ? getAverageReviewsScore(targetId)
      : Promise.resolve(null),
  ]);

  const productComments = productReviews?.comments ?? [];
  const totalComments =
    type === "blog" ? blogComments.length : productReviews?.totalCount ?? 0;

  return (
    <CommentsProvider type={type}>
      <div>
        <CommentsForm userId={userId} blogId={targetId} productId={targetId} />
        <div className="mt-10">
          <div className="border-b flex items-center justify-between">
            <div className="py-2">
              <span className="text-base font-bold text-surface-foreground">
                {type === "product" ? "Reviews" : "Comments"}
              </span>
              <span className="text-muted-foreground text-xs ml-1">
                ({totalComments})
              </span>
            </div>
            {type === "product" && productAvgScore?._avg.rate != null && (
              <div className="flex items-center gap-1 rounded-full border border-yellow-400/50 dark:border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-semibold text-rating">
                <Star className="size-3.5 fill-rating stroke-rating" />
                {productAvgScore._avg.rate.toFixed(1)} average
              </div>
            )}
          </div>
          <div>
            {type === "blog" &&
              blogComments.map((comment) => (
                <CommentsBox
                  key={comment.id}
                  userName={comment.user?.userName}
                  createdAt={comment.createdAt}
                  content={comment.content}
                />
              ))}

            {type === "product" &&
              productComments.map((comment) => (
                <CommentsBox
                  key={comment.id}
                  userName={comment.user?.userName}
                  createdAt={comment.createdAt}
                  content={comment.content}
                  rate={comment.rate}
                />
              ))}
          </div>

          {type === "product" && baseHref && productReviews && (
            <Pagination
              baseHref={baseHref}
              currentPage={productReviews.page}
              pageSize={String(productReviews.perPage)}
              totalItemsCount={productReviews.totalCount}
            />
          )}
        </div>
      </div>
    </CommentsProvider>
  );
};

export default CommentsWrapper;
