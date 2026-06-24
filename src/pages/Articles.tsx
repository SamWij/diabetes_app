import { useMemo, useState } from "react";
import { articles } from "../data/articles";
import { ArticleCard } from "../components/ArticleCard";
import { FilterBar } from "../components/FilterBar";
import "./Articles.css";

const STAGE_OPTIONS = [
  { value: "early-perimenopause", label: "Early perimenopause" },
  { value: "late-perimenopause", label: "Late perimenopause" },
  { value: "general", label: "General" },
];

export function Articles() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    articles.forEach((article) => article.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet).sort();
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return articles.filter((article) => {
      if (activeTag && !article.tags.includes(activeTag)) return false;
      if (activeStage && article.stage !== activeStage) return false;
      if (query) {
        const haystack = `${article.title} ${article.summary}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [search, activeTag, activeStage]);

  return (
    <div className="articles-page">
      <header className="articles-page__header">
        <p className="articles-page__eyebrow">Library</p>
        <h1>All articles</h1>
      </header>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        tags={allTags}
        activeTag={activeTag}
        onTagChange={setActiveTag}
        stages={STAGE_OPTIONS}
        activeStage={activeStage}
        onStageChange={setActiveStage}
      />

      {filtered.length === 0 ? (
        <p className="articles-page__empty">
          Nothing matches those filters yet. Try clearing a filter or searching a different term.
        </p>
      ) : (
        <div className="articles-page__grid">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
