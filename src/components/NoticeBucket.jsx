import { useRef, useState } from "react";
import PaperBall from "./PaperBall";
import PaperSheet from "./PaperSheet";
import Reveal from "./Reveal";

// Works out where each ball sits in the heap on top of the bucket.
// Sizes are fractions of the bucket's width.
function heapLayout(count) {
  if (count === 0) return { positions: [], ratio: 1, rimTop: 0, rimHeight: 0 };

  // Smallest triangle (rows of base, base-1, ... 1) that holds every ball
  let base = 1;
  while ((base * (base + 1)) / 2 < count) base++;

  const d = Math.min(0.82 / base, 0.23); // distance between ball centres
  const s = d * 1.15; // ball size (they overlap naturally)

  const rows = [];
  let remaining = count;
  for (let k = base; k >= 1 && remaining > 0; k--) {
    const n = Math.min(k, remaining);
    rows.push(n);
    remaining -= n;
  }

  const rowStep = d * 0.79;
  const bottomCenterY = 0.1 + s / 2 + (rows.length - 1) * rowStep;
  const rimY = bottomCenterY + s * 0.14; // the rim hides the lower part of the bottom row
  const bucketHeight = 0.45;
  const ratio = rimY + bucketHeight + 0.05; // container height, as a fraction of its width

  const bottomUp = [];
  rows.forEach((n, r) => {
    const y = bottomCenterY - r * rowStep;
    for (let j = 0; j < n; j++) {
      bottomUp.push({ x: 0.5 + (j - (n - 1) / 2) * d, y });
    }
  });

  // The newest notice (first in the list) sits on top of the heap
  const positions = bottomUp.reverse().map(({ x, y }) => ({
    left: x * 100 + "%",
    top: (y / ratio) * 100 + "%",
    width: s * 100 + "%",
  }));

  return {
    positions,
    ratio,
    rimTop: rimY / ratio,
    rimHeight: bucketHeight / ratio,
  };
}

