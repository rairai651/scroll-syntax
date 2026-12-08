import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// A pill button with googly eyes. The eyes follow the pointer anywhere on the
// page and blink at irregular intervals.
//   colorway: "ink" | "coral" | "mint" | "sky"      eyes: 1 or 2

const colorways = {
  ink: "bg-[#0c0c0f] text-white shadow-lg shadow-black/25 hover:shadow-xl hover:shadow-black/30",
  coral: "bg-[#d9783f] text-white shadow-lg shadow-[#d9783f]/30 hover:shadow-xl hover:shadow-[#d9783f]/40",
  mint: "bg-mint text-ink-deep shadow-lg shadow-leaf/30 hover:shadow-xl hover:shadow-leaf/40",
  sky: "bg-sky text-ink-deep shadow-lg shadow-sky/40 hover:shadow-xl hover:shadow-sky/50",
};

const REACH = 9; // how far a pupil can move inside its eye (px)
const CENTER = { x: 0, y: 0 };

function Eye({ innerRef, look, blinking }) {
  return (
    <span
      ref={innerRef}
      className="grid h-9 w-9 place-items-center rounded-full bg-[#f6f3ec] shadow-[inset_0_-2px_4px_rgba(0,0,0,0.18)]"
      style={{
        transform: blinking ? "scaleY(0.08)" : "scaleY(1)",
        transition: "transform 0.09s ease-out",
      }}
    >
      <span
        className="h-3.5 w-3.5 rounded-full bg-[#15110e]"
        style={{
          transform: "translate(" + look.x.toFixed(1) + "px, " + look.y.toFixed(1) + "px)",
          transition: "transform 0.08s linear",
        }}
      />
    </span>
  );
}

function EyeButton({
  to,
  onClick,
  type = "button",
  colorway = "ink",
  eyes = 2,
  className = "",
  children,
}) {
  const eyeRefs = useRef([]);
  const [looks, setLooks] = useState([CENTER, CENTER]);
  const [blinking, setBlinking] = useState(false);

  // The pupils look towards the pointer, wherever it is on the page
  useEffect(() => {
    let frame = 0;
    let pointer = null;

    function update() {
      frame = 0;
      if (!pointer) return;

      const next = [];
      for (let i = 0; i < eyes; i++) {
        const el = eyeRefs.current[i];
        if (!el) {
          next.push(CENTER);
          continue;
        }
        const rect = el.getBoundingClientRect();
        const dx = pointer.x - (rect.left + rect.width / 2);
        const dy = pointer.y - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, distance / 140) * REACH;
        next.push({ x: (dx / distance) * reach, y: (dy / distance) * reach });
      }
      setLooks(next);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onMove(e) {
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [eyes]);

  // Blink at irregular intervals, sometimes twice in a row
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = [];
    let alive = true;

    function blinkOnce(after) {
      timers.push(setTimeout(() => alive && setBlinking(true), after));
      timers.push(setTimeout(() => alive && setBlinking(false), after + 130));
    }

    function schedule() {
      timers.push(
        setTimeout(() => {
          if (!alive) return;
          blinkOnce(0);
          if (Math.random() < 0.25) blinkOnce(280);
          schedule();
        }, 1400 + Math.random() * 3800)
      );
    }

    schedule();
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, []);

  const classes =
    "group inline-flex items-center gap-4 rounded-full py-3 pl-7 pr-4 text-base font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf " +
    (colorways[colorway] || colorways.ink) +
    " " +
    className;

  const content = (
    <>
      <span>{children}</span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: eyes }, (_, i) => (
          <Eye
            key={i}
            innerRef={(el) => {
              eyeRefs.current[i] = el;
            }}
            look={looks[i] || CENTER}
            blinking={blinking}
          />
        ))}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export default EyeButton;
