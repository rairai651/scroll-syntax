import { useEffect, useState } from "react";

// Dot grid and soft colour glows fixed behind the whole site. The glows drift
// and move at a different speed from the content, so section edges blend.
function Backdrop() {
  const [y, setY] = useState(0);

  useEffect(() => {
    let frame = null;

    function onScroll() {
      if (frame === null) {
        frame = requestAnimationFrame(() => {
          frame = null;
          setY(window.scrollY);
        });
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(15,76,92,0.14)_1px,transparent_1px)] [background-size:28px_28px] dark:[background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)]" />

      <div
        className="absolute -left-40 top-10 h-[30rem] w-[30rem]"
        style={{ transform: `translate3d(0, ${y * 0.12}px, 0)` }}
      >
        <div className="h-full w-full animate-blob rounded-full bg-leaf/30 blur-3xl dark:bg-leaf/15" />
      </div>
      <div
        className="absolute -right-40 top-1/3 h-[34rem] w-[34rem]"
        style={{ transform: `translate3d(0, ${y * -0.08}px, 0)` }}
      >
        <div className="h-full w-full animate-blob rounded-full bg-sky/40 blur-3xl [animation-delay:-7s] dark:bg-sky/15" />
      </div>
      <div
        className="absolute -bottom-40 left-1/4 h-[28rem] w-[28rem]"
        style={{ transform: `translate3d(0, ${y * 0.06}px, 0)` }}
      >
        <div className="h-full w-full animate-blob rounded-full bg-mint/60 blur-3xl [animation-delay:-13s] dark:bg-mint/10" />
      </div>
      <div
        className="absolute right-1/4 top-2/3 h-80 w-80"
        style={{ transform: `translate3d(0, ${y * -0.05}px, 0)` }}
      >
        <div className="h-full w-full animate-blob rounded-full bg-coral/15 blur-3xl [animation-delay:-4s] dark:bg-coral/10" />
      </div>
    </div>
  );
}

export default Backdrop;
