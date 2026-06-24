import { useState, type FormEvent } from "react";
import "./CommentForm.css";

interface CommentFormProps {
  onSubmit: (author: string, body: string) => void;
}

export function CommentForm({ onSubmit }: CommentFormProps) {
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    onSubmit(author.trim() || "Anonymous", body.trim());
    setBody("");
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="comment-form__name"
        placeholder="Your name (optional)"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        maxLength={40}
      />
      <textarea
        className="comment-form__body"
        placeholder="Share what's worked for you, or ask a question…"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
        maxLength={600}
      />
      <div className="comment-form__footer">
        <span className="comment-form__hint">
          This is a sample app — comments aren't saved after you reload.
        </span>
        <button type="submit" className="comment-form__submit">
          Post
        </button>
      </div>
    </form>
  );
}
