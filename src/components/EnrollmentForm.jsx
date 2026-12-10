import { useEffect, useRef, useState } from "react";
import FormInput from "./FormInput";
import PipCompanion from "./PipCompanion";

const EDUCATION_LEVELS = [
  "Higher Secondary (HSC / A-Levels)",
  "Undergraduate Student",
  "Graduate / Master's Student",
  "Diploma / Technical Student",
  "Recent Graduate / Young Professional",
];

function validateEnrollment(values, courses) {
  const errors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 3) {
    errors.fullName = "Full name must be at least 3 characters long.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Please enter a valid email address (e.g., learner@example.com).";
  }

  const rawPhone = values.phone.trim();
  const compactPhone = rawPhone.replace(/[\s\-().]/g, "");
  if (!rawPhone) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?\d{10,15}$/.test(compactPhone)) {
    errors.phone =
      "Enter a valid phone number with 10 to 15 digits (e.g., +8801712345678).";
  }

  const institution = values.institution.trim();
  if (!institution) {
    errors.institution = "Institution or university name is required.";
  } else if (institution.length < 2) {
    errors.institution = "Institution name must be at least 2 characters.";
  }

  if (!values.educationLevel) {
    errors.educationLevel = "Please select your current education level.";
  }

  if (!values.courseId) {
    errors.courseId = "Please select a course to apply for.";
  } else {
    const chosen = courses.find((c) => String(c.id) === String(values.courseId));
    if (chosen && chosen.enrollmentStatus === "Closed") {
      errors.courseId =
        "Enrollment for this sample course is currently closed. Please choose an open course.";
    }
  }

  const motivation = values.motivation.trim();
  if (!motivation) {
    errors.motivation = "Please explain why you want to join this course.";
  } else if (motivation.length < 25) {
    errors.motivation = `Please enter at least 25 characters (${motivation.length}/25).`;
  }

  if (values.experience.trim().length > 600) {
    errors.experience = "Relevant experience must be 600 characters or fewer.";
  }

  return errors;
}

