import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchCourseById } from "../services/courseApi";
import useCourses from "../hooks/useCourses";
import UnfurlEnrollmentModal from "../components/UnfurlEnrollmentModal";

const statusBadgeStyles = {
  Open: "border-emerald-400/40 bg-emerald-500/20 text-emerald-200",
  "Closing Soon": "border-amber-400/40 bg-amber-500/20 text-amber-200",
  Closed: "border-rose-400/40 bg-rose-500/20 text-rose-200",
};

function CourseDetails({ autoOpenEnroll = false }) {
  const { id } = useParams();
  const { courses } = useCourses();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);
  const [enrollOpen, setEnrollOpen] = useState(Boolean(autoOpenEnroll));

  useEffect(() => {
    setEnrollOpen(Boolean(autoOpenEnroll));
  }, [autoOpenEnroll, id]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setImgFailed(false);

    fetchCourseById(id, controller.signal)
      .then((found) => {
        setCourse(found);
        setLoading(false);
      })
      .catch((err) => {
        if (err?.name === "AbortError") return;
        setCourse(null);
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="h-80 animate-pulse rounded-3xl border border-ink/10 bg-white dark:border-mint/15 dark:bg-[#09232c]" />
      </section>
    );
  }

  if (!course) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-ink/12 bg-white p-10 shadow-sm dark:border-mint/15 dark:bg-[#09232c]">
          <span className="inline-block rounded-full bg-rose-500/15 px-3.5 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
            Course ID “{id}” Not Found
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl dark:text-white">
            We couldn’t find that course
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/75 dark:text-cream/80">
            The course link may be outdated or the course ID does not exist in
            our sample catalog.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-mint transition-opacity hover:opacity-90 dark:bg-mint dark:text-ink-deep"
          >
            ← Back to Courses
          </Link>
        </div>
      </section>
    );
  }

  const isClosed = course.enrollmentStatus === "Closed";
  const badgeStyle =
    statusBadgeStyles[course.enrollmentStatus] ||
    "border-white/25 bg-white/10 text-white";

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Top Back Navigation */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-ink/5 dark:border-white/15 dark:bg-[#09232c] dark:text-cream dark:hover:border-mint/40"
        >
          <span>←</span>
          <span>Back to Courses</span>
        </Link>

        <span className="text-xs font-medium text-ink/60 dark:text-cream/65">
          Course ID: #{course.id} · Sample Demonstration Track
        </span>
      </div>

      {/* Hero Banner with Course Image */}
      <div className="relative overflow-hidden rounded-3xl border border-ink/12 bg-gradient-to-br from-[#081c24] via-[#0f4c5c] to-[#06151c] text-white shadow-xl dark:border-mint/20">
        {course.image && !imgFailed && (
          <img
            src={course.image}
            alt={course.title}
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity"
          />
        )}
        <div className="relative z-10 p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-mint/35 bg-mint/15 px-3.5 py-1 text-xs font-semibold text-mint">
              {course.category}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white">
              {course.level}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white">
              {course.duration}
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-bold ${badgeStyle}`}
            >
              {course.enrollmentStatus}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-2xl font-bold leading-tight text-white sm:text-4xl">
            {course.title}
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
            {course.description}
          </p>
        </div>
      </div>

      {/* Main Content + Enrollment Information Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left 8 Columns */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-ink/12 bg-white p-6 shadow-xs sm:p-7 dark:border-mint/15 dark:bg-[#09232c]">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white">
              Course Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base dark:text-cream/85">
              {course.overview}
            </p>
          </div>

          <div className="rounded-2xl border border-ink/12 bg-white p-6 shadow-xs sm:p-7 dark:border-mint/15 dark:bg-[#09232c]">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white">
              Learning Objectives
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(course.objectives || []).map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-ink/8 bg-cream/50 p-3.5 text-sm text-ink/85 dark:border-white/10 dark:bg-ink-deep/80 dark:text-cream/90"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint/25 text-xs font-bold text-ink dark:text-mint">
                    ✓
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ink/12 bg-white p-6 shadow-xs sm:p-7 dark:border-mint/15 dark:bg-[#09232c]">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white">
              Course Curriculum
            </h2>
            <ol className="mt-4 space-y-2.5">
              {(course.curriculum || []).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 rounded-xl border border-ink/8 bg-cream/40 px-4 py-3 text-sm font-medium text-ink dark:border-white/10 dark:bg-ink-deep/80 dark:text-white"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-ink text-xs font-bold text-mint dark:bg-mint dark:text-ink-deep">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-ink/12 bg-white p-6 shadow-xs sm:p-7 dark:border-mint/15 dark:bg-[#09232c]">
            <h2 className="font-display text-xl font-bold text-ink dark:text-white">
              Prerequisites
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink/80 dark:text-cream/85">
              {course.prerequisites || "No prior prerequisites required."}
            </p>
          </div>
        </div>

        {/* Right 4 Columns */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-mint/25 bg-[#071d26] p-6 text-white shadow-xl">
            <span className="inline-block rounded-full bg-mint/15 px-3 py-1 text-xs font-semibold text-mint">
              Enrollment Information
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-white">
              Cohort & Schedule
            </h3>

            <dl className="mt-5 space-y-3 text-xs">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                <dt className="font-medium text-emerald-100/60">Delivery Mode</dt>
                <dd className="mt-0.5 text-sm font-semibold text-white">
                  {course.enrollmentInfo?.mode || "Online Live + Recorded"}
                </dd>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                <dt className="font-medium text-emerald-100/60">Schedule</dt>
                <dd className="mt-0.5 text-sm font-semibold text-white">
                  {course.enrollmentInfo?.schedule || "TBA"}
                </dd>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                  <dt className="font-medium text-amber-200/75">Cohort Start</dt>
                  <dd className="mt-0.5 text-xs font-bold text-white">
                    {course.enrollmentInfo?.cohortStart || "TBA"}
                  </dd>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                  <dt className="font-medium text-emerald-100/60">Program Fee</dt>
                  <dd className="mt-0.5 text-xs font-bold text-[#6ee7b7]">
                    {course.enrollmentInfo?.fee || "Free (Demo)"}
                  </dd>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                <dt className="font-medium text-emerald-100/60">Availability</dt>
                <dd className="mt-0.5 text-sm font-semibold text-white">
                  {course.enrollmentInfo?.seats || "Open"}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={isClosed}
              onClick={() => setEnrollOpen(true)}
              className="group mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6ee7b7] px-5 py-3.5 text-sm font-bold text-[#04151b] shadow-lg shadow-[#6ee7b7]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#86efac] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{isClosed ? "Enrollment Closed" : "Enroll Now"}</span>
              {!isClosed && (
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              )}
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-emerald-100/60">
              Demonstration portal only — not an official YSSE application.
            </p>
          </div>
        </aside>
      </div>

      {/* Inline Cinematic Unfurl Scroll Overlay with Pip Robot */}
      <UnfurlEnrollmentModal
        course={enrollOpen ? course : null}
        courses={courses}
        onClose={() => setEnrollOpen(false)}
      />
    </section>
  );
}

export default CourseDetails;
