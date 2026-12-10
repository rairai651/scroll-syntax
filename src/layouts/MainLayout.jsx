import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import Backdrop from "../components/Backdrop";
import ScrollProgress from "../components/ScrollProgress";

function MainLayout() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState("light");
  const pageStageRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Smooth cross-blur & drift page transition on every route change
  useLayoutEffect(() => {
    const el = pageStageRef.current;
    if (!el) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced || typeof el.animate !== "function") return;

    const anim = el.animate(
      [
        {
          opacity: 0,
          filter: "blur(10px)",
          transform: "translate3d(0, 18px, 0) scale(0.99)",
        },
        {
          opacity: 1,
          filter: "blur(0px)",
          transform: "translate3d(0, 0, 0) scale(1)",
        },
      ],
      {
        duration: 480,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }
    );

    return () => anim.cancel();
  }, [pathname]);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <div
      className={`${
        theme === "dark" ? "dark" : ""
      } relative isolate flex min-h-screen flex-col overflow-x-clip bg-cream font-sans text-ink dark:bg-ink-deep dark:text-cream`}
    >
      <Backdrop theme={theme} />
      <ScrollProgress />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Top clearance for floating morph pill navbar */}
      <div className="h-[5.25rem] shrink-0" aria-hidden="true" />

      <main className="flex-1">
        <div ref={pageStageRef} className="ysse-morph-page-stage">
          <Outlet />
        </div>
      </main>

      <Footer theme={theme} onToggleTheme={toggleTheme} />
      <BackToTop />
    </div>
  );
}

export default MainLayout;
