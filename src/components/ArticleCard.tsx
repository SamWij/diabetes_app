import { Link } from "react-router-dom";
import type { Article } from "../types";
import "./ArticleCard.css";

interface ArticleCardProps {
  article: Article;
}

const sourceLabel: Record<Article["sourceType"], string> = {
  editorial: "Guide",
  "community-story": "Community story",
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      to={`/articles/${article.id}`}
      className={`article-card article-card--${article.sourceType}`}
    >
      <div className="article-card__top">
        <span className={`article-card__badge article-card__badge--${article.sourceType}`}>
          <span className="article-card__dot" />
          {sourceLabel[article.sourceType]}
        </span>
        <span className="article-card__read-time">{article.readMinutes} min</span>
      </div>
      <h3 className="article-card__title">{article.title}</h3>
      <p className="article-card__summary">{article.summary}</p>
      <div className="article-card__footer">
        <div className="article-card__tags">
          {article.tags.slice(0, 2).map((tag) => (
            <span className="article-card__tag" key={tag}>
              {tag.replace(/-/g, " ")}
            </span>
          ))}
        </div>
        {article.author && <span className="article-card__author">{article.author}</span>}
      </div>
    </Link>
  );
}
