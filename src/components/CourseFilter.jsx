import SearchBar from "./SearchBar";

function CourseFilter({
  search,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  levels,
  selectedLevel,
  onLevelChange,
  onResetFilters,
  hasActiveFilters,
  totalCount,
  filteredCount,
  loading,
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-ink/12 bg-white p-4 shadow-sm sm:p-5 dark:border-mint/15 dark:bg-[#09232c]">
      {/* Search + Difficulty Level + Reset */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={onSearchChange}
          placeholder="Search courses by title, description, or topic..."
        />

        <div className="flex items-center gap-2.5">
          <label htmlFor="course-level-select" className="sr-only">
            Filter by difficulty level
          </label>
          <select
            id="course-level-select"
            value={selectedLevel}
            onChange={(e) => onLevelChange(e.target.value)}
            className="w-full rounded-xl border border-ink/15 bg-cream/40 px-3.5 py-2.5 text-sm font-medium text-ink transition-colors focus:border-ink focus:bg-white focus:outline-none sm:w-48 dark:border-white/15 dark:bg-ink-deep dark:text-white dark:focus:border-mint"
          >
            {levels.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl === "All" ? "All Difficulty Levels" : lvl}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="shrink-0 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-500/20 dark:border-rose-400/30 dark:text-rose-200"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Category Pills + Result Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors " +
                  (active
                    ? "bg-ink text-mint dark:bg-mint dark:text-ink-deep"
                    : "bg-ink/[0.06] text-ink/80 hover:bg-ink/12 dark:bg-ink-deep dark:text-cream/85 dark:hover:bg-ink-soft")
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        {!loading && (
          <span className="text-xs font-medium text-ink/65 dark:text-cream/70">
            Showing <strong className="text-ink dark:text-white">{filteredCount}</strong> of{" "}
            <strong className="text-ink dark:text-white">{totalCount}</strong> courses
          </span>
        )}
      </div>
    </div>
  );
}

export default CourseFilter;
