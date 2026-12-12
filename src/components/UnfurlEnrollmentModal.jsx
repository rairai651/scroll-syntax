import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import FormInput from "./FormInput";
import PipCompanion from "./PipCompanion";
import { sendEnrollmentConfirmationEmail } from "../services/emailService";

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
    errors.email =
      "Please enter a valid email address (e.g., learner@example.com).";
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
    const chosen = courses.find(
      (c) => String(c.id) === String(values.courseId)
    );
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

function ScrollRoller({ position = "top" }) {
  const isTop = position === "top";
  return (
    <div
      aria-hidden="true"
      className={`relative z-20 flex items-center justify-center select-none ${
        isTop ? "mb-[-5px]" : "mt-[-5px]"
      }`}
    >
      {/* Left Metallic Finial Cap */}
      <div className="flex items-center">
        <div className="h-4 w-2 rounded-l-full border border-amber-300/40 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-900 shadow-[0_0_12px_rgba(245,158,11,0.35)]" />
        <div className="h-7 w-2.5 rounded-sm border-y border-amber-200/45 bg-gradient-to-b from-amber-200 via-amber-500 to-amber-950 shadow-md" />
        <div className="h-6 w-1.5 bg-gradient-to-b from-emerald-300/70 via-teal-600 to-slate-950" />
      </div>

      {/* Main Dark Obsidian-Bronze Roller Cylinder */}
      <div className="relative h-5 w-[calc(100%-2.5rem)] overflow-hidden rounded-full border-y border-mint/30 bg-gradient-to-b from-[#233842] via-[#0c1a22] to-[#040a0e] shadow-[0_10px_24px_rgba(0,0,0,0.85)]">
        {/* Specular Tech Sheen */}
        <div className="absolute inset-x-3 top-[2px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-mint/45 to-transparent" />
        <div className="absolute inset-x-8 bottom-[2px] h-[1px] bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
      </div>

      {/* Right Metallic Finial Cap */}
      <div className="flex items-center">
        <div className="h-6 w-1.5 bg-gradient-to-b from-emerald-300/70 via-teal-600 to-slate-950" />
        <div className="h-7 w-2.5 rounded-sm border-y border-amber-200/45 bg-gradient-to-b from-amber-200 via-amber-500 to-amber-950 shadow-md" />
        <div className="h-4 w-2 rounded-r-full border border-amber-300/40 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-900 shadow-[0_0_12px_rgba(245,158,11,0.35)]" />
      </div>
    </div>
  );
}