function EnrollmentForm({ courses, initialCourseId, onSuccess }) {
  const formCardRef = useRef(null);
  const idleTimerRef = useRef(null);
  const rafRef = useRef(null);
  const emailWasInvalidRef = useRef(false);

  const buildInitialState = (courseId) => ({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    educationLevel: "",
    courseId: courseId ? String(courseId) : "",
    motivation: "",
    experience: "",
  });

  const [values, setValues] = useState(() => buildInitialState(initialCourseId));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // Pip companion interactive states
  const [pipLook, setPipLook] = useState({ x: 0, y: 0 });
  const [activeField, setActiveField] = useState(null);
  const [pipReadProgress, setPipReadProgress] = useState(0);
  const [pipHopTick, setPipHopTick] = useState(0);
  const [pipNodTick, setPipNodTick] = useState(0);
  const [pipEmailError, setPipEmailError] = useState(false);
  const [pipFormError, setPipFormError] = useState(false);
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
    if (initialCourseId) {
      setValues((prev) => ({ ...prev, courseId: String(initialCourseId) }));
    }
  }, [initialCourseId]);

  const selectedCourse = courses.find(
    (c) => String(c.id) === String(values.courseId)
  );

  const handleCardPointerMove = (e) => {
    wakePip();
    if (rafRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const box = formCardRef.current?.getBoundingClientRect();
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

  const handleFieldFocus = (name, currentVal = "") => {
    wakePip();
    setActiveField(name);
    setPipReadProgress(Math.min(1, String(currentVal).length / 24));
  };

  function handleChange(e) {
    const { name, value } = e.target;
    wakePip();
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setPipHopTick((t) => t + 1);
    setPipReadProgress(Math.min(1, value.length / 24));
    setPipFormError(false);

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

    if (touched[name] || submitAttempted) {
      const nextErrors = validateEnrollment(nextValues, courses);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setActiveField((prev) => (prev === name ? null : prev));

    if (name === "email") {
      const v = value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (v.length > 0 && !valid) {
        setPipEmailError(true);
      }
    }

    const nextErrors = validateEnrollment(values, courses);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  }

  function handleReset() {
    wakePip();
    setValues(buildInitialState(initialCourseId));
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
    setPipEmailError(false);
    setPipFormError(false);
    setActiveField(null);
    setPipNodTick((n) => n + 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    wakePip();
    setSubmitAttempted(true);

    const validationErrors = validateEnrollment(values, courses);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.email && values.email.trim().length > 0) {
        setPipEmailError(true);
      } else {
        setPipFormError(true);
      }
      return;
    }

    setPipEmailError(false);
    setPipFormError(false);

    const applicationRecord = {
      referenceId: `DEMO-YSSE-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toLocaleString(),
      applicant: {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        institution: values.institution.trim(),
        educationLevel: values.educationLevel,
        motivation: values.motivation.trim(),
        experience: values.experience.trim() || "None provided",
      },
      course: selectedCourse || {
        id: values.courseId,
        title: "Selected Sample Course",
      },
    };

    onSuccess(applicationRecord);
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  const computedPipMood =
    pipEmailError || pipFormError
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

  const pipAlertText = pipEmailError
    ? "Add the domain"
    : pipFormError && errorCount > 0
      ? `Check ${errorCount} ${errorCount === 1 ? "field" : "fields"}`
      : "";

  return (
    <div
      ref={formCardRef}
      onMouseMove={handleCardPointerMove}
      className="relative mt-14"
    >
      {/* Pip Robot Companion perched on the form card */}
      <PipCompanion
        mood={computedPipMood}
        lookX={pipLook.x}
        lookY={pipLook.y}
        readProgress={pipReadProgress}
        hopTick={pipHopTick}
        nodTick={pipNodTick}
        alertText={pipAlertText}
      />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-ink/12 bg-white p-6 shadow-sm sm:p-8 dark:border-mint/15 dark:bg-[#09232c]"
      >
        {/* Frontend Demo Notice */}
        <div className="rounded-xl border border-amber-500/35 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-400/25 dark:bg-[#1f1a10] dark:text-amber-200">
          <strong>Frontend Demonstration Notice:</strong> This enrollment form is a
          client-side React prototype for the YSSE Portal assignment. Submitting
          this form validates your inputs and generates a local confirmation
          preview—no personal data is transmitted to or stored on an official YSSE
          server.
        </div>

        {submitAttempted && errorCount > 0 && (
          <div
            role="alert"
            className="rounded-xl border border-rose-500/40 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 dark:border-rose-400/30 dark:bg-rose-950/40 dark:text-rose-200"
          >
            Please fix the {errorCount} highlighted{" "}
            {errorCount === 1 ? "field" : "fields"} below before submitting your
            enrollment application.
          </div>
        )}

        {/* Row 1: Full Name & Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormInput
            id="enroll-fullName"
            name="fullName"
            label="Full Name"
            type="text"
            required
            value={values.fullName}
            onChange={handleChange}
            onFocus={() => handleFieldFocus("fullName", values.fullName)}
            onBlur={handleBlur}
            placeholder="e.g., Ayesha Siddika"
            error={errors.fullName}
          />

          <FormInput
            id="enroll-email"
            name="email"
            label="Email Address"
            type="email"
            required
            value={values.email}
            onChange={handleChange}
            onFocus={() => handleFieldFocus("email", values.email)}
            onBlur={handleBlur}
            placeholder="e.g., ayesha@example.com"
            error={errors.email}
          />
        </div>

        {/* Row 2: Phone Number & Institution */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormInput
            id="enroll-phone"
            name="phone"
            label="Phone Number"
            type="tel"
            required
            value={values.phone}
            onChange={handleChange}
            onFocus={() => handleFieldFocus("phone", values.phone)}
            onBlur={handleBlur}
            placeholder="e.g., +8801712345678"
            error={errors.phone}
          />

          <FormInput
            id="enroll-institution"
            name="institution"
            label="Institution / University"
            type="text"
            required
            value={values.institution}
            onChange={handleChange}
            onFocus={() => handleFieldFocus("institution", values.institution)}
            onBlur={handleBlur}
            placeholder="e.g., University of Dhaka"
            error={errors.institution}
          />
        </div>

        {/* Row 3: Education Level & Course Selection */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormInput
            id="enroll-educationLevel"
            name="educationLevel"
            label="Current Education Level"
            as="select"
            required
            value={values.educationLevel}
            onChange={handleChange}
            onFocus={() =>
              handleFieldFocus("educationLevel", values.educationLevel)
            }
            onBlur={handleBlur}
            error={errors.educationLevel}
          >
            <option value="">-- Select Education Level --</option>
            {EDUCATION_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </FormInput>

          <FormInput
            id="enroll-courseId"
            name="courseId"
            label="Course Selection"
            as="select"
            required
            value={values.courseId}
            onChange={handleChange}
            onFocus={() => handleFieldFocus("courseId", values.courseId)}
            onBlur={handleBlur}
            error={errors.courseId}
          >
            <option value="">-- Select a Course --</option>
            {courses.map((c) => (
              <option
                key={c.id}
                value={String(c.id)}
                disabled={c.enrollmentStatus === "Closed"}
              >
                {c.title} ({c.enrollmentStatus})
              </option>
            ))}
          </FormInput>
        </div>

        {/* Row 4: Motivation (Required, min 25 chars) */}
        <FormInput
          id="enroll-motivation"
          name="motivation"
          label="Why do you want to join this course?"
          as="textarea"
          rows={4}
          required
          value={values.motivation}
          onChange={handleChange}
          onFocus={() => handleFieldFocus("motivation", values.motivation)}
          onBlur={handleBlur}
          placeholder="Share your learning goals and how this course aligns with your interests (minimum 25 characters)..."
          helpText={`${values.motivation.trim().length} / 25 min chars`}
          error={errors.motivation}
        />

        {/* Row 5: Relevant Experience (Optional) */}
        <FormInput
          id="enroll-experience"
          name="experience"
          label="Relevant Experience"
          as="textarea"
          rows={3}
          required={false}
          value={values.experience}
          onChange={handleChange}
          onFocus={() => handleFieldFocus("experience", values.experience)}
          onBlur={handleBlur}
          placeholder="Mention any prior projects, volunteer work, or coursework (optional)..."
          helpText={`${values.experience.trim().length} / 600 chars`}
          error={errors.experience}
        />

        {/* Submit & Reset Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-ink/20 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink/8 dark:border-white/15 dark:text-cream dark:hover:bg-white/10"
          >
            Reset / Clear Form
          </button>

          <button
            type="submit"
            onMouseEnter={() => {
              wakePip();
              setPipHoverSubmit(true);
            }}
            onMouseLeave={() => setPipHoverSubmit(false)}
            className="rounded-xl bg-ink px-6 py-3 text-sm font-bold text-mint shadow-md transition-all hover:-translate-y-0.5 hover:opacity-95 dark:bg-mint dark:text-ink-deep"
          >
            Submit Enrollment Application →
          </button>
        </div>
      </form>
    </div>
  );
}

export default EnrollmentForm;
