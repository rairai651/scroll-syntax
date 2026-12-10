import { useState } from "react";
import { Link } from "react-router-dom";

const statusStyles = {
  Open: "bg-emerald-500/90 text-white border-emerald-300/40",
  "Closing Soon": "bg-amber-500/90 text-ink-deep border-amber-200/50",
  Closed: "bg-rose-600/90 text-white border-rose-300/40",
};

function CourseCard({ course, onEnroll }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isClosed = course.enrollmentStatus === "Closed";
  const badgeClass =
    statusStyles[course.enrollmentStatus] ||
    "bg-ink/85 text-white border-white/20";

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-ink/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-mint/15 dark:bg-[#09232c] dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.72)]">
      <div>
        {/* Course Image / Visual Placeholder */}
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-ink via-[#0f4c5c] to-[#081c24]">
          {course.image && !imgFailed ? (
            <img
              src={course.image}
              alt={course.title}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-4 text-mint">
              <span className="text-xs font-semibold uppercase tracking-widest opacity-80">
                YSSE Track · #{course.id}
              </span>
              <span className="font-display text-lg font-bold text-white/90">
                {course.category}
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

          {/* Top Badges: Category + Enrollment Status */}
          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {course.category}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-bold shadow-sm backdrop-blur-md ${badgeClass}`}
            >
              {course.enrollmentStatus}
            </span>
          </div>

          {/* Bottom Pill: Difficulty Level */}
          <div className="absolute bottom-3 left-3">
            <span className="rounded-full border border-white/15 bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md">
              {course.level}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <h3 className="font-display text-lg font-bold leading-snug text-ink sm:text-xl dark:text-white">
            <Link
              to={`/courses/${course.id}`}
              className="transition-colors hover:text-ink-soft hover:underline focus:outline-none dark:hover:text-mint"
            >
              {course.title}
            </Link>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink/80 dark:text-cream/85">
            {course.description}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-ink/10 pt-4 text-xs dark:border-white/10">
            <div>
              <dt className="text-ink/60 dark:text-cream/60">Duration</dt>
              <dd className="mt-0.5 font-semibold text-ink dark:text-white">
                {course.duration}
              </dd>
            </div>
            <div>
              <dt className="text-ink/60 dark:text-cream/60">Difficulty</dt>
              <dd className="mt-0.5 font-semibold text-ink dark:text-white">
                {course.level}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Card Actions: Enroll opens inline Unfurl scroll on the same page */}
      <div className="flex items-center gap-2.5 px-5 pb-5 sm:px-6 sm:pb-6">
        <Link
          to={`/courses/${course.id}`}
          className="flex-1 rounded-xl border border-ink/20 bg-cream/60 px-3.5 py-2.5 text-center text-sm font-semibold text-ink transition-colors hover:bg-ink/10 dark:border-white/15 dark:bg-ink-deep dark:text-white dark:hover:border-mint/40 dark:hover:bg-ink-soft"
        >
          View Details
        </Link>
        {isClosed ? (
          <span
            aria-disabled="true"
            className="flex-1 cursor-not-allowed rounded-xl bg-ink/20 px-3.5 py-2.5 text-center text-sm font-semibold text-ink/50 dark:bg-white/10 dark:text-cream/40"
          >
            Closed
          </span>
        ) : onEnroll ? (
          <button
            type="button"
            onClick={() => onEnroll(course)}
            className="flex-1 rounded-xl bg-ink px-3.5 py-2.5 text-center text-sm font-semibold text-mint transition-all hover:-translate-y-0.5 hover:opacity-95 dark:bg-mint dark:text-ink-deep"
          >
            Enroll Now
          </button>
        ) : (
          <Link
            to={`/courses/${course.id}/enroll`}
            className="flex-1 rounded-xl bg-ink px-3.5 py-2.5 text-center text-sm font-semibold text-mint transition-opacity hover:opacity-90 dark:bg-mint dark:text-ink-deep"
          >
            Enroll Now
          </Link>
        )}
      </div>
    </article>
  );
}

export default CourseCard;
