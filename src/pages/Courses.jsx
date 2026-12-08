import { useMemo, useState } from "react";
import useCourses from "../hooks/useCourses";
import CourseCard from "../components/CourseCard";
import EnrollmentModal from "../components/EnrollmentModal";

function Courses() {
  const { data, loading, isLoading, error, retry, refetch } = useCourses();
  const busy = Boolean(loading || isLoading);
  const handleRetry = retry || refetch || (() => window.location.reload());

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = Array.isArray(data) ? data : [];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(courses.map((c) => c.category).filter(Boolean)));
    return ["All", ...unique];
  }, [courses]);

  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "All" || course.level === selectedLevel;
      const matchesQuery =
        !q ||
        course.title?.toLowerCase().includes(q) ||
        course.description?.toLowerCase().includes(q) ||
        course.category?.toLowerCase().includes(q);
      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [courses, search, selectedCategory, selectedLevel]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedLevel("All");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-ink/[0.06] px-3.5 py-1 text-xs font-medium text-ink dark:bg-white/10 dark:text-mint">
          YSSE Learning Tracks
        </span>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl dark:text-white">
          Courses &amp; Skill Programs
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink/75 dark:text-cream/75">
          Explore structured skill-building tracks across technology, design,
          leadership, entrepreneurship, and career readiness.
        </p>
        <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-200">
          Note: Course listings below are sample demonstration data built for the
          YSSE portal assignment and do not represent official live cohorts.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="mt-8 space-y-4 rounded-2xl border border-ink/10 bg-white/70 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses by title, topic, or keyword..."
            aria-label="Search courses"
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none dark:border-white/15 dark:bg-ink-deep dark:text-white dark:placeholder:text-cream/45 dark:focus:border-mint"
          />
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            aria-label="Filter by difficulty level"
            className="rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none sm:w-48 dark:border-white/15 dark:bg-ink-deep dark:text-white dark:focus:border-mint"
          >
            {levels.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl === "All" ? "All Levels" : lvl}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={
                  "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors " +
                  (active
                    ? "bg-ink text-mint dark:bg-mint dark:text-ink-deep"
                    : "bg-ink/[0.06] text-ink/75 hover:bg-ink/10 dark:bg-white/10 dark:text-cream/75 dark:hover:bg-white/15")
                }
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* States */}
      {busy ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-72 animate-pulse rounded-2xl border border-ink/10 bg-ink/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.03]"
            />
          ))}
        </div>
      ) : error ? (
        <div className="mt-8 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center">
          <h2 className="font-display text-xl text-ink dark:text-white">
            Unable to load courses
          </h2>
          <p className="mt-2 text-sm text-ink/75 dark:text-cream/75">
            {error.message || "Make sure JSON Server is running on port 3000 (npm run api)."}
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-4 rounded-xl bg-ink px-4 py-2 text-sm font-medium text-mint dark:bg-mint dark:text-ink-deep"
          >
            Try Again
          </button>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-ink/10 bg-white/60 p-10 text-center dark:border-white/10 dark:bg-white/[0.03]">
          <h2 className="font-display text-xl text-ink dark:text-white">
            No matching courses found
          </h2>
          <p className="mt-2 text-sm text-ink/70 dark:text-cream/70">
            Try adjusting your search keywords, category, or difficulty level.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl border border-ink/15 px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <p className="mt-6 text-xs text-ink/60 dark:text-cream/60">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onEnroll={(c) => setSelectedCourse(c)}
              />
            ))}
          </div>
        </>
      )}

      {selectedCourse && (
        <EnrollmentModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </section>
  );
}

export default Courses;
