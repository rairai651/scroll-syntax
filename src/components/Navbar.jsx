import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import SideBSwitch from "./SideBSwitch";

const NAV_ITEMS = [
  { to: "/", label: "Home", panel: "explore" },
  { to: "/about", label: "About", panel: "explore" },
  { to: "/programs", label: "Programs", panel: "programs" },
  { to: "/events", label: "Events", panel: "programs" },
  { to: "/courses", label: "Courses", panel: "academy" },
  { to: "/notices", label: "Notices", panel: "explore" },
  { to: "/contact", label: "Contact", panel: "academy" },
];

const PANELS = [
  { id: "explore", label: "Explore" },
  { id: "programs", label: "Programs & Events" },
  { id: "academy", label: "Academy & Connect" },
];

const PANEL_INDEX = {
  explore: 0,
  programs: 1,
  academy: 2,
};

const PICTURE_REEL = [
  {
    title: "National Youth Assembly",
    tag: "Community",
    to: "/about",
    accent: "from-emerald-400/40 via-teal-600/25 to-[#08131a]",
    ring: "border-emerald-400/25",
    badge: "40+ Districts",
  },
  {
    title: "Latest Portal Notices",
    tag: "Updates",
    to: "/notices",
    accent: "from-sky-400/40 via-cyan-600/25 to-[#08131a]",
    ring: "border-sky-400/25",
    badge: "Live Board",
  },
  {
    title: "Changemaker Spotlight",
    tag: "Home",
    to: "/",
    accent: "from-teal-300/40 via-emerald-600/25 to-[#08131a]",
    ring: "border-teal-300/25",
    badge: "YSSE Portal",
  },
  {
    title: "Campus Leadership Chapters",
    tag: "Network",
    to: "/about",
    accent: "from-amber-300/35 via-teal-600/25 to-[#08131a]",
    ring: "border-amber-300/25",
    badge: "Student Led",
  },
];

const ACCORDION_CARDS = [
  {
    id: "fellowship",
    eyebrow: "Flagship Program",
    title: "Youth Leadership Fellowship",
    summary:
      "12-week hands-on mentorship pairing emerging youth leaders with social innovators across Bangladesh.",
    to: "/programs",
    cta: "Explore Programs",
    gradient: "from-emerald-500/30 via-teal-500/12 to-transparent",
  },
  {
    id: "summit",
    eyebrow: "Annual Event",
    title: "YSSE Global Youth Summit",
    summary:
      "Keynotes, live policy labs, and national youth social venture showcases.",
    to: "/events",
    cta: "View Events",
    gradient: "from-sky-400/30 via-cyan-500/12 to-transparent",
  },
  {
    id: "venture",
    eyebrow: "Incubator",
    title: "Social Impact Venture Lab",
    summary:
      "Turn campus and community ideas into sustainable initiatives with seed support.",
    to: "/programs",
    cta: "See Tracks",
    gradient: "from-teal-300/30 via-emerald-500/12 to-transparent",
  },
  {
    id: "campus",
    eyebrow: "Live Calendar",
    title: "Campus Meetups & Workshops",
    summary:
      "Upcoming regional workshops, hackathons, and open registration dates.",
    to: "/events",
    cta: "Join Next Event",
    gradient: "from-lime-300/25 via-teal-500/12 to-transparent",
  },
];

const ACADEMY_TRACKS = [
  {
    title: "Public Speaking & Pitching",
    meta: "6 Modules • Certificate",
    to: "/courses",
  },
  {
    title: "Social Venture Design",
    meta: "8 Modules • Project-Based",
    to: "/courses",
  },
  {
    title: "Digital & Civic Leadership",
    meta: "5 Modules • Self-Paced",
    to: "/courses",
  },
];

