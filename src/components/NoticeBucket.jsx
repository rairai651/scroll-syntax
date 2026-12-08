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

  const d = Math.min(0.84 / base, 0.24); // distance between ball centres
  const s = d * 1.14; // ball size (they overlap a little)

  const rows = [];
  let remaining = count;
  for (let k = base; k >= 1 && remaining > 0; k--) {
    const n = Math.min(k, remaining);
    rows.push(n);
    remaining -= n;
  }

  const rowStep = d * 0.8;
  const bottomCenterY = 0.1 + s / 2 + (rows.length - 1) * rowStep;
  const rimY = bottomCenterY + s * 0.15; // the rim hides the lower part of the bottom row
  const bucketHeight = 0.42;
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

// A bucket full of crumpled notices. Click one and it lifts out and unfolds in
// the reading area. Open another and the first one crumples back into the bucket.
function NoticeBucket({ notices }) {
  // undefined = nothing chosen yet (the first notice starts open), null = all closed
  const [activeId, setActiveId] = useState(undefined);
  const readerRef = useRef(null);

  // Calculated, not stored: if the open notice is filtered out, all stay closed
  const openId =
    activeId === undefined
      ? notices[0]?.id
      : notices.some((notice) => notice.id === activeId)
        ? activeId
        : null;

  const layout = heapLayout(notices.length);

  function openNotice(id) {
    setActiveId(id);
    // On small screens the reader is below the bucket, so bring it into view
    if (window.matchMedia("(max-width: 1023px)").matches && readerRef.current) {
      readerRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-b from-[#efeae0] to-[#d8d1c3] p-4 shadow-inner ring-1 ring-black/5 sm:p-8 dark:from-[#18282e] dark:to-[#0c181d] dark:ring-white/10">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(60,50,30,0.12)_1px,transparent_1px)] [background-size:22px_22px] dark:opacity-30 dark:[background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-white/50 to-transparent dark:from-white/5" />

      <div className="relative grid items-center gap-10 lg:grid-cols-5">
        {/* The bucket */}
        <div className="lg:col-span-2">
          <Reveal variant="zoom">
            <div
              className="relative mx-auto w-full max-w-md"
              style={{ aspectRatio: "1 / " + layout.ratio.toFixed(3) }}
            >
              <div className="pointer-events-none absolute inset-x-[8%] bottom-0 h-[5%] rounded-[50%] bg-black/25 blur-md" />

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

              {/* The front of the bucket, over the lower balls */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute z-10"
                style={{
                  left: "5%",
                  width: "90%",
                  top: layout.rimTop * 100 + "%",
                  height: layout.rimHeight * 100 + "%",
                }}
                aria-hidden="true"
              >
                <path
                  d="M2 10 L98 10 L86 100 L14 100 Z"
                  className="fill-[#8f979e] dark:fill-[#34424a]"
                />
                {[22, 36, 50, 64, 78].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="14"
                    x2={14 + (x / 100) * 72}
                    y2="100"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                <rect
                  x="0"
                  y="0"
                  width="100"
                  height="14"
                  rx="6"
                  className="fill-[#aab1b7] dark:fill-[#46565f]"
                />
                <rect x="0" y="11" width="100" height="3" className="fill-black/15" />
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