// A luxury brushed-gold bucket full of crumpled notices. Click one and it lifts
// out and unfolds in the reading area.
function NoticeBucket({ notices }) {
  const [activeId, setActiveId] = useState(undefined);
  const readerRef = useRef(null);

  const openId =
    activeId === undefined
      ? notices[0]?.id
      : notices.some((notice) => notice.id === activeId)
        ? activeId
        : null;

  const layout = heapLayout(notices.length);

  function openNotice(id) {
    setActiveId(id);
    if (window.matchMedia("(max-width: 1023px)").matches && readerRef.current) {
      readerRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-b from-[#f3efe6] to-[#e2dacb] p-4 shadow-inner ring-1 ring-black/5 sm:p-8 dark:from-[#18282e] dark:to-[#0c181d] dark:ring-white/10">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(60,50,30,0.12)_1px,transparent_1px)] [background-size:22px_22px] dark:opacity-30 dark:[background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-white/50 to-transparent dark:from-white/5" />

      <div className="relative grid items-center gap-10 lg:grid-cols-5">
        {/* The Luxury Gold & Leather Bucket */}
        <div className="lg:col-span-2">
          <Reveal variant="zoom">
            <div
              className="relative mx-auto w-full max-w-md"
              style={{ aspectRatio: "1 / " + layout.ratio.toFixed(3) }}
            >
              {/* Soft grounded studio shadow beneath the bucket */}
              <div className="pointer-events-none absolute inset-x-[13%] bottom-[1%] h-[5.5%] rounded-[50%] bg-[#2a1f10]/35 blur-md" />
              <div className="pointer-events-none absolute inset-x-[18%] bottom-[2.2%] h-[2.5%] rounded-[50%] bg-[#1a1309]/45 blur-[2px]" />

              {notices.map((notice, i) => (
                <PaperBall
                  key={notice.id}
                  notice={notice}
                  index={i}
                  place={layout.positions[i]}
                  open={notice.id === openId}
                  onOpen={() => openNotice(notice.id)}
                />
              ))}

              {/* Photorealistic Brushed-Gold Fluted Luxury Bucket */}
              <svg
                viewBox="0 0 240 126"
                className="pointer-events-none absolute z-10 overflow-visible drop-shadow-[0_12px_16px_rgba(32,22,8,0.22)]"
                style={{
                  left: "2%",
                  width: "96%",
                  top: layout.rimTop * 100 + "%",
                  height: layout.rimHeight * 100 + "%",
                }}
                aria-hidden="true"
              >
                <defs>
                  {/* Cylindrical brushed champagne gold body gradient */}
                  <linearGradient id="luxGoldBody" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8d6826" />
                    <stop offset="12%" stopColor="#c7a254" />
                    <stop offset="28%" stopColor="#f3e1ab" />
                    <stop offset="44%" stopColor="#d9b76a" />
                    <stop offset="62%" stopColor="#b98f3f" />
                    <stop offset="80%" stopColor="#ebd394" />
                    <stop offset="92%" stopColor="#b08637" />
                    <stop offset="100%" stopColor="#7a571c" />
                  </linearGradient>

                  {/* Rolled rim metallic highlight */}
                  <linearGradient id="luxGoldRim" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7d5b1f" />
                    <stop offset="18%" stopColor="#e8d192" />
                    <stop offset="35%" stopColor="#fff3cb" />
                    <stop offset="55%" stopColor="#caa252" />
                    <stop offset="78%" stopColor="#f2de9f" />
                    <stop offset="100%" stopColor="#745218" />
                  </linearGradient>

                  {/* Dark upper shadow cast by the rolled rim */}
                  <linearGradient id="rimCastShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2c1d06" stopOpacity="0.58" />
                    <stop offset="45%" stopColor="#4a330e" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#4a330e" stopOpacity="0" />
                  </linearGradient>

                  {/* Rich cognac saddle leather gradient */}
                  <linearGradient id="cognacLeather" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#9c542b" />
                    <stop offset="35%" stopColor="#7a3b18" />
                    <stop offset="75%" stopColor="#57260c" />
                    <stop offset="100%" stopColor="#3c1806" />
                  </linearGradient>

                  {/* Clip path for vertical fluted ribbing */}
                  <clipPath id="fluteClip">
                    <path d="M 23 42 L 217 42 L 198 106 Q 120 116 42 106 Z" />
                  </clipPath>
                </defs>

                {/* Main tapered brass body */}
                <path
                  d="M 16 12 L 224 12 L 198 106 Q 120 116 42 106 Z"
                  fill="url(#luxGoldBody)"
                />

                {/* Inner shadow directly beneath the top rim */}
                <path
                  d="M 16 12 L 224 12 L 220 26 L 20 26 Z"
                  fill="url(#rimCastShadow)"
                />

                {/* Vertical luxury fluted ridges on lower two-thirds */}
                <g clipPath="url(#fluteClip)">
                  {Array.from({ length: 34 }).map((_, idx) => {
                    const topX = 22 + idx * 5.8;
                    const botX = 40 + idx * 4.7;
                    return (
                      <g key={idx}>
                        <line
                          x1={topX}
                          y1="42"
                          x2={botX}
                          y2="112"
                          stroke="rgba(68,45,10,0.28)"
                          strokeWidth="1.6"
                        />
                        <line
                          x1={topX + 1.5}
                          y1="42"
                          x2={botX + 1.3}
                          y2="112"
                          stroke="rgba(255,246,214,0.34)"
                          strokeWidth="1.1"
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Upper & lower beaded trim bands */}
                <path
                  d="M 21 38 Q 120 45 219 38"
                  fill="none"
                  stroke="#5e4112"
                  strokeWidth="1.5"
                  opacity="0.65"
                />
                <path
                  d="M 22 41 Q 120 48 218 41"
                  fill="none"
                  stroke="#fff2c6"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                  opacity="0.75"
                />
                <path
                  d="M 41 103 Q 120 113 199 103"
                  fill="none"
                  stroke="#5e4112"
                  strokeWidth="1.5"
                  opacity="0.65"
                />

                {/* Base foot ring */}
                <path
                  d="M 42 106 Q 120 116 198 106 L 195 113 Q 120 123 45 113 Z"
                  fill="url(#luxGoldRim)"
                />

                {/* Central embossed hexagonal crest emblem */}
                <g transform="translate(120, 27)">
                  <polygon
                    points="0,-9 8,-4.5 8,4.5 0,9 -8,4.5 -8,-4.5"
                    fill="url(#luxGoldRim)"
                    stroke="#6b4b16"
                    strokeWidth="1"
                  />
                  <polygon
                    points="0,-6 5.2,-3 5.2,3 0,6 -5.2,3 -5.2,-3"
                    fill="none"
                    stroke="#7a561b"
                    strokeWidth="0.7"
                  />
                  <circle cx="0" cy="0" r="2" fill="#7a561b" opacity="0.75" />
                </g>

                {/* Rolled top lip / rim */}
                <path
                  d="M 10 8 Q 120 16 230 8 Q 232 14 226 16 Q 120 24 14 16 Q 8 14 10 8 Z"
                  fill="url(#luxGoldRim)"
                />
                <path
                  d="M 12 9 Q 120 17 228 9"
                  fill="none"
                  stroke="rgba(255,250,230,0.75)"
                  strokeWidth="1"
                />

                {/* Left & right cast-brass handle ear lugs */}
                <g>
                  <ellipse cx="14" cy="24" rx="5.5" ry="7.5" fill="url(#luxGoldRim)" stroke="#684814" strokeWidth="0.8" />
                  <circle cx="14" cy="24" r="2.3" fill="#4f350b" />
                  <ellipse cx="226" cy="24" rx="5.5" ry="7.5" fill="url(#luxGoldRim)" stroke="#684814" strokeWidth="0.8" />
                  <circle cx="226" cy="24" r="2.3" fill="#4f350b" />
                </g>

                {/* Curved brass bail wire + stitched cognac leather handle */}
                <g>
                  {/* Drop shadow of handle onto bucket front */}
                  <path
                    d="M 14 27 C 24 88, 216 88, 226 27"
                    fill="none"
                    stroke="rgba(35,20,5,0.32)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Solid brass wire bail */}
                  <path
                    d="M 14 24 C 24 84, 216 84, 226 24"
                    fill="none"
                    stroke="url(#luxGoldRim)"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  {/* Brass end ferrules */}
                  <rect x="74" y="61" width="7" height="11" rx="2" transform="rotate(8 74 61)" fill="url(#luxGoldRim)" stroke="#5c3f10" strokeWidth="0.6" />
                  <rect x="159" y="62" width="7" height="11" rx="2" transform="rotate(-8 159 62)" fill="url(#luxGoldRim)" stroke="#5c3f10" strokeWidth="0.6" />
                  {/* Hand-stitched leather grip */}
                  <path
                    d="M 80 67 Q 120 75 160 67"
                    fill="none"
                    stroke="url(#cognacLeather)"
                    strokeWidth="11.5"
                    strokeLinecap="round"
                  />
                  {/* Cream saddle stitching along leather grip */}
                  <path
                    d="M 83 64 Q 120 71.5 157 64"
                    fill="none"
                    stroke="#e7c697"
                    strokeWidth="0.85"
                    strokeDasharray="2.2 2"
                    opacity="0.85"
                  />
                  <path
                    d="M 83 70 Q 120 77.5 157 70"
                    fill="none"
                    stroke="#e7c697"
                    strokeWidth="0.85"
                    strokeDasharray="2.2 2"
                    opacity="0.85"
                  />
                </g>
              </svg>
            </div>

            <p className="mt-4 text-center text-sm text-[#6d655a] dark:text-cream/60">
              {notices.length} {notices.length === 1 ? "note" : "notes"} in the
              bucket. Tap one to read it.
            </p>
          </Reveal>
        </div>

        {/* The reading area: every sheet is stacked here, one is open */}
        <div ref={readerRef} className="lg:col-span-3">
          <div className="grid place-items-center py-2">
            {notices.map((notice, i) => (
              <PaperSheet
                key={notice.id}
                notice={notice}
                open={notice.id === openId}
                index={i}
                total={notices.length}
                onClose={() => setActiveId(null)}
                onPrev={i > 0 ? () => openNotice(notices[i - 1].id) : undefined}
                onNext={
                  i < notices.length - 1
                    ? () => openNotice(notices[i + 1].id)
                    : undefined
                }
              />
            ))}

            <div
              className="pointer-events-none text-center text-[#6d655a] transition-opacity duration-500 [grid-area:1/1] dark:text-cream/60"
              style={{
                opacity: openId === null ? 1 : 0,
                transitionDelay: openId === null ? "0.6s" : "0s",
              }}
            >
              <p className="font-display text-xl">Nothing unfolded</p>
              <p className="mt-1 text-sm">Pick a crumpled note from the bucket.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoticeBucket;
