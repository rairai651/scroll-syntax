import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import SplitText from "./SplitText";

const DEFAULT_SLIDES = [
  {
    id: "course-1",
    word: "Cobalt",
    badge: "TECHNOLOGY",
    subtitle: "Web Development Fundamentals",
    meta: "8 Weeks · Beginner",
    detailsPath: "/courses/course-1",
    colorFrom: "#1e40af",
    colorVia: "#172554",
    colorTo: "#090f26",
    accent: "#93c5fd",
    glow: "rgba(96, 165, 250, 0.28)",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
  },
];

function StackSlider({ slides = DEFAULT_SLIDES, onEnrollSlide }) {
  const items = slides.length ? slides : DEFAULT_SLIDES;
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionId, setTransitionId] = useState(0);
  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef(null);

  const slidesSignature = items.map((s) => s.id).join("|");
  useEffect(() => {
    setActiveIndex(0);
    setTransitionId((id) => id + 1);
  }, [slidesSignature]);

  const count = items.length;
  const safeIndex = activeIndex < count ? activeIndex : 0;
  const current = items[safeIndex];

  const goTo = (nextIdx) => {
    if (count <= 1) return;
    const normalized = ((nextIdx % count) + count) % count;
    if (normalized === safeIndex) return;
    setActiveIndex(normalized);
    setTransitionId((id) => id + 1);
  };

  const handleNext = () => goTo(safeIndex + 1);
  const handlePrev = () => goTo(safeIndex - 1);

  const handleWheel = (e) => {
    if (count <= 1 || Math.abs(e.deltaY) < 18) return;
    e.preventDefault();
    const now = Date.now();
    if (now - wheelLockRef.current < 480) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0) handleNext();
    else handlePrev();
  };

  const handleTouchStart = (e) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e) => {
    if (count <= 1 || touchStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const delta = touchStartYRef.current - endY;
    touchStartYRef.current = null;
    if (Math.abs(delta) < 32) return;
    if (delta > 0) handleNext();
    else handlePrev();
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      handlePrev();
    }
  };

  const getRelativeOffset = (idx) => {
    if (count === 1) return 0;
    let diff = idx - safeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <section
      aria-label="Course tracks stack slider"
      tabIndex={0}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] outline-none focus-visible:ring-2 focus-visible:ring-mint"
    >
      {/* Cross-fading full-frame colour washes */}
      {items.map((slide, idx) => (
        <div
          key={slide.id || idx}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out"
          style={{
            opacity: idx === safeIndex ? 1 : 0,
            background: `radial-gradient(circle at 20% 22%, ${slide.colorFrom} 0%, ${slide.colorVia} 46%, ${slide.colorTo} 100%)`,
          }}
        />
      ))}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,transparent_32%,rgba(4,12,18,0.48)_100%)]"
      />

      <div className="relative z-10 grid min-h-[460px] grid-cols-1 items-center gap-8 px-6 py-9 sm:min-h-[500px] sm:px-10 lg:grid-cols-12 lg:px-14">
        {/* Left Column */}
        <div className="flex flex-col items-start justify-between gap-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95 backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-500"
              style={{
                backgroundColor: current.accent || "#61dca3",
                boxShadow: `0 0 10px ${current.accent || "#61dca3"}`,
              }}
            />
            {current.badge}
          </div>

          <div className="w-full space-y-2.5">
            <SplitText
              key={`word-${current.id}-${transitionId}`}
              tag="h2"
              text={current.word}
              className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.32)] sm:text-6xl lg:text-[4.5rem]"
              effect="rise"
              splitType="chars"
              delay={40}
              duration={0.95}
              staggerFrom="start"
              trigger="load"
              hoverEffect="lift"
              accentColor={current.accent || "#61dca3"}
              mask
              textAlign="left"
            />

            <div>
              <SplitText
                key={`sub-${current.id}-${transitionId}`}
                tag="p"
                text={current.subtitle}
                className="max-w-md text-base font-semibold leading-snug text-white/95 sm:text-lg"
                effect="rise"
                splitType="words"
                delay={35}
                duration={0.85}
                staggerFrom="start"
                trigger="load"
                mask
                textAlign="left"
              />
            </div>

            {current.description && (
              <p className="line-clamp-2 max-w-md text-sm leading-relaxed text-white/75">
                {current.description}
              </p>
            )}
            {current.meta && (
              <p
                className="text-xs font-medium tracking-wide transition-colors duration-500"
                style={{ color: current.accent || "#b8f5d0" }}
              >
                {current.meta}
              </p>
            )}
          </div>

          {/* Action Buttons: View Details + Enroll Now */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {current.detailsPath && (
              <Link
                to={current.detailsPath}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#061f27] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:brightness-105"
                style={{
                  backgroundColor: current.accent || "#b8f5d0",
                }}
              >
                View Details
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            )}

            {onEnrollSlide && current.course && (
              <button
                type="button"
                disabled={current.course.enrollmentStatus === "Closed"}
                onClick={() => onEnrollSlide(current.course)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {current.course.enrollmentStatus === "Closed"
                  ? "Enrollment Closed"
                  : "Enroll Now"}
              </button>
            )}
          </div>

          {/* Stack Navigation Controls */}
          <div className="flex items-center gap-3.5 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={count <= 1}
                onClick={handleNext}
                aria-label="Next course"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition duration-200 hover:scale-105 hover:border-white/60 hover:bg-white/15 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="arrow-down" className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={count <= 1}
                onClick={handlePrev}
                aria-label="Previous course"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition duration-200 hover:scale-105 hover:border-white/60 hover:bg-white/15 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="arrow-up" className="h-4 w-4" />
              </button>
            </div>

            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-white/75">
              {safeIndex + 1} / {count}
            </span>
          </div>
        </div>

        {/* Right Column: Rolling Vertical Card Stack */}
        <div className="relative flex h-[310px] items-center justify-center sm:h-[370px] lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full blur-3xl transition-colors duration-700"
            style={{ backgroundColor: current.glow || "rgba(97,220,163,0.25)" }}
          />

          {items.map((slide, idx) => {
            const offset = getRelativeOffset(idx);
            const abs = Math.abs(offset);
            const isVisible = abs <= 2;

            const translateY = offset * 172;
            const scale = offset === 0 ? 1 : abs === 1 ? 0.84 : 0.7;
            const blurPx = offset === 0 ? 0 : abs === 1 ? 14 : 24;
            const opacity = offset === 0 ? 1 : abs === 1 ? 0.65 : 0;

            return (
              <div
                key={slide.id || idx}
                onClick={() => {
                  if (offset > 0) handleNext();
                  else if (offset < 0) handlePrev();
                }}
                role="button"
                tabIndex={offset === 0 ? 0 : -1}
                aria-label={`${slide.word}: ${slide.subtitle}`}
                className={`absolute w-[86%] max-w-[400px] overflow-hidden rounded-2xl border border-white/25 bg-slate-950/75 shadow-[0_28px_60px_rgba(0,0,0,0.6)] will-change-transform ${
                  offset === 0 ? "z-20" : "z-10 cursor-pointer"
                }`}
                style={{
                  aspectRatio: "4 / 3",
                  opacity: isVisible ? opacity : 0,
                  pointerEvents: abs <= 1 ? "auto" : "none",
                  transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                  filter: `blur(${blurPx}px)`,
                  transition:
                    "transform 680ms cubic-bezier(0.22, 1, 0.36, 1), filter 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 580ms ease",
                }}
              >
                <img
                  src={slide.image}
                  alt={slide.subtitle}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="truncate font-semibold">{slide.subtitle}</span>
                  {slide.detailsPath && offset === 0 && (
                    <Link
                      to={slide.detailsPath}
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-[#061f27]"
                    >
                      Details →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StackSlider;
