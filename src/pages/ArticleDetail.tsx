import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { articles } from "../data/articles";
import { comments as seedComments } from "../data/comments";
import { CommentList } from "../components/CommentList";
import { CommentForm } from "../components/CommentForm";
import type { Comment } from "../types";
import "./ArticleDetail.css";

export function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const article = articles.find((a) => a.id === id);

  const initialComments = useMemo(
    () => seedComments.filter((c) => c.articleId === id),
    [id],
  );
  const [comments, setComments] = useState<Comment[]>(initialComments);

  function handleAddComment(author: string, body: string) {
    if (!id) return;
    const newComment: Comment = {
      id: `local-${Date.now()}`,
      articleId: id,
      author,
      body,
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [newComment, ...prev]);
  }

  if (!article) {
    return (
      <div className="article-detail">
        <p>That article doesn't exist.</p>
        <Link to="/">Back home</Link>
      </div>
    );
  }

  return (
    <div className="article-detail">
      <Link to="/articles" className="article-detail__back">
        ← Back to articles
      </Link>
      <h1>{article.title}</h1>
      {article.author && <p className="article-detail__author">— {article.author}</p>}
      {article.isDoctorCalloutRelevant && (
        <div className="article-detail__callout">
          If something here matches what you're feeling alongside shakiness, confusion, or a
          racing heart, check your blood sugar and contact your care team. This is general
          information, not medical advice.
        </div>
      )}
      <div className="article-detail__body">
        {article.body.split("\n\n").map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <section className="article-detail__community">
        <h2>From the community</h2>
        <CommentForm onSubmit={handleAddComment} />
        <CommentList comments={comments} />
      </section>
    </div>
  );
}
