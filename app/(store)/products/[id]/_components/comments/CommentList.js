import CommentItem from "./CommentItem";

function CommentList({ comments }) {
  return (
    <ul className="space-y-4">
      {comments.map((comment) => (
        <CommentItem key={comment.id} review={comment} />
      ))}
    </ul>
  );
}
export default CommentList;
