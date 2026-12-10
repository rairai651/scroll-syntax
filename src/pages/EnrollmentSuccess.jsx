import { Link, useLocation } from "react-router-dom";
import PipCompanion from "../components/PipCompanion";

function readStoredEnrollment() {
  try {
    const raw = sessionStorage.getItem("ysse_last_enrollment");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function EnrollmentSuccess() {
  const location = useLocation();
  const enrollment = location.state?.enrollment || readStoredEnrollment();

  if (!enrollment) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-ink/12 bg-white p-10 shadow-sm dark:border-mint/15 dark:bg-[#09232c]">
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl dark:text-white">
            No Enrollment Submission Found
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/75 dark:text-cream/80">
            Please choose a course from our catalog and complete the enrollment
            application form first.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-mint transition-opacity hover:opacity-90 dark:bg-mint dark:text-ink-deep"
          >
            Browse Courses →
          </Link>
        </div>
      </section>
    );
  }

  const { referenceId, submittedAt, applicant, course } = enrollment;

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="relative mt-8">
        {/* Celebrating Pip with Heart Eyes */}
        <PipCompanion mood="hearts" />

        <div className="overflow-hidden rounded-3xl border border-emerald-500/30 bg-white shadow-xl dark:border-mint/25 dark:bg-[#09232c]">
          {/* Confirmation Header */}
          <div className="bg-gradient-to-br from-[#071d26] via-[#0f4c5c] to-[#08242e] p-6 text-white sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/20 px-3.5 py-1 text-xs font-bold text-mint">
                <span>✓</span>
                <span>Demo Enrollment Confirmed</span>
              </span>
              <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-xs text-emerald-100">
                Ref: {referenceId}
              </span>
            </div>

            <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              Application Summary Recorded (Frontend Demo)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
              Thank you, <strong>{applicant.fullName}</strong>! Your sample
              enrollment details for{" "}
              <strong className="text-mint">{course.title}</strong> have been
              validated and formatted below.
            </p>
          </div>

          {/* Body */}
          <div className="space-y-6 p-6 sm:p-9">
            {/* Disclaimer Banner */}
            <div className="rounded-xl border border-amber-500/35 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-400/25 dark:bg-[#1f1a10] dark:text-amber-200">
              <strong>Important Disclaimer:</strong> This confirmation screen is a
              frontend demonstration for the YSSE Main Portal Week 10 assignment.
              Your application has <strong>not</strong> been officially submitted
              to, stored by, or received by YSSE.
            </div>

            {/* Selected Course Summary */}
            <div className="rounded-2xl border border-ink/10 bg-cream/50 p-5 dark:border-white/10 dark:bg-ink-deep/80">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink/60 dark:text-mint">
                Selected Course Details
              </h2>
              <p className="mt-1.5 font-display text-xl font-bold text-ink dark:text-white">
                {course.title}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-ink/80 dark:text-cream/85">
                {course.category && (
                  <span className="rounded-full border border-ink/15 bg-white px-3 py-1 dark:border-white/15 dark:bg-[#09232c]">
                    Category: {course.category}
                  </span>
                )}
                {course.duration && (
                  <span className="rounded-full border border-ink/15 bg-white px-3 py-1 dark:border-white/15 dark:bg-[#09232c]">
                    Duration: {course.duration}
                  </span>
                )}
                {course.level && (
                  <span className="rounded-full border border-ink/15 bg-white px-3 py-1 dark:border-white/15 dark:bg-[#09232c]">
                    Level: {course.level}
                  </span>
                )}
                <span className="rounded-full border border-ink/15 bg-white px-3 py-1 dark:border-white/15 dark:bg-[#09232c]">
                  Previewed: {submittedAt}
                </span>
              </div>
            </div>

            {/* Submitted Applicant Information */}
            <div>
              <h2 className="font-display text-lg font-bold text-ink dark:text-white">
                Submitted Applicant Information
              </h2>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-ink/10 bg-cream/35 p-3.5 dark:border-white/10 dark:bg-ink-deep/60">
                  <dt className="text-xs text-ink/60 dark:text-cream/60">
                    Full Name
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink dark:text-white">
                    {applicant.fullName}
                  </dd>
                </div>

                <div className="rounded-xl border border-ink/10 bg-cream/35 p-3.5 dark:border-white/10 dark:bg-ink-deep/60">
                  <dt className="text-xs text-ink/60 dark:text-cream/60">
                    Email Address
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink dark:text-white">
                    {applicant.email}
                  </dd>
                </div>

                <div className="rounded-xl border border-ink/10 bg-cream/35 p-3.5 dark:border-white/10 dark:bg-ink-deep/60">
                  <dt className="text-xs text-ink/60 dark:text-cream/60">
                    Phone Number
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink dark:text-white">
                    {applicant.phone}
                  </dd>
                </div>

                <div className="rounded-xl border border-ink/10 bg-cream/35 p-3.5 dark:border-white/10 dark:bg-ink-deep/60">
                  <dt className="text-xs text-ink/60 dark:text-cream/60">
                    Institution / University
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink dark:text-white">
                    {applicant.institution}
                  </dd>
                </div>

                <div className="rounded-xl border border-ink/10 bg-cream/35 p-3.5 sm:col-span-2 dark:border-white/10 dark:bg-ink-deep/60">
                  <dt className="text-xs text-ink/60 dark:text-cream/60">
                    Current Education Level
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-ink dark:text-white">
                    {applicant.educationLevel}
                  </dd>
                </div>

                <div className="rounded-xl border border-ink/10 bg-cream/35 p-3.5 sm:col-span-2 dark:border-white/10 dark:bg-ink-deep/60">
                  <dt className="text-xs text-ink/60 dark:text-cream/60">
                    Why do you want to join this course?
                  </dt>
                  <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ink/90 dark:text-cream/90">
                    {applicant.motivation}
                  </dd>
                </div>

                <div className="rounded-xl border border-ink/10 bg-cream/35 p-3.5 sm:col-span-2 dark:border-white/10 dark:bg-ink-deep/60">
                  <dt className="text-xs text-ink/60 dark:text-cream/60">
                    Relevant Experience
                  </dt>
                  <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ink/90 dark:text-cream/90">
                    {applicant.experience}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5 dark:border-white/10">
              {course.id && (
                <Link
                  to={`/courses/${course.id}`}
                  className="rounded-xl border border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
                >
                  ← Back to Course Details
                </Link>
              )}

              <Link
                to="/courses"
                className="rounded-xl bg-ink px-5 py-2.5 text-sm font-bold text-mint transition-opacity hover:opacity-90 dark:bg-mint dark:text-ink-deep"
              >
                Return to Course Listing →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnrollmentSuccess;
