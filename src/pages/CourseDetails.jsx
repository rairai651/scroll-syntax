import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCourseById } from "../services/api";
import EnrollmentModal from "../components/EnrollmentModal";

function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrollOpen, setEnrollOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetchCourseById(id)
      .then((data) => {
        if (active) setCourse(data);
      })
      .catch((err) => {
        if (active) setError(err.message || "Failed to load course details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="h-8 w-40 animate-pulse rounded-lg bg-ink/10 dark:bg-white/10" />
        <div className="mt-6 h-64 animate-pulse rounded-2xl bg-ink/[0.05] dark:bg-white/[0.04]" />
      </section>
    );
  }

  if (error || !course) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-2xl text-ink dark:text-white">
          Course Not Found
        </h1>
        <p className="mt-2 text-sm text-ink/70 dark:text-cream/70">
          {error || "We could not find the course you requested."}
        </p>
        <Link
          to="/courses"
          className="mt-6 inline-block rounded-xl bg-ink px-5 py-2.5 text-sm font-medium text-mint dark:bg-mint dark:text-ink-deep"
        >
          Back to Courses
        </Link>
      </section>
    );
  }

  const isClosed = course.enrollmentStatus === "Closed";

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 hover:text-ink dark:text-cream/70 dark:hover:text-white"
      >
        ← Back to all courses
      </Link>

      <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-medium text-ink dark:bg-white/10 dark:text-cream">
            {course.category}
          </span>
          <span className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/75 dark:border-white/15 dark:text-cream/75">
            {course.level}
          </span>
          <span className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/75 dark:border-white/15 dark:text-cream/75">
            {course.duration}
          </span>
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            {course.enrollmentStatus}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl text-ink sm:text-4xl dark:text-white">
          {course.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink/75 dark:text-cream/75">
          {course.description}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h2 className="font-display text-xl text-ink dark:text-white">
                Course Overview
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/80 dark:text-cream/80">
                {course.overview}
              </p>
            </div>

            {Array.isArray(course.objectives) && course.objectives.length > 0 && (
              <div>
                <h2 className="font-display text-xl text-ink dark:text-white">
                  What You Will Learn
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-ink/80 dark:text-cream/80">
                  {course.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-bold text-emerald-600 dark:text-mint">
                        ✓
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(course.curriculum) && course.curriculum.length > 0 && (
              <div>
                <h2 className="font-display text-xl text-ink dark:text-white">
                  Curriculum Outline
                </h2>
                <ol className="mt-3 space-y-2.5">
                  {course.curriculum.map((mod, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-ink/10 bg-ink/[0.02] px-4 py-3 text-sm text-ink dark:border-white/10 dark:bg-white/[0.02] dark:text-cream"
                    >
                      {mod}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {course.prerequisites && (
              <div>
                <h2 className="font-display text-xl text-ink dark:text-white">
                  Prerequisites
                </h2>
                <p className="mt-2 text-sm text-ink/80 dark:text-cream/80">
                  {course.prerequisites}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-ink/10 bg-ink/[0.02] p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <h2 className="font-display text-lg text-ink dark:text-white">
              Enrollment Information
            </h2>
            <dl className="mt-4 space-y-3 text-xs">
              <div>
                <dt className="text-ink/55 dark:text-cream/55">Delivery Mode</dt>
                <dd className="mt-0.5 font-medium text-ink dark:text-white">
                  {course.enrollmentInfo?.mode || "Online"}
                </dd>
              </div>
              <div>
                <dt className="text-ink/55 dark:text-cream/55">Schedule</dt>
                <dd className="mt-0.5 font-medium text-ink dark:text-white">
                  {course.enrollmentInfo?.schedule || "TBA"}
                </dd>
              </div>
              <div>
                <dt className="text-ink/55 dark:text-cream/55">Cohort Start</dt>
                <dd className="mt-0.5 font-medium text-ink dark:text-white">
                  {course.enrollmentInfo?.cohortStart || "TBA"}
                </dd>
              </div>
              <div>
                <dt className="text-ink/55 dark:text-cream/55">Availability</dt>
                <dd className="mt-0.5 font-medium text-ink dark:text-white">
                  {course.enrollmentInfo?.seats || "Open"}
                </dd>
              </div>
              <div>
                <dt className="text-ink/55 dark:text-cream/55">Program Fee</dt>
                <dd className="mt-0.5 font-medium text-ink dark:text-white">
                  {course.enrollmentInfo?.fee || "Free"}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={isClosed}
              onClick={() => setEnrollOpen(true)}
              className="mt-6 w-full rounded-xl bg-ink px-4 py-3 text-sm font-medium text-mint transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-mint dark:text-ink-deep"
            >
              {isClosed ? "Enrollment Closed" : "Enroll in This Course"}
            </button>
          </aside>
        </div>
      </div>

      {enrollOpen && (
        <EnrollmentModal
          course={course}
          onClose={() => setEnrollOpen(false)}
        />
      )}
    </section>
  );
}

export default CourseDetails;
