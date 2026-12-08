import { useState } from "react";
import PageHeader from "../components/PageHeader";
import NoticeBucket from "../components/NoticeBucket";
import DataState from "../components/DataState";
import EmptyState from "../components/EmptyState";
import FilterChip from "../components/FilterChip";
import Icon from "../components/Icon";
import useNotices from "../hooks/useNotices";

function Notices() {
  // Data from the API, plus loading and error information
  const { data: notices, loading, error, retry } = useNotices();

  // Filter controls
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  // Calculated from the data, so they do not need their own state
  const categories = ["All", ...new Set(notices.map((notice) => notice.category))];
  const term = search.trim().toLowerCase();

  const visibleNotices = notices
    .filter((notice) => {
      const matchesCategory = category === "All" || notice.category === category;
      const matchesSearch =
        notice.title.toLowerCase().includes(term) ||
        notice.description.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) =>
      sort === "newest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

  function countFor(name) {
    return name === "All"
      ? notices.length
      : notices.filter((notice) => notice.category === name).length;
  }

  function handleReset() {
    setSearch("");
    setCategory("All");
    setSort("newest");
  }

  return (
    <>
      <PageHeader
        title="Notices"
        subtitle="Sample announcements loaded from the API"
      />

      <section className="mx-auto -mt-10 max-w-6xl px-4 pb-20 sm:px-6">
        <DataState
          loading={loading}
          error={error}
          onRetry={retry}
          isEmpty={notices.length === 0}
          loadingCount={6}
          loadingLabel="Loading notices..."
          errorTitle="We couldn't load the notices"
          empty={{
            icon: "inbox",
            title: "No notices available",
            message: "There are no notices right now. Please check back later.",
          }}
        >
          <div className="rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-lg backdrop-blur sm:p-5 dark:border-white/10 dark:bg-ink-soft/90">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/50 dark:text-cream/50"
                />
                <input
                  type="text"
                  placeholder="Search notices by title or description..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search notices"
                  className="w-full rounded-xl border border-ink/20 bg-cream/50 py-3 pl-11 pr-10 text-ink placeholder:text-ink/50 transition hover:border-ink/40 focus:border-ink focus:outline-none focus:ring-4 focus:ring-sky/50 dark:border-white/20 dark:bg-ink-deep/40 dark:text-cream dark:placeholder:text-cream/50 dark:focus:border-mint dark:focus:ring-mint/20"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-sky/40 text-ink hover:bg-sky dark:bg-white/10 dark:text-cream"
                  >
                    <Icon name="x" className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort notices"
                className="rounded-xl border border-ink/20 bg-cream/50 px-4 py-3 text-ink transition hover:border-ink/40 focus:border-ink focus:outline-none focus:ring-4 focus:ring-sky/50 dark:border-white/20 dark:bg-ink-deep/40 dark:text-cream dark:focus:border-mint dark:focus:ring-mint/20"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((name) => (
                <FilterChip
                  key={name}
                  active={category === name}
                  count={countFor(name)}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </FilterChip>
              ))}
            </div>
          </div>

          <p className="mb-6 mt-6 text-sm text-ink/60 dark:text-cream/60">
            Showing {visibleNotices.length} of {notices.length} notices. Click a
            crumpled note in the bucket to read it. All notices are sample content for
            practice.
          </p>

          {visibleNotices.length === 0 ? (
            <EmptyState
              icon="search"
              title="No notices match your search"
              message="Try a different word or category."
              actionLabel="Reset Filters"
              onAction={handleReset}
            />
          ) : (
            <NoticeBucket notices={visibleNotices} />
          )}
        </DataState>
      </section>
    </>
  );
}

export default Notices;
