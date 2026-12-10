import { useMemo, useState } from "react";
import Icon from "./Icon";
import { makeCreases, seedFrom } from "../utils/paper";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const BALL_CLIP =
  "polygon(50% 8%, 74% 14%, 90% 32%, 92% 54%, 84% 78%, 64% 92%, 40% 91%, 18% 79%, 9% 56%, 12% 31%, 28% 14%, 42% 9%)";
const SHEET_CLIP =
  "polygon(0% 0%, 33% 0%, 66% 0%, 100% 0%, 100% 33%, 100% 66%, 100% 100%, 66% 100%, 33% 100%, 0% 100%, 0% 66%, 0% 33%)";

const statusStyles = {
  Published:
    "border border-emerald-700/20 bg-emerald-500/10 text-emerald-900",
  Important:
    "border border-amber-700/25 bg-amber-500/15 text-amber-950",
  Closed:
    "border border-stone-500/20 bg-stone-500/10 text-stone-700",
};

const navButton =
  "grid h-9 w-9 place-items-center rounded-full border border-[#5c4828]/20 bg-white/55 text-[#261f16] shadow-2xs transition hover:border-[#8c6b32]/45 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white/55";

// The flattened luxury stationery notice. All sheets stack in place; only the
// active one unfolds with realistic cotton-paper creases and letter folds.
function PaperSheet({ notice, open, index, total, onClose, onPrev, onNext }) {
  const [expanded, setExpanded] = useState(false);

  const seed = seedFrom(notice.id);
  const creases = useMemo(() => makeCreases(seed), [seed]);
  const tilt = (((seed * 37) % 7) - 3) * 0.55;
  const fiberId = `sheet-fiber-${seed}`;

  const longDate = new Date(notice.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="w-full max-w-md justify-self-center drop-shadow-[0_22px_28px_rgba(32,22,8,0.22)] [grid-area:1/1]"
      inert={!open}
      aria-hidden={!open}
      style={{
        pointerEvents: open ? "auto" : "none",
        opacity: open ? 1 : 0,
        transform: open
          ? "rotate(" + tilt + "deg)"
          : "rotate(" + (tilt + 14) + "deg) scale(0.6)",
        transition:
          "opacity 0.35s ease " +
          (open ? "0.1s" : "0.5s") +
          ", transform 0.9s " +
          EASE,
      }}
    >
      <article
        className="relative overflow-hidden rounded-xs bg-linear-to-br from-[#fffdf8] via-[#faf4e8] to-[#efe5d1] text-[#241e16] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_0_0_1px_rgba(154,124,72,0.24)]"
        style={{
          clipPath: open ? SHEET_CLIP : BALL_CLIP,
          transition: "clip-path 0.9s " + EASE,
        }}
      >
        {/* Subtle fine-line gold-ink stationery border inset */}
        <div className="pointer-events-none absolute inset-2.5 border border-[#9c7b3e]/20" />
        <div className="pointer-events-none absolute inset-3.5 border border-[#9c7b3e]/10" />

        {/* Subtle debossed YSSE monogram watermark in top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-3 -top-3 select-none font-display text-6xl font-bold tracking-widest text-[#8c6c34]/[0.055]"
        >
          YSSE
        </div>

        {/* Cotton paper grain + organic crumple creases + tri-fold letter lines */}
        <svg
          viewBox="0 0 100 130"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{
            opacity: open ? 0.72 : 1,
            transition: "opacity 1.2s ease",
          }}
          aria-hidden="true"
        >
          <defs>
            <filter id={fiberId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.9"
                numOctaves="2"
                seed={seed % 97}
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.42
                        0 0 0 0 0.34
                        0 0 0 0 0.22
                        0 0 0 0.045 0"
              />
            </filter>
          </defs>

          {/* Organic micro-crumple facets */}
          {creases.map((cell, i) => (
            <polygon key={i} points={cell.points} fill={cell.fill} />
          ))}

          {/* Tri-fold letter crease bands */}
          {[43.3, 86.6].map((y) => (
            <g key={y}>
              <line
                x1="0"
                y1={y - 0.5}
                x2="100"
                y2={y - 0.5}
                stroke="rgba(95,72,36,0.14)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="0"
                y1={y + 0.6}
                x2="100"
                y2={y + 0.6}
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}

          {/* Fine cotton rag texture */}
          <rect x="0" y="0" width="100" height="130" filter={`url(#${fiberId})`} />
        </svg>

        <div className="relative flex flex-col items-start gap-3.5 p-7 sm:p-8">
          <div className="flex w-full items-center justify-between gap-3 border-b border-[#8c6c34]/15 pb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8c6c34]/25 bg-[#8c6c34]/[0.07] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#523d1b]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9b742c]" />
              {notice.category}
            </span>
            <span className="text-xs font-medium italic tracking-wide text-[#6b5d47]">
              {longDate}
            </span>
          </div>

          <h3 className="font-display text-xl leading-snug text-[#1c1710] sm:text-2xl">
            {notice.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#463d30] sm:text-[15px]">
            {notice.description}
          </p>

          {expanded && (
            <p className="w-full rounded-lg border border-[#8c6c34]/15 bg-[#8c6c34]/[0.05] p-3.5 text-sm italic leading-relaxed text-[#463d30]">
              Sample content: the full official bulletin details, schedule
              guidelines, and coordinator contact notes would appear here.
            </p>
          )}

          <div className="mt-1 flex w-full flex-wrap items-center justify-between gap-3">
            {notice.status && (
              <span
                className={
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold " +
                  (statusStyles[notice.status] || statusStyles.Published)
                }
              >
                {notice.status}
              </span>
            )}
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="ml-auto rounded-full bg-[#1f1911] px-4.5 py-2 text-xs font-semibold tracking-wide text-[#fdf8ee] shadow-sm transition hover:bg-[#382e20]"
            >
              {expanded ? "Show Less" : "Read More"}
            </button>
          </div>

          <div className="mt-1 flex w-full items-center justify-between gap-2 border-t border-[#8c6c34]/15 pt-3.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onPrev}
                disabled={!onPrev}
                aria-label="Previous notice"
                className={navButton}
              >
                <Icon name="arrow-left" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!onNext}
                aria-label="Next notice"
                className={navButton}
              >
                <Icon name="arrow-right" className="h-4 w-4" />
              </button>
              <span className="ml-1.5 text-xs font-medium text-[#6b5d47]">
                {index + 1} of {total}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5c4828]/25 bg-white/55 px-4 py-2 text-xs font-semibold text-[#241e16] transition hover:border-[#8c6b32]/45 hover:bg-white/90"
            >
              <Icon name="x" className="h-3.5 w-3.5" />
              Crumple
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default PaperSheet;
