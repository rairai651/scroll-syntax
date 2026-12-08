import { Link } from "react-router-dom";

const statusStyles = {
  Open: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  "Closing Soon":
    "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300",
  Closed:
    "bg-rose-500/15 text-rose-700 border-rose-500/30 dark:text-rose-300",
};

function CourseCard({ course, onEnroll }) {
  const isClosed = course.enrollmentStatus === "Closed";
  const badgeClass =
    statusStyles[course.enrollmentStatus] ||
    "bg-ink/10 text-ink border-ink/20 dark:bg-white/10 dark:text-cream";

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03]">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-medium text-ink dark:bg-white/10 dark:text-cream">
              {course.category}
            </span>
            <span className="rounded-full border border-ink/15 px-2.5 py-0.5 text-xs text-ink/70 dark:border-white/15 dark:text-cream/70">
              {course.level}
            </span>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
          >
            {course.enrollmentStatus}
          </span>
        </div>

        <h3 className="font-display text-xl leading-snug text-ink dark:text-white">
          <Link
            to={`/courses/${course.id}`}
            className="hover:underline focus:outline-none"
          >
            {course.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink/75 dark:text-cream/75">
          {course.description}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-ink/10 pt-4 text-xs dark:border-white/10">
          <div>
            <dt className="text-ink/55 dark:text-cream/55">Duration</dt>
            <dd className="mt-0.5 font-medium text-ink dark:text-white">
              {course.duration}
            </dd>
          </div>
          <div>
            <dt className="text-ink/55 dark:text-cream/55">Start Date</dt>
            <dd className="mt-0.5 font-medium text-ink dark:text-white">
              {course.enrollmentInfo?.cohortStart || "TBA"}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex items-center gap-2.5 pt-2">
        <Link
          to={`/courses/${course.id}`}
          className="flex-1 rounded-xl border border-ink/15 px-4 py-2.5 text-center text-sm font-medium text-ink transition-colors hover:bg-ink/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
        >
          View Details
        </Link>
        <button
          type="button"
          disabled={isClosed}
          onClick={() => onEnroll(course)}
          className="flex-1 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-mint transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-mint dark:text-ink-deep"
        >
          {isClosed ? "Closed" : "Enroll Now"}
        </button>
      </div>
    </article>
  );
}

export default CourseCard;
