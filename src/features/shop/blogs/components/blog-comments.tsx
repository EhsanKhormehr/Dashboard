import CommentsWrapper from "../../shared/components/comments/comments-wrapper";
import { TextAlignStart } from "lucide-react";
import { getCurrentUser } from "@/features/auth/utils/getCurrentUser";

type BlogCommentsProps = {
  blogId: string;
};

const BlogComments = async ({ blogId }: BlogCommentsProps) => {
  const currentUser = await getCurrentUser();

  return (
    <div className="bg-surface p-5 rounded-xl shadow-soft-card">
      <div className="flex items-center gap-2">
        <TextAlignStart className="text-primary" />
        <h3 className="font-extrabold text-lg">Comments</h3>
      </div>
      <CommentsWrapper
        type="blog"
        userId={currentUser?.id ?? null}
        targetId={blogId}
      />
    </div>
  );
};

export default BlogComments;
