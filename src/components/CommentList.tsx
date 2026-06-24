import type { Comment } from "../types";
import "./CommentList.css";

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

interface CommentListProps {
  comments: Comment[];
}

export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="comment-list__empty">No one's shared their experience here yet — be the first.</p>;
  }

  return (
    <ul className="comment-list">
      {comments.map((comment) => (
        <li className="comment-list__item" key={comment.id}>
          <div className="comment-list__meta">
            <span className="comment-list__author">{comment.author}</span>
            <span className="comment-list__date">{formatDate(comment.createdAt)}</span>
          </div>
          <p className="comment-list__body">{comment.body}</p>
        </li>
      ))}
    </ul>
  );
}
