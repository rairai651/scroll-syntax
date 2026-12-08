import { useEffect, useRef, useState } from "react";
import {
  ROOM_W,
  ROOM_H,
  createRoom,
  setNight,
  stepRoom,
  drawRoom,
  drawKnob,
} from "../utils/room";

// Side B: a day/night switch with a pixel-art room inside.
// By night the curtains close, the lamp clicks on and the record starts.
// The wall clock only ever runs forward.
//   scale: how big it is (2 = navbar size, 3 or 4 = bigger)
function SideBSwitch({ night, onToggle, scale = 2, className = "" }) {
  const w = ROOM_W * scale;
  const h = ROOM_H * scale;

  const roomRef = useRef(null);
  const knobRef = useRef(null);
  const frameRef = useRef(0);
  const lastRef = useRef(0);
  const dprRef = useRef(1);

  const [room] = useState(() =>
    createRoom(
      night,
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
  );

  function paint(now) {
    const roomCanvas = roomRef.current;
    const knobCanvas = knobRef.current;
    if (!roomCanvas || !knobCanvas) return;
    drawRoom(roomCanvas.getContext("2d"), room, now);
    drawKnob(knobCanvas.getContext("2d"), roomCanvas, room, {
      w,
      h,
      scale,
      dpr: dprRef.current,
    });
  }

  function tick(nowMs) {
    const now = nowMs / 1000;
    const dt = Math.min(0.05, Math.max(0.001, now - lastRef.current));
    lastRef.current = now;

    const busy = stepRoom(room, now, dt);
    paint(now);

    frameRef.current = busy && !document.hidden ? requestAnimationFrame(tick) : 0;
  }

  function start() {
    if (frameRef.current) return;
    lastRef.current = performance.now() / 1000;
    frameRef.current = requestAnimationFrame(tick);
  }

  // Set up the canvases and keep the clock ticking
  useEffect(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;

    roomRef.current.width = ROOM_W;
    roomRef.current.height = ROOM_H;
    knobRef.current.width = Math.round(w * dpr);
    knobRef.current.height = Math.round(h * dpr);

    start();
    const interval = window.setInterval(start, 1500);
    function onVisible() {
      if (!document.hidden) start();
    }
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    };
  }, [w, h]);

  // Flip the room when the theme changes
  useEffect(() => {
    setNight(room, night, performance.now() / 1000);
    start();
  }, [night]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={night}
      aria-label="Night mode"
      onClick={onToggle}
      className={
        "relative shrink-0 rounded-full p-[5px] outline-offset-4 transition-shadow duration-700 focus-visible:outline-2 focus-visible:outline-leaf " +
        className
      }
      style={{
        background: "linear-gradient(180deg, #6d6896, #2c2948)",
        boxShadow: night
          ? "0 0 22px rgba(255,170,95,0.55), inset 0 2px 3px rgba(255,255,255,0.25)"
          : "0 0 14px rgba(255,215,140,0.45), inset 0 2px 3px rgba(255,255,255,0.35)",
      }}
    >
      <span
        className="relative block overflow-hidden rounded-full"
        style={{ width: w, height: h }}
      >
        <canvas
          ref={roomRef}
          className="absolute inset-0 h-full w-full"
          style={{ imageRendering: "pixelated" }}
          aria-hidden="true"
        />
        <canvas
          ref={knobRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
        <span className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_3px_9px_rgba(0,0,0,0.55)]" />
      </span>
    </button>
  );
}

export default SideBSwitch;