function WaxSealStamp({ sealRef, stamped }) {
  if (!stamped) return null;

  return (
    <div
      ref={sealRef}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto my-2 flex h-24 w-24 items-center justify-center select-none sm:mx-0"
    >
      {/* Outer Glow Shockwave */}
      <div className="absolute inset-0 rounded-full bg-rose-500/25 blur-md" />
      {/* Irregular Wax Rim */}
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300/65 bg-[radial-gradient(circle_at_30%_28%,#be123c_0%,#881337_55%,#4c0519_100%)] shadow-[0_10px_24px_rgba(0,0,0,0.75),inset_0_2px_6px_rgba(255,228,230,0.35)]">
        {/* Inner Stamped Ring */}
        <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border border-amber-200/55 bg-rose-950/55 text-center shadow-inner">
          <span className="font-mono text-[8px] font-bold tracking-[0.2em] text-amber-200">
            YSSE
          </span>
          <span className="mt-0.5 text-[11px] font-extrabold tracking-wider text-mint">
            SEALED
          </span>
          <span className="font-mono text-[7px] text-amber-200/80">2026</span>
        </div>
      </div>
    </div>
  );
}

function UnfurlEnrollmentModal({ course, courses = [], onClose }) {
  const overlayRef = useRef(null);
  const stageRef = useRef(null);
  const parchmentRef = useRef(null);
  const bottomRollerRef = useRef(null);
  const sealRef = useRef(null);
  const idleTimerRef = useRef(null);
  const rafRef = useRef(null);
  const emailWasInvalidRef = useRef(false);
  const isClosingRef = useRef(false);

  const catalog = courses.length > 0 ? courses : course ? [course] : [];

  const buildInitialState = (selected) => ({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    educationLevel: "",
    courseId: selected?.id ? String(selected.id) : "",
    motivation: "",
    experience: "",
  });

  const [values, setValues] = useState(() => buildInitialState(course));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [confirmedRecord, setConfirmedRecord] = useState(null);

  // Pip Robot Companion states (kept 100% intact)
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
    if (course?.id) {
      setValues(buildInitialState(course));
      setErrors({});
      setTouched({});
      setSubmitAttempted(false);
      setConfirmedRecord(null);
      setPipEmailError(false);
      setPipFormError(false);
    }
  }, [course]);

  // Lock body scroll while cinematic overlay is open
  useEffect(() => {
    if (!course) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (overlayRef.current) overlayRef.current.scrollTop = 0;
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [course]);

  // Cinematic Unfurl entrance timeline (levitate -> tip -> drop bottom roller -> ink lines)
  useLayoutEffect(() => {
    if (!course) return;
    isClosingRef.current = false;

    const ctx = gsap.context(() => {
      const inkLines = parchmentRef.current?.querySelectorAll("[data-ink-line]");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: "power2.out" }
      )
        .fromTo(
          stageRef.current,
          {
            opacity: 0,
            y: 34,
            scale: 0.86,
            rotateZ: -4,
            transformOrigin: "50% 18%",
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateZ: 0,
            duration: 0.48,
            ease: "back.out(1.35)",
          },
          "-=0.18"
        )
        .fromTo(
          parchmentRef.current,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            opacity: 0.65,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.68,
            ease: "power3.inOut",
          },
          "-=0.14"
        )
        .fromTo(
          bottomRollerRef.current,
          { y: -220, opacity: 0.7 },
          { y: 0, opacity: 1, duration: 0.68, ease: "power3.inOut" },
          "<"
        );

      if (inkLines && inkLines.length > 0) {
        tl.fromTo(
          inkLines,
          { opacity: 0, y: 12, filter: "blur(4px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.38,
            stagger: 0.055,
            ease: "power2.out",
          },
          "-=0.32"
        );
      }
    });

    return () => ctx.revert();
  }, [course]);

  // Wax seal physical stamp impact when confirmedRecord is created
  useLayoutEffect(() => {
    if (!confirmedRecord || !sealRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sealRef.current,
        { scale: 2.5, rotate: -26, opacity: 0, y: -18 },
        {
          scale: 1,
          rotate: -8,
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "bounce.out",
        }
      );
      gsap.fromTo(
        stageRef.current,
        { y: 0 },
        {
          y: 4,
          duration: 0.09,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut",
          delay: 0.14,
        }
      );
    });
    return () => ctx.revert();
  }, [confirmedRecord]);

  const triggerRollUpClose = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false;
        onClose();
      },
    });

    tl.to(parchmentRef.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.38,
      ease: "power3.in",
    })
      .to(
        bottomRollerRef.current,
        { y: -180, duration: 0.38, ease: "power3.in" },
        "<"
      )
      .to(
        stageRef.current,
        { opacity: 0, scale: 0.9, y: 18, duration: 0.24, ease: "power2.in" },
        "-=0.14"
      )
      .to(overlayRef.current, { opacity: 0, duration: 0.22 }, "<");
  };

  // Close on Escape key
  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") triggerRollUpClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [course]);

  if (!course) return null;

  const selectedCourse =
    catalog.find((c) => String(c.id) === String(values.courseId)) || course;

  const handlePointerMove = (e) => {
    wakePip();
    if (rafRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const box = stageRef.current?.getBoundingClientRect();
      if (!box) return;
      const nx = Math.max(
        -1,
        Math.min(1, ((clientX - box.left) / box.width) * 2 - 1)
      );
      const ny = Math.max(
        -1,
        Math.min(1, ((clientY - box.top) / box.height) * 2 - 1)
      );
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

  const handleChange = (e) => {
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
      const nextErrors = validateEnrollment(nextValues, catalog);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (e) => {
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

    const nextErrors = validateEnrollment(values, catalog);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleReset = () => {
    wakePip();
    setValues(buildInitialState(course));
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
    setPipEmailError(false);
    setPipFormError(false);
    setActiveField(null);
    setPipNodTick((n) => n + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    wakePip();
    setSubmitAttempted(true);

    const validationErrors = validateEnrollment(values, catalog);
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

    const record = {
      referenceId: `CHARTER-YSSE-${Date.now().toString().slice(-6)}`,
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
      course: selectedCourse,
    };

    try {
      sessionStorage.setItem("ysse_last_enrollment", JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    setConfirmedRecord(record);
    sendEnrollmentConfirmationEmail(record).catch((err) => console.error("Email send failed:", err));
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  const computedPipMood = confirmedRecord
    ? "hearts"
    : pipEmailError || pipFormError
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

  return createPortal(
    <div
      ref={overlayRef}
      data-lenis-prevent
      onMouseMove={handlePointerMove}
      onClick={triggerRollUpClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="unfurl-charter-title"
      className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain bg-[#02080d]/82 backdrop-blur-md"
    >
      <style>{`
        .dark input:-webkit-autofill,
        .dark input:-webkit-autofill:hover,
        .dark input:-webkit-autofill:focus,
        .dark textarea:-webkit-autofill,
        .dark select:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px #071820 inset !important;
          -webkit-text-fill-color: #f8fafc !important;
          caret-color: #f8fafc !important;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>
      {/* Subtle Tech Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(52,211,153,0.12),transparent_60%)]"
      />

      <div className="mx-auto w-full max-w-3xl px-3 pt-28 pb-20 sm:px-6">
        <div
          ref={stageRef}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full"
        >
          {/* Pip Robot Companion perched untouched above the scroll */}
          <PipCompanion
            mood={computedPipMood}
            lookX={pipLook.x}
            lookY={pipLook.y}
            readProgress={pipReadProgress}
            hopTick={pipHopTick}
            nodTick={pipNodTick}
            alertText={pipAlertText}
          />

          {/* Top Scroll Roller */}
          <ScrollRoller position="top" />

          {/* Unfurling Dark Techy Parchment Body */}
          <div
            ref={parchmentRef}
            className="relative mx-auto w-[94%] overflow-hidden border-x border-mint/25 bg-[linear-gradient(180deg,#08151d_0%,#0c202b_18%,#0a1922_52%,#0d222e_85%,#07131a_100%)] text-cream shadow-[0_28px_70px_-15px_rgba(0,0,0,0.9)]"
          >
            {/* Subtle Aged Parchment + Cyber Grid Texture Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.16]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(110,231,183,0.14) 0px, rgba(110,231,183,0.14) 1px, transparent 1px, transparent 34px), radial-gradient(circle at 18% 22%, rgba(245,158,11,0.18), transparent 45%), radial-gradient(circle at 82% 78%, rgba(52,211,153,0.18), transparent 50%)",
              }}
            />

            {/* Top & Bottom Roller Cast Shadows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/75 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/75 to-transparent"
            />

            {/* Inner Charter Content */}
            <div className="relative z-10 p-5 sm:p-8">
              {/* Top Charter Bar */}
              <div
                data-ink-line
                className="flex items-start justify-between gap-4 border-b border-mint/20 pb-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-mint/35 bg-mint/10 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-mint uppercase">
                      NO. {String(selectedCourse.id || "01").padStart(2, "0")} —
                      UNFURL CHARTER
                    </span>
                    <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
                      {selectedCourse.category} · {selectedCourse.duration}
                    </span>
                  </div>

                  <h2
                    id="unfurl-charter-title"
                    className="mt-2 font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                  >
                    {selectedCourse.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={triggerRollUpClose}
                  aria-label="Roll up and close charter"
                  title="Roll up scroll (Esc)"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-sm font-bold text-cream transition-colors hover:border-mint/45 hover:bg-mint/15 hover:text-mint"
                >
                  ✕
                </button>
              </div>

              {confirmedRecord ? (
                /* STAMPED CONFIRMATION STATE INSIDE THE SCROLL */
                <div className="mt-5 space-y-5">
                  <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-mint/30 bg-[#051017]/85 p-5 sm:flex-row">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/35 bg-mint/15 px-3 py-0.5 font-mono text-[11px] font-bold text-mint">
                        ✓ CHARTER STAMPED & RECORDED (DEMO)
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        Enrollment Sealed for {confirmedRecord.applicant.fullName}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-amber-200/85">
                        Reference ID: {confirmedRecord.referenceId} ·{" "}
                        {confirmedRecord.submittedAt}
                      </p>
                    </div>

                    <WaxSealStamp
                      sealRef={sealRef}
                      stamped={Boolean(confirmedRecord)}
                    />
                  </div>

                  <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-xs leading-relaxed text-amber-200">
                    <strong>Frontend Demo Notice:</strong> This sealed charter is
                    a client-side demonstration preview and has{" "}
                    <strong>not</strong> been officially submitted or stored on
                    an official YSSE backend.
                  </div>

                  <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <dt className="text-cream/55">Selected Course</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-mint">
                        {confirmedRecord.course.title}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <dt className="text-cream/55">Applicant Name</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        {confirmedRecord.applicant.fullName}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <dt className="text-cream/55">Email & Phone</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        {confirmedRecord.applicant.email} ·{" "}
                        {confirmedRecord.applicant.phone}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <dt className="text-cream/55">Institution & Level</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-white">
                        {confirmedRecord.applicant.institution} (
                        {confirmedRecord.applicant.educationLevel})
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:col-span-2">
                      <dt className="text-cream/55">Statement of Purpose</dt>
                      <dd className="mt-1 whitespace-pre-line text-sm text-cream/90">
                        {confirmedRecord.applicant.motivation}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-mint/15 pt-4">
                    <button
                      type="button"
                      onClick={() => setConfirmedRecord(null)}
                      className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-cream hover:bg-white/10"
                    >
                      Edit Application
                    </button>
                    <button
                      type="button"
                      onClick={triggerRollUpClose}
                      className="rounded-xl bg-mint px-5 py-2.5 text-xs font-bold text-ink-deep shadow-lg shadow-mint/20 transition-transform hover:-translate-y-0.5"
                    >
                      Roll Up Charter & Return →
                    </button>
                  </div>
                </div>
              ) : (
                /* DARK TECHY CHARTER FORM WITH LINE-BY-LINE INK REVEAL */
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="dark mt-4 space-y-4"
                >
                  <div
                    data-ink-line
                    className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-3.5 py-2 text-[11px] leading-relaxed text-amber-200/95"
                  >
                    <strong>Demo Charter:</strong> Client-side validation &
                    wax-seal confirmation preview only — no data is sent to an
                    official YSSE server.
                  </div>

                  {submitAttempted && errorCount > 0 && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-400/40 bg-rose-950/60 px-3.5 py-2 text-xs font-medium text-rose-200"
                    >
                      Please complete the {errorCount} highlighted{" "}
                      {errorCount === 1 ? "field" : "fields"} below before
                      stamping your charter.
                    </div>
                  )}

                  {/* Ink Line 1: Full Name & Email */}
                  <div
                    data-ink-line
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    <FormInput
                      id="charter-fullName"
                      name="fullName"
                      label="Full Name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={handleChange}
                      onFocus={() =>
                        handleFieldFocus("fullName", values.fullName)
                      }
                      onBlur={handleBlur}
                      placeholder="e.g., Ayesha Siddika"
                      error={errors.fullName}
                    />

                    <FormInput
                      id="charter-email"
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

                  {/* Ink Line 2: Phone & Institution */}
                  <div
                    data-ink-line
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    <FormInput
                      id="charter-phone"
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
                      id="charter-institution"
                      name="institution"
                      label="Institution / University"
                      type="text"
                      required
                      value={values.institution}
                      onChange={handleChange}
                      onFocus={() =>
                        handleFieldFocus("institution", values.institution)
                      }
                      onBlur={handleBlur}
                      placeholder="e.g., University of Dhaka"
                      error={errors.institution}
                    />
                  </div>

                  {/* Ink Line 3: Education Level & Course Selection */}
                  <div
                    data-ink-line
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    <FormInput
                      id="charter-educationLevel"
                      name="educationLevel"
                      label="Current Education Level"
                      as="select"
                      required
                      value={values.educationLevel}
                      onChange={handleChange}
                      onFocus={() =>
                        handleFieldFocus(
                          "educationLevel",
                          values.educationLevel
                        )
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
                      id="charter-courseId"
                      name="courseId"
                      label="Course Selection"
                      as="select"
                      required
                      value={values.courseId}
                      onChange={handleChange}
                      onFocus={() =>
                        handleFieldFocus("courseId", values.courseId)
                      }
                      onBlur={handleBlur}
                      error={errors.courseId}
                    >
                      <option value="">-- Select a Course --</option>
                      {catalog.map((c) => (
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

                  {/* Ink Line 4: Motivation (Required, min 25 chars) */}
                  <div data-ink-line>
                    <FormInput
                      id="charter-motivation"
                      name="motivation"
                      label="Why do you want to join this course?"
                      as="textarea"
                      rows={3}
                      required
                      value={values.motivation}
                      onChange={handleChange}
                      onFocus={() =>
                        handleFieldFocus("motivation", values.motivation)
                      }
                      onBlur={handleBlur}
                      placeholder="Share your learning goals (minimum 25 characters)..."
                      helpText={`${values.motivation.trim().length} / 25 min`}
                      error={errors.motivation}
                    />
                  </div>

                  {/* Ink Line 5: Relevant Experience (Optional) */}
                  <div data-ink-line>
                    <FormInput
                      id="charter-experience"
                      name="experience"
                      label="Relevant Experience"
                      as="textarea"
                      rows={2}
                      required={false}
                      value={values.experience}
                      onChange={handleChange}
                      onFocus={() =>
                        handleFieldFocus("experience", values.experience)
                      }
                      onBlur={handleBlur}
                      placeholder="Any prior projects or coursework (optional)..."
                      helpText={`${values.experience.trim().length} / 600`}
                      error={errors.experience}
                    />
                  </div>

                  {/* Ink Line 6: Reset & Wax Seal Stamp Submit */}
                  <div
                    data-ink-line
                    className="flex flex-col-reverse gap-3 border-t border-mint/15 pt-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-white/10"
                      >
                        Reset / Clear
                      </button>
                      <button
                        type="button"
                        onClick={triggerRollUpClose}
                        className="rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-cream/70 transition-colors hover:text-white"
                      >
                        Roll Up (Esc)
                      </button>
                    </div>

                    <button
                      type="submit"
                      onMouseEnter={() => {
                        wakePip();
                        setPipHoverSubmit(true);
                      }}
                      onMouseLeave={() => setPipHoverSubmit(false)}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-mint via-emerald-300 to-amber-200 px-5 py-2.5 text-xs font-extrabold tracking-wide text-ink-deep shadow-lg shadow-mint/20 transition-all hover:-translate-y-0.5 hover:shadow-mint/35 sm:text-sm"
                    >
                      <span>Stamp Wax Seal & Enroll</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        ✦
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Dropping Scroll Roller */}
          <div ref={bottomRollerRef}>
            <ScrollRoller position="bottom" />
          </div>

          <p className="mt-3 text-center font-mono text-[11px] tracking-wider text-cream/55">
            Click outside the charter or press Esc to roll it back up
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default UnfurlEnrollmentModal;
