import { useMemo, useState } from "react";
import useCourses from "../hooks/useCourses";
import CourseFilter from "../components/CourseFilter";
import CourseGrid from "../components/CourseGrid";
import StackSlider from "../components/StackSlider";
import SplitText from "../components/SplitText";
import UnfurlEnrollmentModal from "../components/UnfurlEnrollmentModal";

const palettePool = [
  {
    colorFrom: "#1e40af",
    colorVia: "#172554",
    colorTo: "#090f26",
    accent: "#93c5fd",
    glow: "rgba(96, 165, 250, 0.28)",
  },
  {
    colorFrom: "#0f766e",
    colorVia: "#0b4642",
    colorTo: "#041f1e",
    accent: "#61dca3",
    glow: "rgba(97, 220, 163, 0.28)",
  },
  {
    colorFrom: "#5b21b6",
    colorVia: "#3b0764",
    colorTo: "#150426",
    accent: "#d8b4fe",
    glow: "rgba(192, 132, 252, 0.28)",
  },
  {
    colorFrom: "#9a3412",
    colorVia: "#5c1d0c",
    colorTo: "#220903",
    accent: "#fcd34d",
    glow: "rgba(251, 191, 36, 0.25)",
  },
  {
    colorFrom: "#0369a1",
    colorVia: "#0c4a6e",
    colorTo: "#041b2b",
    accent: "#7dd3fc",
    glow: "rgba(56, 189, 248, 0.28)",
  },
  {
    colorFrom: "#115e59",
    colorVia: "#134e4a",
    colorTo: "#042f2e",
    accent: "#5eead4",
    glow: "rgba(45, 212, 191, 0.28)",
  },
  {
    colorFrom: "#3730a3",
    colorVia: "#1e1b4b",
    colorTo: "#0b0a24",
    accent: "#a5b4fc",
    glow: "rgba(129, 140, 248, 0.28)",
  },
  {
    colorFrom: "#065f46",
    colorVia: "#064e3b",
    colorTo: "#022c22",
    accent: "#6ee7b7",
    glow: "rgba(52, 211, 153, 0.28)",
  },
];

const editorialRules = [
  { pattern: /full[\s-]?stack|system design|api/i, word: "Systems" },
  { pattern: /react|frontend architecture|component/i, word: "Interfaces" },
  { pattern: /web development|fundamentals|html/i, word: "Foundations" },
  { pattern: /ui\/ux|design|prototyp/i, word: "Aesthetics" },
  { pattern: /leadership|facilitation|team/i, word: "Leadership" },
  { pattern: /career|readiness|professional/i, word: "Trajectory" },
  { pattern: /entrepreneur|startup|venture/i, word: "Ventures" },
  { pattern: /data|analytics|intelligence/i, word: "Analytics" },
];

const fallbackWords = [
  "Systems",
  "Foundations",
  "Interfaces",
  "Aesthetics",
  "Leadership",
  "Trajectory",
  "Ventures",
  "Analytics",
];

function getEditorialWord(title, category, idx) {
  const haystack = `${title} ${category}`;
  const match = editorialRules.find((rule) => rule.pattern.test(haystack));
  if (match) return match.word;
  return fallbackWords[idx % fallbackWords.length];
}

function Courses() {
  const { courses, loading, error, retry } = useCourses();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [showShowcase, setShowShowcase] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(courses.map((c) => c.category).filter(Boolean))
    );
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

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedLevel !== "All";

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedLevel("All");
  };

  const activeSlides = filteredCourses.map((course, idx) => {
    const theme = palettePool[idx % palettePool.length];
    const cleanTitle = (course.title || "").replace(/^Sample:\s*/i, "");
    const firstWord = getEditorialWord(cleanTitle, course.category || "", idx);
    return {
      id: course.id || `slide-${idx}`,
      word: firstWord,
      badge: (course.category || "COURSE TRACK").toUpperCase(),
      subtitle: cleanTitle,
      description: course.description,
      meta: [course.duration, course.level, course.enrollmentStatus]
        .filter(Boolean)
        .join(" · "),
      detailsPath: `/courses/${course.id}`,
      image: course.image,
      ...theme,
      course,
    };
  });

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-ink/[0.08] px-3.5 py-1 text-xs font-semibold text-ink dark:bg-[#09232c] dark:text-mint dark:ring-1 dark:ring-mint/20">
            YSSE Learning Tracks · {courses.length} Sample Courses
          </span>
          <div className="mt-3">
            <SplitText
              tag="h1"
              text="Courses & Skill Programs"
              className="font-display text-3xl font-bold text-ink sm:text-4xl dark:text-white"
              effect="rise"
              splitType="chars"
              delay={35}
              duration={1.0}
              staggerFrom="start"
              trigger="load"
              hoverEffect="lift"
              accentColor="#34d399"
              mask
              textAlign="left"
            />
          </div>
          <p className="mt-3 text-base leading-relaxed text-ink/80 dark:text-cream/85">
            Explore structured skill-building tracks across technology, design,
            leadership, entrepreneurship, and career readiness.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowShowcase((v) => !v)}
          className="w-fit rounded-xl border border-ink/15 bg-white px-4 py-2 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-ink/5 dark:border-mint/20 dark:bg-[#09232c] dark:text-mint dark:hover:bg-ink-soft"
        >
          {showShowcase ? "Hide Featured Deck" : "View Interactive Deck"}
        </button>
      </div>

      <p className="mt-4 rounded-xl border border-amber-500/35 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900 dark:border-amber-400/25 dark:bg-[#1f1a10] dark:text-amber-200">
        Note: Course listings below are sample demonstration data built for the
        YSSE portal assignment and do not represent official live cohorts.
      </p>

      {/* Search & Filter Controls */}
      <div className="mt-6">
        <CourseFilter
          search={search}
          onSearchChange={setSearch}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          levels={levels}
          selectedLevel={selectedLevel}
          onLevelChange={setSelectedLevel}
          onResetFilters={resetFilters}
          hasActiveFilters={hasActiveFilters}
          totalCount={courses.length}
          filteredCount={filteredCourses.length}
          loading={loading}
        />
      </div>

      {/* Optional Interactive Deck View */}
      {showShowcase && !loading && !error && activeSlides.length > 0 && (
        <div className="mt-6">
          <StackSlider
            slides={activeSlides}
            onEnrollSlide={(c) => setEnrollCourse(c)}
          />
        </div>
      )}

      {/* Responsive Course Cards Grid */}
      <div className="mt-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-96 animate-pulse rounded-2xl border border-ink/10 bg-white dark:border-mint/15 dark:bg-[#09232c]"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-500/35 bg-rose-50 p-8 text-center dark:bg-[#241016]">
            <h2 className="font-display text-xl text-ink dark:text-white">
              Unable to load courses
            </h2>
            <p className="mt-2 text-sm text-ink/75 dark:text-cream/80">
              {error.message || "Please try reloading the course catalog."}
            </p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-mint dark:bg-mint dark:text-ink-deep"
            >
              Try Again
            </button>
          </div>
        ) : (
          <CourseGrid
            courses={filteredCourses}
            onEnroll={(c) => setEnrollCourse(c)}
            onResetFilters={resetFilters}
            totalCoursesCount={courses.length}
          />
        )}
      </div>

      {/* Inline Cinematic Unfurl Scroll Overlay with Pip Robot */}
      <UnfurlEnrollmentModal
        course={enrollCourse}
        courses={courses}
        onClose={() => setEnrollCourse(null)}
      />
    </section>
  );
}

export default Courses;
