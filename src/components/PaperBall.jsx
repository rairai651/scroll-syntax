import { useMemo } from "react";
import { makeCrumple, seedFrom } from "../utils/paper";

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const MOVE =
  "left 0.6s " + EASE + ", top 0.6s " + EASE + ", width 0.6s " + EASE;

// One crumpled cotton-paper ball sitting in the bucket. When its notice is
// opened the ball lifts out and unfolds; when closed it drops back in.
function PaperBall({ notice, open, index, place, onOpen }) {
  const seed = seedFrom(notice.id);
  const crumple = useMemo(() => makeCrumple(seed), [seed]);
  const spin = (seed * 53) % 360;
  const shadeId = `cotton-shade-${seed}`;
  const grainId = `cotton-grain-${seed}`;
  const clipId = `cotton-clip-${seed}`;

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
          className="h-full w-full drop-shadow-[0_12px_10px_rgba(32,24,12,0.34)]"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={clipId}>
              <polygon points={crumple.outline} />
            </clipPath>

            {/* Spherical ambient occlusion + warm key light */}
            <radialGradient id={shadeId} cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#fffdf9" stopOpacity="0.4" />
              <stop offset="52%" stopColor="#efe9dc" stopOpacity="0.08" />
              <stop offset="85%" stopColor="#7c705d" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#3d3427" stopOpacity="0.48" />
            </radialGradient>

            {/* Fine cotton-fiber micro texture */}
            <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                seed={seed % 99}
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.35
                        0 0 0 0 0.30
                        0 0 0 0 0.22
                        0 0 0 0.09 0"
              />
            </filter>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            {/* Base warm archival cotton paper */}
            <polygon points={crumple.outline} fill="#f4efe4" />

            {/* Dense micro-folded facets */}
            {crumple.facets.map((facet, i) => (
              <polygon
                key={i}
                points={facet.points}
                fill={facet.fill}
                stroke="rgba(96,82,60,0.14)"
                strokeWidth="0.25"
                strokeLinejoin="round"
              />
            ))}

            {/* Deep pinched crease shadows */}
            {crumple.creases.map((c, i) => (
              <line
                key={`c-${i}`}
                x1={c.x1}
                y1={c.y1}
                x2={c.x2}
                y2={c.y2}
                stroke="#4a3e2c"
                strokeWidth="0.65"
                strokeLinecap="round"
                opacity={c.opacity}
              />
            ))}

            {/* Crisp raised paper fold highlights */}
            {crumple.highlights.map((h, i) => (
              <line
                key={`h-${i}`}
                x1={h.x1}
                y1={h.y1}
                x2={h.x2}
                y2={h.y2}
                stroke="#ffffff"
                strokeWidth="0.7"
                strokeLinecap="round"
                opacity={h.opacity}
              />
            ))}

            {/* Organic cotton fiber texture overlay */}
            <rect
              x="0"
              y="0"
              width="100"
              height="100"
              filter={`url(#${grainId})`}
            />

            {/* 3D volume shading */}
            <polygon
              points={crumple.outline}
              fill={`url(#${shadeId})`}
              style={{ mixBlendMode: "multiply" }}
            />
          </g>

          {/* Subtle illuminated paper rim edge */}
          <polygon
            points={crumple.outline}
            fill="none"
            stroke="rgba(255,252,244,0.75)"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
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
