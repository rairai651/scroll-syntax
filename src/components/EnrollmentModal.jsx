import { useEffect, useRef, useState } from "react";
import PipCompanion from "./PipCompanion";
import { submitEnrollment } from "../services/api";
import { sendEnrollmentConfirmationEmail } from "../services/emailService";

function EnrollmentModal({ course, onClose }) {
  const modalCardRef = useRef(null);
  const idleTimerRef = useRef(null);
  const rafRef = useRef(null);
  const emailWasInvalidRef = useRef(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    motivation: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  // Pip companion states
  const [pipLook, setPipLook] = useState({ x: 0, y: 0 });
  const [activeField, setActiveField] = useState(null);
  const [pipReadProgress, setPipReadProgress] = useState(0);
  const [pipHopTick, setPipHopTick] = useState(0);
  const [pipNodTick, setPipNodTick] = useState(0);
  const [pipEmailError, setPipEmailError] = useState(false);
  const [pipHoverSubmit, setPipHoverSubmit] = useState(false);
  const [pipSleepy, setPipSleepy] = useState(false);

  const wakePip = () => {
    setPipSleepy(false);
    clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setPipSleepy(true);
    }, 5000);
  };

  useEffect(() => {
    wakePip();
    return () => {
      clearTimeout(idleTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!course) return null;

  const handleModalPointerMove = (e) => {
    wakePip();
    if (rafRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const box = modalCardRef.current?.getBoundingClientRect();
      if (!box) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - box.left) / box.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - box.top) / box.height) * 2 - 1));
      setPipLook((prev) =>
        Math.abs(prev.x - nx) < 0.05 && Math.abs(prev.y - ny) < 0.05
          ? prev
          : { x: nx, y: ny }
      );
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!form.institution.trim()) {
      nextErrors.institution = "University or organization is required.";
    }
    return nextErrors;
  };

  const handleFieldFocus = (name, currentVal = "") => {
    wakePip();
    setActiveField(name);
    setPipReadProgress(Math.min(1, currentVal.length / 24));
  };

  const handleFieldBlur = (name, currentVal = "") => {
    if (name === "email") {
      const v = currentVal.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (v.length > 0 && !valid) {
        setPipEmailError(true);
      }
    }
    setActiveField((prev) => (prev === name ? null : prev));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    wakePip();
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    setPipHopTick((t) => t + 1);
    setPipReadProgress(Math.min(1, value.length / 24));

    if (name === "email") {
      const v = value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (v.length > 0 && !valid) {
        emailWasInvalidRef.current = true;
      } else if (valid) {
        setPipEmailError(false);
        if (emailWasInvalidRef.current) {
          emailWasInvalidRef.current = false;
          setPipNodTick((n) => n + 1);
        }
      } else {
        setPipEmailError(false);
        emailWasInvalidRef.current = false;
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.email && form.email.trim().length > 0) {
        setPipEmailError(true);
      }
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const payload = {
        courseId: course.id,
        courseTitle: course.title,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        institution: form.institution.trim(),
        motivation: form.motivation.trim(),
        submittedAt: new Date().toISOString(),
      };
      const saved = await submitEnrollment(payload);
      setSubmittedData(saved);
      sendEnrollmentConfirmationEmail(saved).catch((err) => console.error("Email send failed:", err));
    } catch (err) {
      setSubmitError(
        err.message || "Could not submit enrollment. Make sure JSON Server is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const computedPipMood = submittedData
    ? "hearts"
    : submitting
      ? "loading"
      : pipEmailError
        ? "error"
        : activeField === "phone"
          ? "peek"
          : pipHoverSubmit
            ? "stars"
            : activeField
              ? "reading"
              : pipSleepy
                ? "sleepy"
                : "idle";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
      onClick={onClose}
    >
      <div
        ref={modalCardRef}
        onMouseMove={handleModalPointerMove}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key !== "Escape") e.stopPropagation();
        }}
        className="relative w-full max-w-lg rounded-2xl border border-ink/10 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-ink-deep"
      >
        <PipCompanion
          mood={computedPipMood}
          lookX={pipLook.x}
          lookY={pipLook.y}
          readProgress={pipReadProgress}
          hopTick={pipHopTick}
          nodTick={pipNodTick}
          alertText={pipEmailError ? "Add the domain" : ""}
        />

        <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4 dark:border-white/10">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-ink/60 dark:text-mint">
              Course Enrollment (Demo)
            </p>
            <h2
              id="enroll-modal-title"
              className="mt-1 font-display text-xl text-ink dark:text-white"
            >
              {course.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enrollment modal"
            className="rounded-lg px-2.5 py-1 text-sm text-ink/70 hover:bg-ink/5 dark:text-cream/70 dark:hover:bg-white/10"
          >
            ✕
          </button>
        </div>

        {submittedData ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-xl text-emerald-600 dark:text-emerald-300">
              ✓
            </div>
            <h3 className="font-display text-xl text-ink dark:text-white">
              Enrollment Submitted!
            </h3>
            <p className="mt-2 text-sm text-ink/75 dark:text-cream/75">
              Thank you, <span className="font-medium">{submittedData.fullName}</span>. Your
              registration for <span className="font-medium">{course.title}</span> has been
              recorded.
            </p>
            <div className="mt-4 rounded-xl bg-ink/[0.04] p-3 text-left text-xs text-ink/75 dark:bg-white/5 dark:text-cream/75">
              <p>
                <strong>Email:</strong> {submittedData.email}
              </p>
              <p className="mt-1">
                <strong>Schedule:</strong> {course.enrollmentInfo?.schedule}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-mint dark:bg-mint dark:text-ink-deep"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
            {submitError && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
                {submitError}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-ink dark:text-cream">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                onFocus={() => handleFieldFocus("fullName", form.fullName)}
                onBlur={() => handleFieldBlur("fullName", form.fullName)}
                placeholder="e.g., Ayesha Rahman"
                className="mt-1 w-full rounded-xl border border-ink/15 bg-transparent px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none dark:border-white/15 dark:text-white dark:focus:border-mint"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink dark:text-cream">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => handleFieldFocus("email", form.email)}
                  onBlur={() => handleFieldBlur("email", form.email)}
                  placeholder="you@example.com"
                  className={`mt-1 w-full rounded-xl border bg-transparent px-3.5 py-2 text-sm text-ink focus:outline-none dark:text-white ${
                    pipEmailError
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-ink/15 focus:border-ink dark:border-white/15 dark:focus:border-mint"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-ink dark:text-cream">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onFocus={() => handleFieldFocus("phone", form.phone)}
                  onBlur={() => handleFieldBlur("phone", form.phone)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="mt-1 w-full rounded-xl border border-ink/15 bg-transparent px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none dark:border-white/15 dark:text-white dark:focus:border-mint"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink dark:text-cream">
                University / Organization *
              </label>
              <input
                type="text"
                name="institution"
                value={form.institution}
                onChange={handleChange}
                onFocus={() => handleFieldFocus("institution", form.institution)}
                onBlur={() => handleFieldBlur("institution", form.institution)}
                placeholder="e.g., University of Dhaka"
                className="mt-1 w-full rounded-xl border border-ink/15 bg-transparent px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none dark:border-white/15 dark:text-white dark:focus:border-mint"
              />
              {errors.institution && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.institution}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-ink dark:text-cream">
                Why do you want to join? (Optional)
              </label>
              <textarea
                name="motivation"
                rows={3}
                value={form.motivation}
                onChange={handleChange}
                onFocus={() => handleFieldFocus("motivation", form.motivation)}
                onBlur={() => handleFieldBlur("motivation", form.motivation)}
                placeholder="Briefly share your learning goals..."
                className="mt-1 w-full rounded-xl border border-ink/15 bg-transparent px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none dark:border-white/15 dark:text-white dark:focus:border-mint"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-ink/15 px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5 dark:border-white/15 dark:text-cream dark:hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                onMouseEnter={() => setPipHoverSubmit(true)}
                onMouseLeave={() => setPipHoverSubmit(false)}
                className="rounded-xl bg-ink px-5 py-2 text-sm font-medium text-mint transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-mint dark:text-ink-deep"
              >
                {submitting ? "Submitting..." : "Confirm Enrollment"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default EnrollmentModal;
