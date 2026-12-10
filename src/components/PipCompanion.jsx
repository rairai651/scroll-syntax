import { useEffect, useMemo, useRef, useState } from "react";

const COLS = 17;
const ROWS = 9;

const PATTERNS = {
  idle: [
    "00000000000000000",
    "00011100000111000",
    "00111110001111100",
    "00111110001111100",
    "00111110001111100",
    "00111110001111100",
    "00011100000111000",
    "00000000000000000",
    "00000000000000000",
  ],
  blink: [
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
    "00111110001111100",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
  ],
  reading: [
    "00000000000000000",
    "00000000000000000",
    "00111110001111100",
    "00111110001111100",
    "00111110001111100",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
  ],
  happy: [
    "00000000000000000",
    "00000000000000000",
    "00011100000111000",
    "00110110001101100",
    "01100011011000110",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
  ],
  error: [
    "00000000000000000",
    "00100010001000100",
    "00010100000101000",
    "00001000000010000",
    "00010100000101000",
    "00100010001000100",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
  ],
  peek: [
    "00000000000000000",
    "00000000000111000",
    "00000000001111100",
    "00000000001111100",
    "00000000001111100",
    "00000000000111000",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
  ],
  stars: [
    "00000000000000000",
    "00001000000010000",
    "00111110001111100",
    "00011100000111000",
    "00111110001111100",
    "00100010001000100",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
  ],
  hearts: [
    "00000000000000000",
    "00110110001101100",
    "01111111011111110",
    "01111111011111110",
    "00111110001111100",
    "00011100000111000",
    "00001000000010000",
    "00000000000000000",
    "00000000000000000",
  ],
  sleepy: [
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
    "01100011011000110",
    "00111110001111100",
    "00000000000000000",
    "00000000000000000",
    "00000000000000000",
  ],
};

const RING_COORDS = [
  [0, 2], [0, 4], [0, 6], [0, 8], [0, 10], [0, 12], [0, 14],
  [2, 16], [4, 16], [6, 16],
  [8, 14], [8, 12], [8, 10], [8, 8], [8, 6], [8, 4], [8, 2],
  [6, 0], [4, 0], [2, 0],
];

