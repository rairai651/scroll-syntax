import { useMemo, useState } from "react";
import Icon from "./Icon";
import { makeCreases, seedFrom } from "../utils/paper";

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

// Both shapes have 12 points, so the browser can animate from one to the other:
// the crumpled outline grows out into the flat sheet (and back again).
const BALL_CLIP =
  "polygon(" +
  Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return (
      (50 + Math.cos(a) * 15).toFixed(1) +
      "% " +
      (50 + Math.sin(a) * 13).toFixed(1) +
      "%"
    );
  }).join(", ") +
  ")";

const SHEET_CLIP =
  "polygon(0% 0%, 33% 0%, 66% 0%, 100% 0%, 100% 33%, 100% 66%, 100% 100%, 66% 100%, 33% 100%, 0% 100%, 0% 66%, 0% 33%)";

const statusStyles = {
  Published: "bg-emerald-100 text-emerald-800",
  Important: "bg-amber-100 text-amber-800",
  Closed: "bg-slate-200 text-slate-700",
};

const navButton =
  "grid h-9 w-9 place-items-center rounded-full border border-[#1f1b16]/20 text-[#1f1b16] transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent";

// The flattened notice. All sheets are stacked in the same spot; only the
// open one is smoothed out, the others stay crumpled up (and hidden).
function PaperSheet({ notice, open, index, total, onClose, onPrev, onNext }) {
  const [expanded, setExpanded] = useState(false);

  const seed = seedFrom(notice.id);
  const creases = useMemo(() => makeCreases(seed), [seed]);
  const tilt = (((seed * 37) % 7) - 3) * 0.6;

  const longDate = new Date(notice.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="w-full max-w-sm justify-self-center drop-shadow-[0_16px_16px_rgba(0,0,0,0.22)] [grid-area:1/1]"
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
        className="relative overflow-hidden bg-linear-to-br from-[#fffdf8] to-[#f0e9da] text-[#2a2620]"
        style={{
          clipPath: open ? SHEET_CLIP : BALL_CLIP,
          transition: "clip-path 0.9s " + EASE,
        }}
      >
        {/* Faint creases that settle as the paper opens */}
        <svg
          viewBox="0 0 100 130"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{
            opacity: open ? 0.6 : 1,
            transition: "opacity 1.2s ease",
          }}
          aria-hidden="true"
        >
          {creases.map((cell, i) => (
            <polygon key={i} points={cell.points} fill={cell.fill} />
          ))}
          {[43.3, 86.6].map((y) => (
            <g key={y}>
              <line
                x1="0"
                y1={y}
                x2="100"
                y2={y}
                stroke="rgba(70,55,30,0.16)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="0"
                y1={y + 0.9}
                x2="100"
                y2={y + 0.9}
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </svg>

        <div className="relative flex flex-col items-start gap-3 p-6">
          <div className="flex w-full items-start justify-between gap-3">
            <span className="inline-flex items-center rounded-full bg-black/5 px-3 py-1 text-xs font-semibold tracking-wide text-[#2a2620] ring-1 ring-black/10">
              {notice.category}
            </span>
            <span className="text-sm italic text-[#6a6254]">{longDate}</span>
          </div>

          <h3 className="font-display text-xl leading-snug text-[#1f1b16]">
            {notice.title}
          </h3>
          <p className="text-[#4a4338]">{notice.description}</p>

          {expanded && (
            <p className="rounded-lg bg-black/5 p-3 text-sm italic text-[#4a4338]">
              Sample content: the full notice text would appear here.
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
              className="ml-auto rounded-full bg-[#1f1b16] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#3a342b]"
            >
              {expanded ? "Show Less" : "Read More"}
            </button>
          </div>

          <div className="flex w-full items-center justify-between gap-2 border-t border-black/10 pt-3">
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
              <span className="ml-1 text-xs text-[#6a6254]">
                {index + 1} of {total}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1f1b16]/20 px-4 py-2 text-sm font-semibold text-[#1f1b16] transition hover:bg-black/5"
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
