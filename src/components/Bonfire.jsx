import { useEffect, useRef, useState } from "react";
import { createBurn, setSize, setOrigin, step, drawBurn } from "../utils/burn";

// Wraps a card. While the button inside is held, the card catches fire where
// you pressed, burns away in aqua flame to a quiet night, and heals back if you
// let go early. When it is fully burnt, onBurnt() runs once.
//
//   <Bonfire canIgnite={...} onBurnt={...} night={({ bringBack }) => ...}>
//     {({ holdProps, holding, progress, denied }) => ...your content...}
//   </Bonfire>
function Bonfire({ canIgnite, onBurnt, night, className = "", children }) {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const [burn] = useState(createBurn);

  const frameRef = useRef(0);
  const lastRef = useRef(0);
  const dprRef = useRef(1);
  const shownRef = useRef(0);
  const onBurntRef = useRef(onBurnt);

  const [holding, setHolding] = useState(false);
  const [burnt, setBurnt] = useState(false);
  const [progress, setProgress] = useState(0);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    onBurntRef.current = onBurnt;
  });

  // Keep the canvas the same size as the card
  useEffect(() => {
    const card = cardRef.current;
    const canvas = canvasRef.current;
    burn.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = card.clientWidth;
      const h = card.clientHeight;
      dprRef.current = dpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      setSize(burn, w, h);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(card);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [burn]);

  function tick(now) {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - lastRef.current) / 1000));
    lastRef.current = now;

    const event = step(burn, dt);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
    drawBurn(ctx, burn);

    // Only update React state when the progress visibly changes
    const rounded = Math.round(burn.p * 50) / 50;
    if (rounded !== shownRef.current) {
      shownRef.current = rounded;
      setProgress(rounded);
    }

    if (event === "burnt") {
      setHolding(false);
      setBurnt(true);
      onBurntRef.current();
    }

    const alive =
      burn.holding || (!burn.locked && burn.p > 0) || burn.embers.length > 0;
    frameRef.current = alive ? requestAnimationFrame(tick) : 0;
  }

  function startLoop() {
    if (frameRef.current) return;
    lastRef.current = performance.now();
    frameRef.current = requestAnimationFrame(tick);
  }

  function ignite(clientX, clientY) {
    if (burnt) return false;

    // Only light the fire if the form is ready (otherwise it shows its errors)
    if (canIgnite && !canIgnite()) {
      setDenied(true);
      window.setTimeout(() => setDenied(false), 600);
      return false;
    }

    const rect = cardRef.current.getBoundingClientRect();
    if (burn.p <= 0.001) {
      setOrigin(burn, clientX - rect.left, clientY - rect.top);
    }
    burn.holding = true;
    burn.locked = false;
    setHolding(true);
    startLoop();
    return true;
  }

  function release() {
    burn.holding = false;
    setHolding(false);
    startLoop();
  }

  function bringBack() {
    burn.locked = false;
    burn.holding = false;
    setBurnt(false);
    startLoop();
  }

  const holdProps = {
    onPointerDown: (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (ignite(e.clientX, e.clientY)) {
        window.addEventListener("pointerup", release, { once: true });
        window.addEventListener("pointercancel", release, { once: true });
      }
    },
    onKeyDown: (e) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        ignite(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    },
    onKeyUp: (e) => {
      if (e.key === " " || e.key === "Enter") release();
    },
    onBlur: () => {
      if (burn.holding) release();
    },
    onContextMenu: (e) => e.preventDefault(),
  };

  return (
    <div ref={cardRef} className={"relative overflow-hidden " + className}>
      <div inert={burnt} aria-hidden={burnt}>
        {children({ holdProps, holding, progress, denied, burnt })}
      </div>

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* What is left in the quiet night */}
      <div
        className={
          "absolute inset-0 z-10 flex items-center justify-center p-6 text-center transition-opacity duration-700 " +
          (burnt ? "opacity-100" : "pointer-events-none opacity-0")
        }
        style={{ transitionDelay: burnt ? "0.35s" : "0s" }}
        inert={!burnt}
        aria-hidden={!burnt}
      >
        {night({ bringBack })}
      </div>
    </div>
  );
}

export default Bonfire;
