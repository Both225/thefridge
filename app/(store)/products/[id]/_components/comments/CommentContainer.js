import { getComments } from "@/app/_services/product_review/reviewAction";

import CommentList from "./CommentList";

async function CommentContainer({ params }) {
  const { id } = await params;

  const { comments } = await getComments(id);

  return (
    <div className="bg-surface sm:px-8 sm:py-6 rounded-lg shadow-raised">
      {comments.length > 0 ? (
        <CommentList comments={comments} />
      ) : (
        <p className="text-[1.8rem] text-center">
          Product doesn&apos;t have any comments yet
        </p>
      )}
    </div>
  );
}
export default CommentContainer;
