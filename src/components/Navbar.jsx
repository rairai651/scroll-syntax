import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Icon from "./Icon";
import SideBSwitch from "./SideBSwitch";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/notices", label: "Notices" },
  { to: "/events", label: "Events" },
  { to: "/programs", label: "Programs" },
  { to: "/courses", label: "Courses" },
  { to: "/contact", label: "Contact" },
];

function linkClass({ isActive }) {
  return (
    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors " +
    (isActive
      ? "bg-ink/[0.08] text-ink dark:bg-white/10 dark:text-white"
      : "text-ink/70 hover:text-ink dark:text-cream/70 dark:hover:text-white")
  );
}

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-ink-deep/80">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 font-display text-xl text-ink dark:text-white"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-sm text-mint dark:bg-mint dark:text-ink-deep">
            Y
          </span>
          YSSE
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Side B: the day/night switch */}
          <SideBSwitch
            night={theme === "dark"}
            onToggle={onToggleTheme}
            scale={2}
          />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden dark:text-cream dark:hover:bg-white/10"
          >
            <Icon name={menuOpen ? "x" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          className="border-t border-ink/10 lg:hidden dark:border-white/10"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
