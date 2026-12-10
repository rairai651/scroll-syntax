import CourseCard from "./CourseCard";

function CourseGrid({
  courses,
  onEnroll,
  onResetFilters,
  totalCoursesCount = 0,
}) {
  if (!courses || courses.length === 0) {
    const isEmptyCatalog = totalCoursesCount === 0;
    return (
      <div className="rounded-2xl border border-ink/12 bg-white p-10 text-center shadow-sm dark:border-mint/15 dark:bg-[#09232c]">
        <h2 className="font-display text-xl font-bold text-ink dark:text-white">
          {isEmptyCatalog
            ? "No courses are currently available"
            : "No matching courses found"}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink/75 dark:text-cream/75">
          {isEmptyCatalog
            ? "Please check back later for upcoming YSSE skill-building cohorts."
            : "No courses matched your current search term, category, or difficulty level."}
        </p>
        {!isEmptyCatalog && onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-mint transition-opacity hover:opacity-90 dark:bg-mint dark:text-ink-deep"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} onEnroll={onEnroll} />
      ))}
    </div>
  );
}

export default CourseGrid;
