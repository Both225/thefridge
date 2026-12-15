import Collapse from "@/app/_components/ui/Collapse";
import { getComments } from "@/app/_services/product_review/reviewAction";
import { formatDate } from "@/app/_util/function";

function CollapseContainer() {
  return (
    <div>
      <Collapse title={"Delivery"}>
        <ul className="list-disc space-y-1 pl-5">
          <li>Free delivery on orders over $50.</li>
          <li>Standard delivery within 1-2 business days.</li>
          <li>
            Same-day delivery available for orders placed before 12:00 PM.
          </li>
          <li>
            Deliveries are made Monday through Saturday, 8:00 AM - 8:00 PM.
          </li>
        </ul>
      </Collapse>
      <Collapse title={"How to store"}>
        <p>
          Keep refrigerated at 2-4°C for optimal freshness. Store in an airtight
          container away from direct sunlight and strong odors. Consume within
          the recommended period for the best taste and texture. Wash thoroughly
          before use.
        </p>
      </Collapse>
      <Collapse title={"Comment on product"}>
        <CommentContainer />
      </Collapse>
    </div>
  );
}

export default CollapseContainer;

async function CommentContainer() {
  const { comments } = await getComments();

  console.log(comments);

  return (
    <div className="bg-surface sm:px-8 sm:py-6 rounded-lg shadow-raised">
      <CommentList comments={comments} />
    </div>
  );
}

function CommentList({ comments }) {
  return (
    <ul className="space-y-4">
      {comments.map((comment) => (
        <CommentItem key={comment.id} review={comment} />
      ))}
    </ul>
  );
}

function CommentItem({ review }) {
  const {
    created_at: createdAt,
    comment,
    user_id: { name },
  } = review;

  return (
    <li className="space-y-4">
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-[1.3rem] text-weak">{formatDate(createdAt)}</p>
      </div>
      <p className="text-[1.4rem]">{comment}</p>
    </li>
  );
}
