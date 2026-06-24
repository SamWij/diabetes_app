import "./FilterBar.css";

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  tags: string[];
  activeTag: string | null;
  onTagChange: (tag: string | null) => void;
  stages: { value: string; label: string }[];
  activeStage: string | null;
  onStageChange: (stage: string | null) => void;
}

export function FilterBar({
  search,
  onSearchChange,
  tags,
  activeTag,
  onTagChange,
  stages,
  activeStage,
  onStageChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        className="filter-bar__search"
        placeholder="Search articles…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div className="filter-bar__row">
        <span className="filter-bar__label">Topic</span>
        <button
          className={`filter-bar__chip ${activeTag === null ? "filter-bar__chip--active" : ""}`}
          onClick={() => onTagChange(null)}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            className={`filter-bar__chip ${activeTag === tag ? "filter-bar__chip--active" : ""}`}
            onClick={() => onTagChange(tag)}
          >
            {tag.replace(/-/g, " ")}
          </button>
        ))}
      </div>

      <div className="filter-bar__row">
        <span className="filter-bar__label">Stage</span>
        <button
          className={`filter-bar__chip ${activeStage === null ? "filter-bar__chip--active" : ""}`}
          onClick={() => onStageChange(null)}
        >
          All
        </button>
        {stages.map((stage) => (
          <button
            key={stage.value}
            className={`filter-bar__chip ${activeStage === stage.value ? "filter-bar__chip--active" : ""}`}
            onClick={() => onStageChange(stage.value)}
          >
            {stage.label}
          </button>
        ))}
      </div>
    </div>
  );
}