function PipCompanion({
  mood = "idle",
  lookX = 0,
  lookY = 0,
  readProgress = 0,
  hopTick = 0,
  nodTick = 0,
  alertText = "",
}) {
  const [blinking, setBlinking] = useState(false);
  const [ringStep, setRingStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    if (mood !== "idle" && mood !== "reading") {
      setBlinking(false);
      return;
    }
    const schedule = () => {
      const wait = 2600 + Math.random() * 2200;
      timerRef.current = setTimeout(() => {
        setBlinking(true);
        setTimeout(() => {
          setBlinking(false);
          schedule();
        }, 140);
      }, wait);
    };
    schedule();
    return () => clearTimeout(timerRef.current);
  }, [mood, reducedMotion]);

  useEffect(() => {
    if (mood !== "loading" || reducedMotion) return;
    const id = setInterval(() => {
      setRingStep((s) => (s + 1) % RING_COORDS.length);
    }, 65);
    return () => clearInterval(id);
  }, [mood, reducedMotion]);

  const activePattern = useMemo(() => {
    if (reducedMotion) return PATTERNS.idle;
    if (blinking && (mood === "idle" || mood === "reading")) return PATTERNS.blink;
    return PATTERNS[mood] || PATTERNS.idle;
  }, [mood, blinking, reducedMotion]);

  const shiftX = useMemo(() => {
    if (reducedMotion || mood === "error" || mood === "hearts" || mood === "stars" || mood === "sleepy") {
      return 0;
    }
    if (mood === "reading") {
      return Math.round((readProgress - 0.5) * 3);
    }
    if (mood === "peek") return 0;
    return Math.max(-2, Math.min(2, Math.round(lookX * 2)));
  }, [mood, lookX, readProgress, reducedMotion]);

  const shiftY = useMemo(() => {
    if (reducedMotion || mood !== "idle") return 0;
    return Math.max(-1, Math.min(1, Math.round(lookY * 1.4)));
  }, [mood, lookY, reducedMotion]);

  const theme = useMemo(() => {
    if (mood === "error") {
      return {
        dot: "#ff5a5f",
        glow: "rgba(255, 90, 95, 0.85)",
        antenna: "#ff5a5f",
        antennaGlow: "0 0 12px rgba(255, 90, 95, 0.9)",
      };
    }
    if (mood === "stars" || mood === "loading" || mood === "happy") {
      return {
        dot: "#5eead4",
        glow: "rgba(94, 234, 212, 0.85)",
        antenna: "#34d399",
        antennaGlow: "0 0 12px rgba(52, 211, 153, 0.9)",
      };
    }
    if (mood === "hearts") {
      return {
        dot: "#fb7185",
        glow: "rgba(251, 113, 133, 0.9)",
        antenna: "#fb7185",
        antennaGlow: "0 0 14px rgba(251, 113, 133, 0.95)",
      };
    }
    if (mood === "sleepy") {
      return {
        dot: "#94a3b8",
        glow: "rgba(148, 163, 184, 0.4)",
        antenna: "#cbd5e1",
        antennaGlow: "none",
      };
    }
    return {
      dot: "#f8fafc",
      glow: "rgba(184, 245, 208, 0.85)",
      antenna: "#b8f5d0",
      antennaGlow: "0 0 10px rgba(184, 245, 208, 0.85)",
    };
  }, [mood]);

  const isCovering = mood === "peek";
  const headLeanDeg = reducedMotion ? 0 : Math.max(-6, Math.min(6, lookX * 5.5));
  const headYOffset =
    reducedMotion
      ? 0
      : mood === "sleepy"
        ? 9
        : mood === "peek"
          ? 5
          : mood === "stars"
            ? -5
            : 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-[63px] right-8 z-30 flex flex-col items-center select-none sm:right-12"
    >
      <style>{`
        @keyframes pip-shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          20% { transform: translateX(-6px) rotate(-4deg); }
          40% { transform: translateX(6px) rotate(4deg); }
          60% { transform: translateX(-4px) rotate(-2.5deg); }
          80% { transform: translateX(4px) rotate(2.5deg); }
        }
        @keyframes pip-hop {
          0% { transform: translateY(0) scale(1, 1); }
          35% { transform: translateY(-6px) scale(0.96, 1.05); }
          70% { transform: translateY(1px) scale(1.03, 0.97); }
          100% { transform: translateY(0) scale(1, 1); }
        }
        @keyframes pip-celebrate {
          0% { transform: translateY(0) scale(1, 1); }
          25% { transform: translateY(4px) scale(1.12, 0.88); }
          55% { transform: translateY(-16px) scale(0.92, 1.1); }
          80% { transform: translateY(2px) scale(1.05, 0.95); }
          100% { transform: translateY(0) scale(1, 1); }
        }
        @keyframes pip-nod {
          0%, 100% { transform: translateY(0); }
          35% { transform: translateY(5px); }
          70% { transform: translateY(-2px); }
        }
      `}</style>

      <div
        className={`mb-1.5 rounded-full border border-rose-400/40 bg-[#1a0b0e]/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-rose-200 shadow-lg backdrop-blur-md transition-all duration-300 ${
          alertText
            ? "translate-y-0 opacity-100 blur-0"
            : "translate-y-1 opacity-0 blur-[3px]"
        }`}
      >
        {alertText || "Add the domain"}
      </div>

      <div
        key={`${mood === "hearts" ? "win" : mood === "error" ? "err" : "base"}-${hopTick}-${nodTick}`}
        style={{
          animation: reducedMotion
            ? "none"
            : mood === "error"
              ? "pip-shake 420ms ease-in-out"
              : mood === "hearts"
                ? "pip-celebrate 680ms cubic-bezier(0.22, 1, 0.36, 1)"
                : nodTick > 0
                  ? "pip-nod 360ms ease-out"
                  : hopTick > 0
                    ? "pip-hop 210ms ease-out"
                    : "none",
        }}
      >
        <div
          className="relative flex flex-col items-center transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${lookX * 6}px, ${headYOffset}px, 0) rotate(${headLeanDeg}deg)`,
          }}
        >
          <div className="flex flex-col items-center">
            <div
              className="h-2.5 w-2.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: theme.antenna,
                boxShadow: theme.antennaGlow,
              }}
            />
            <div className="h-2.5 w-1 rounded-full bg-linear-to-b from-slate-100 to-slate-300 shadow-xs" />
          </div>

          <div className="relative flex items-center">
            <div className="-mr-1.5 flex h-7 w-2.5 items-center justify-center rounded-l-full border border-slate-200/90 bg-linear-to-b from-white to-slate-200 shadow-sm">
              <span
                className="h-3.5 w-1 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: theme.antenna,
                  boxShadow: theme.antennaGlow,
                }}
              />
            </div>

            <div className="relative h-[64px] w-[96px] rounded-[22px] border border-slate-200/90 bg-linear-to-b from-white via-[#f8fafc] to-[#e2e8f0] p-[6px] shadow-[0_12px_26px_-6px_rgba(0,0,0,0.55),inset_0_2px_3px_rgba(255,255,255,0.95)]">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#0d1117] px-2 py-1.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]">
                <div className="pointer-events-none absolute -top-3 left-2 right-2 h-5 rounded-full bg-white/[0.06] blur-[1px]" />

                <div
                  className="grid gap-[2px]"
                  style={{
                    gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: ROWS }).map((_, r) =>
                    Array.from({ length: COLS }).map((__, c) => {
                      const srcR = r - shiftY;
                      const srcC = c - shiftX;
                      const isEyeOn =
                        srcR >= 0 &&
                        srcR < ROWS &&
                        srcC >= 0 &&
                        srcC < COLS &&
                        activePattern[srcR]?.[srcC] === "1";

                      let isRingOn = false;
                      if (mood === "loading" && !reducedMotion) {
                        const ringIdx = RING_COORDS.findIndex(
                          ([rr, cc]) => rr === r && cc === c
                        );
                        if (ringIdx !== -1) {
                          const dist =
                            (ringStep - ringIdx + RING_COORDS.length) %
                            RING_COORDS.length;
                          isRingOn = dist < 4;
                        }
                      }

                      const lit = isEyeOn || isRingOn;

                      return (
                        <span
                          key={`${r}-${c}`}
                          className="block h-[3px] w-[3px] rounded-full transition-all duration-200"
                          style={{
                            backgroundColor: lit
                              ? theme.dot
                              : "rgba(255, 255, 255, 0.07)",
                            opacity: lit ? 1 : 0.45,
                            transform: lit ? "scale(1.08)" : "scale(0.85)",
                            boxShadow: lit ? `0 0 5px ${theme.glow}` : "none",
                          }}
                        />
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            <div className="-ml-1.5 flex h-7 w-2.5 items-center justify-center rounded-r-full border border-slate-200/90 bg-linear-to-b from-white to-slate-200 shadow-sm">
              <span
                className="h-3.5 w-1 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: theme.antenna,
                  boxShadow: theme.antennaGlow,
                }}
              />
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-x-1 flex justify-between transition-all duration-300 ease-out"
            style={{
              bottom: isCovering ? "12px" : "-6px",
            }}
          >
            <div
              className="flex h-[15px] w-[24px] items-center justify-center gap-[2px] rounded-full border border-slate-200 bg-linear-to-b from-white to-slate-100 shadow-[0_4px_8px_rgba(0,0,0,0.28)] transition-transform duration-300"
              style={{
                transform: isCovering
                  ? "translate(14px, -4px) rotate(-14deg) scale(1.18)"
                  : "translate(0px, 0px) rotate(0deg) scale(1)",
              }}
            >
              <span className="h-1.5 w-[1.5px] rounded-full bg-slate-300" />
              <span className="h-1.5 w-[1.5px] rounded-full bg-slate-300" />
            </div>

            <div
              className="flex h-[15px] w-[24px] items-center justify-center gap-[2px] rounded-full border border-slate-200 bg-linear-to-b from-white to-slate-100 shadow-[0_4px_8px_rgba(0,0,0,0.28)] transition-transform duration-300"
              style={{
                transform: isCovering
                  ? "translate(-6px, 1px) rotate(18deg) scale(1.12)"
                  : "translate(0px, 0px) rotate(0deg) scale(1)",
              }}
            >
              <span className="h-1.5 w-[1.5px] rounded-full bg-slate-300" />
              <span className="h-1.5 w-[1.5px] rounded-full bg-slate-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PipCompanion;
