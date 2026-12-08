import { useMemo } from "react";
import { makeCrumple, seedFrom } from "../utils/paper";

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const MOVE =
  "left 0.6s " + EASE + ", top 0.6s " + EASE + ", width 0.6s " + EASE;

// One crumpled ball sitting in the bucket. When its notice is opened the ball
// lifts out (its sheet unfolds in the reading area); when the notice is closed
// again the ball drops back into the bucket.
function PaperBall({ notice, open, index, place, onOpen }) {
  const seed = seedFrom(notice.id);
  const crumple = useMemo(() => makeCrumple(seed), [seed]);
  const spin = (seed * 53) % 360;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-expanded={open}
      aria-label={"Open notice: " + notice.title}
      tabIndex={open ? -1 : 0}
      className="group absolute z-0 rounded-full outline-offset-4 hover:z-20 focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-mint"
      style={{
        left: place.left,
        top: place.top,
        width: place.width,
        aspectRatio: "1 / 1",
        pointerEvents: open ? "none" : "auto",
        opacity: open ? 0 : 1,
        transform: open
          ? "translate(-50%, -50%) translateY(-75%) scale(1.35) rotate(25deg)"
          : "translate(-50%, -50%)",
        transition: open
          ? "transform 0.55s " + EASE + ", opacity 0.3s ease, " + MOVE
          : "transform 0.85s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s, opacity 0.3s ease 0.3s, " + MOVE,
        animation:
          "ball-drop 0.8s cubic-bezier(0.34, 1.4, 0.5, 1) " + index * 70 + "ms backwards",
      }}
    >
      <span
        className="block h-full w-full transition duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:rotate-6"
        style={{ transform: "rotate(" + spin + "deg)" }}
      >
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full drop-shadow-[0_10px_8px_rgba(0,0,0,0.3)]"
          aria-hidden="true"
        >
          <polygon points={crumple.outline} fill="#cfd2d8" />
          {crumple.facets.map((facet, i) => (
            <polygon
              key={i}
              points={facet.points}
              fill={facet.fill}
              stroke="rgba(60,66,82,0.3)"
              strokeWidth="0.4"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      </span>

      {/* The title, shown on hover or keyboard focus */}
      <span className="pointer-events-none absolute -top-9 left-1/2 w-max max-w-[11rem] -translate-x-1/2 truncate rounded-full bg-ink-deep px-3 py-1 text-xs font-medium text-white opacity-0 shadow-lg ring-1 ring-white/10 transition group-hover:opacity-100 group-focus-visible:opacity-100">
        {notice.title}
      </span>
    </button>
  );
}

export default PaperBall;