function Navbar({ theme, onToggleTheme }) {
  const { pathname } = useLocation();
  const [hoveredTo, setHoveredTo] = useState(null);
  const [activePanel, setActivePanel] = useState(null);
  const [driftDir, setDriftDir] = useState(1);
  const [accordionIdx, setAccordionIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownHeight, setDropdownHeight] = useState(0);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const closeTimerRef = useRef(null);
  const navTrackRef = useRef(null);
  const itemRefs = useRef({});
  const dropdownInnerRef = useRef(null);

  const activeRouteItem =
    NAV_ITEMS.find((item) =>
      item.to === "/" ? pathname === "/" : pathname.startsWith(item.to)
    ) || NAV_ITEMS[0];

  const highlightedTo = hoveredTo ?? activeRouteItem?.to ?? "/";

  // Spring-gliding highlight pill measurement
  useLayoutEffect(() => {
    const target = itemRefs.current[highlightedTo];
    if (!target) return;

    setPillStyle({
      left: target.offsetLeft,
      width: target.offsetWidth,
      opacity: 1,
    });
  }, [highlightedTo, pathname]);

  useEffect(() => {
    function onResize() {
      const target = itemRefs.current[highlightedTo];
      if (!target) return;
      setPillStyle({
        left: target.offsetLeft,
        width: target.offsetWidth,
        opacity: 1,
      });
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [highlightedTo]);

  // Measure the FULL dropdown inner container height so zero content is ever clipped
  useLayoutEffect(() => {
    if (!activePanel) {
      setDropdownHeight(0);
      return;
    }

    const inner = dropdownInnerRef.current;
    if (!inner) return;

    const measure = () => {
      const rect = inner.getBoundingClientRect();
      setDropdownHeight(Math.ceil(rect.height));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [activePanel, accordionIdx]);

  // Close menus on route change
  useEffect(() => {
    setActivePanel(null);
    setHoveredTo(null);
    setMobileOpen(false);
  }, [pathname]);

  function switchPanel(nextPanel) {
    if (nextPanel && activePanel && nextPanel !== activePanel) {
      setDriftDir(PANEL_INDEX[nextPanel] >= PANEL_INDEX[activePanel] ? 1 : -1);
    }
    setActivePanel(nextPanel);
  }

  function openPanelFor(item) {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoveredTo(item.to);
    switchPanel(item.panel);
  }

  function scheduleClose() {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setHoveredTo(null);
      setActivePanel(null);
    }, 180);
  }

  function cancelClose() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  const isDropdownOpen = Boolean(activePanel);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Single morphing dark pill shell */}
      <div
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        style={{
          transition:
            "max-width 460ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 460ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 460ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`pointer-events-auto mx-auto overflow-hidden border border-white/14 bg-[#0a131a]/94 text-cream backdrop-blur-2xl ${
          isDropdownOpen || mobileOpen
            ? "max-w-5xl rounded-[28px] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.78),0_0_0_1px_rgba(97,220,163,0.16)]"
            : "max-w-4xl rounded-[999px] shadow-[0_14px_40px_-10px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.06)]"
        }`}
      >
        {/* Top Pill Row */}
        <div className="flex h-[3.75rem] items-center justify-between gap-3 px-3.5 sm:px-5">
          <Link
            to="/"
            onClick={() => {
              setActivePanel(null);
              setMobileOpen(false);
            }}
            className="flex shrink-0 items-center gap-2.5 font-display text-lg tracking-tight text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-mint text-sm font-bold text-ink-deep shadow-[0_0_18px_rgba(97,220,163,0.45)]">
              Y
            </span>
            <span>YSSE</span>
          </Link>

          {/* Desktop Navigation with Spring-Gliding Highlight */}
          <nav
            ref={navTrackRef}
            aria-label="Main"
            className="relative hidden items-center gap-0.5 rounded-full bg-white/[0.04] p-1 lg:flex"
          >
            {/* Gliding Spring Highlight Pill */}
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
                transition:
                  "transform 420ms cubic-bezier(0.25, 1.32, 0.5, 1), width 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
              }}
              className="pointer-events-none absolute bottom-1 top-1 left-0 rounded-full border border-white/18 bg-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
            />

            {NAV_ITEMS.map((item) => {
              const isCurrent =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  ref={(el) => {
                    itemRefs.current[item.to] = el;
                  }}
                  to={item.to}
                  end={item.to === "/"}
                  onMouseEnter={() => openPanelFor(item)}
                  onFocus={() => openPanelFor(item)}
                  onClick={() => setActivePanel(null)}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isCurrent || hoveredTo === item.to
                      ? "text-white"
                      : "text-cream/70 hover:text-white"
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Controls: SideBSwitch + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <SideBSwitch
              night={theme === "dark"}
              onToggle={onToggleTheme}
              scale={1.85}
            />

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/5 text-cream transition-colors hover:bg-white/12 lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 stroke-current"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {mobileOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop Morphing Dropdown Viewport */}
        <div
          style={{
            height: isDropdownOpen ? `${dropdownHeight}px` : "0px",
            opacity: isDropdownOpen ? 1 : 0,
            transition:
              "height 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease",
          }}
          className="hidden overflow-hidden lg:block"
        >
          <div
            ref={dropdownInnerRef}
            className="border-t border-white/10 px-5 pb-6 pt-4"
          >
            {/* Panel Switcher Strip */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {PANELS.map((p, idx) => {
                  const selected = activePanel === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onMouseEnter={() => switchPanel(p.id)}
                      onClick={() => switchPanel(p.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 ${
                        selected
                          ? "bg-mint text-ink-deep shadow-[0_0_16px_rgba(97,220,163,0.4)]"
                          : "bg-white/5 text-cream/65 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      0{idx + 1} · {p.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] uppercase tracking-widest text-cream/45">
                Youth School for Social Entrepreneurs
              </span>
            </div>

            {/* Cross-Blur & Drift Panel Stage */}
            <div className="relative">
              {/* PANEL 1: EXPLORE (PICTURE REEL) */}
              <div
                style={{
                  transition:
                    "opacity 400ms cubic-bezier(0.22, 1, 0.36, 1), filter 400ms cubic-bezier(0.22, 1, 0.36, 1), transform 440ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transform:
                    activePanel === "explore"
                      ? "translate3d(0, 0, 0) scale(1)"
                      : `translate3d(${-16 * driftDir}px, 6px, 0) scale(0.985)`,
                }}
                className={
                  activePanel === "explore"
                    ? "relative opacity-100 blur-0"
                    : "pointer-events-none absolute inset-x-0 top-0 opacity-0 blur-[10px]"
                }
              >
                <div className="grid grid-cols-12 gap-4">
                  {/* Left Quick Links */}
                  <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-mint">
                        Discover YSSE
                      </p>
                      <h3 className="mt-1.5 font-display text-lg leading-snug text-white">
                        Empowering young changemakers across Bangladesh
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link
                        to="/"
                        onClick={() => setActivePanel(null)}
                        className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-mint hover:text-ink-deep"
                      >
                        Home →
                      </Link>
                      <Link
                        to="/about"
                        onClick={() => setActivePanel(null)}
                        className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-mint hover:text-ink-deep"
                      >
                        About Us →
                      </Link>
                      <Link
                        to="/notices"
                        onClick={() => setActivePanel(null)}
                        className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-mint hover:text-ink-deep"
                      >
                        Notices →
                      </Link>
                    </div>
                  </div>

                  {/* Right Picture Reel */}
                  <div className="col-span-8">
                    <div className="grid grid-cols-4 gap-3">
                      {PICTURE_REEL.map((reel) => (
                        <Link
                          key={reel.title}
                          to={reel.to}
                          onClick={() => setActivePanel(null)}
                          className={`group relative flex h-44 flex-col justify-between overflow-hidden rounded-2xl border ${reel.ring} bg-white/[0.04] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/50`}
                        >
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${reel.accent} opacity-90 transition-transform duration-500 group-hover:scale-110`}
                          />
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.16),transparent_55%)]" />
                          <span className="relative z-10 w-fit rounded-full border border-white/15 bg-black/35 px-2.5 py-0.5 text-[10px] font-medium text-mint backdrop-blur-sm">
                            {reel.badge}
                          </span>
                          <div className="relative z-10">
                            <p className="text-[11px] font-medium text-cream/75">
                              {reel.tag}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold leading-snug text-white">
                              {reel.title}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* PANEL 2: PROGRAMS & EVENTS (ACCORDION OF CARDS) */}
              <div
                style={{
                  transition:
                    "opacity 400ms cubic-bezier(0.22, 1, 0.36, 1), filter 400ms cubic-bezier(0.22, 1, 0.36, 1), transform 440ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transform:
                    activePanel === "programs"
                      ? "translate3d(0, 0, 0) scale(1)"
                      : `translate3d(${16 * driftDir}px, 6px, 0) scale(0.985)`,
                }}
                className={
                  activePanel === "programs"
                    ? "relative opacity-100 blur-0"
                    : "pointer-events-none absolute inset-x-0 top-0 opacity-0 blur-[10px]"
                }
              >
                <div className="flex h-48 gap-3">
                  {ACCORDION_CARDS.map((card, i) => {
                    const expanded = accordionIdx === i;
                    return (
                      <Link
                        key={card.id}
                        to={card.to}
                        onMouseEnter={() => setAccordionIdx(i)}
                        onFocus={() => setAccordionIdx(i)}
                        onClick={() => setActivePanel(null)}
                        style={{
                          transition:
                            "flex 460ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, background-color 300ms ease",
                        }}
                        className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 ${
                          expanded
                            ? "flex-[2.6] border-mint/45 bg-white/[0.08]"
                            : "flex-1 border-white/10 bg-white/[0.03] hover:border-white/25"
                        }`}
                      >
                        <div
                          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-95`}
                        />
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium text-mint">
                            {card.eyebrow}
                          </span>
                          <span className="text-xs text-cream/55">
                            0{i + 1}
                          </span>
                        </div>

                        <div className="relative z-10">
                          <h4 className="font-display text-base leading-snug text-white">
                            {card.title}
                          </h4>
                          <div
                            style={{
                              transition:
                                "opacity 320ms ease, max-height 400ms cubic-bezier(0.22, 1, 0.36, 1)",
                            }}
                            className={
                              expanded
                                ? "mt-1.5 max-h-28 opacity-100"
                                : "max-h-0 overflow-hidden opacity-0"
                            }
                          >
                            <p className="text-xs leading-relaxed text-cream/75">
                              {card.summary}
                            </p>
                            <span className="mt-2 inline-block text-xs font-semibold text-mint">
                              {card.cta} →
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* PANEL 3: ACADEMY & CONNECT (COURSES & CONTACT) */}
              <div
                style={{
                  transition:
                    "opacity 400ms cubic-bezier(0.22, 1, 0.36, 1), filter 400ms cubic-bezier(0.22, 1, 0.36, 1), transform 440ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transform:
                    activePanel === "academy"
                      ? "translate3d(0, 0, 0) scale(1)"
                      : `translate3d(${16 * driftDir}px, 6px, 0) scale(0.985)`,
                }}
                className={
                  activePanel === "academy"
                    ? "relative opacity-100 blur-0"
                    : "pointer-events-none absolute inset-x-0 top-0 opacity-0 blur-[10px]"
                }
              >
                <div className="grid grid-cols-12 gap-3.5">
                  <div className="col-span-8 grid grid-cols-3 gap-3">
                    {ACADEMY_TRACKS.map((track) => (
                      <Link
                        key={track.title}
                        to={track.to}
                        onClick={() => setActivePanel(null)}
                        className="group flex h-44 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/45 hover:bg-white/[0.08]"
                      >
                        <span className="w-fit rounded-full bg-mint/15 px-2.5 py-0.5 text-[10px] font-medium text-mint">
                          YSSE Course
                        </span>
                        <div>
                          <h4 className="font-display text-sm leading-snug text-white transition-colors group-hover:text-mint">
                            {track.title}
                          </h4>
                          <p className="mt-1 text-xs text-cream/65">
                            {track.meta}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    onClick={() => setActivePanel(null)}
                    className="col-span-4 flex h-44 flex-col justify-between rounded-2xl border border-mint/30 bg-gradient-to-br from-mint/20 via-teal-500/10 to-white/[0.03] p-4 transition-all duration-300 hover:border-mint/65"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-mint">
                        Partner & Reach Out
                      </p>
                      <h4 className="mt-1.5 font-display text-base leading-snug text-white">
                        Have a question or campus idea?
                      </h4>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mint px-3.5 py-1.5 text-xs font-semibold text-ink-deep">
                      Contact YSSE →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Morph Drawer */}
        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            mobileOpen
              ? "max-h-96 border-t border-white/10 opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <nav className="grid grid-cols-2 gap-1.5 p-3" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isCurrent
                      ? "bg-mint font-semibold text-ink-deep"
                      : "bg-white/[0.04] text-cream/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
