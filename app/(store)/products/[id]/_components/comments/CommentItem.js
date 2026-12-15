import { formatDate } from "@/app/_util/function";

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
export default CommentItem;
