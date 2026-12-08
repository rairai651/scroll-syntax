import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import Backdrop from "../components/Backdrop";
import ScrollProgress from "../components/ScrollProgress";

function MainLayout() {
  const [theme, setTheme] = useState("light");
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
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
      <Backdrop />
      <ScrollProgress />

      {/* Quick colour sweep every time a new page opens */}
      <div
        key={`bar-${pathname}`}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-1 w-full origin-left animate-route-bar bg-linear-to-r from-mint via-sky to-leaf"
      />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        <div key={pathname} className="animate-page-in">
          <Outlet />
        </div>
      </main>

      <Footer theme={theme} onToggleTheme={toggleTheme} />
      <BackToTop />
    </div>
  );
}

export default MainLayout;
