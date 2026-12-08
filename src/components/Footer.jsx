import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import CoderScene from "./CoderScene";

const exploreLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/notices", label: "Notices" },
  { to: "/events", label: "Events" },
  { to: "/programs", label: "Programs" },
  { to: "/contact", label: "Contact" },
];

const contactItems = [
  { icon: "mail", text: "[Placeholder email]" },
  { icon: "phone", text: "[Placeholder phone]" },
  { icon: "map-pin", text: "[Placeholder address]" },
];

const socials = [
  {
    name: "Facebook",
    icon: (
      <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9a1 1 0 0 1 1-1z" />
    ),
  },
  {
    name: "LinkedIn",
    icon: (
      <path d="M4 9h4v12H4zM6 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 6 3zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4z" />
    ),
  },
  {
    name: "YouTube",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9l5 3-5 3z" className="fill-[#ece6da] dark:fill-[#131b1f]" />
      </>
    ),
  },
];

const linkClass =
  "text-[#6d655a] transition-colors hover:text-[#1f1b16] dark:text-cream/60 dark:hover:text-mint";

function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // null, "error" or "success"

  function handleSubscribe(e) {
    e.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }

    // Frontend-only demo: nothing is sent or stored anywhere.
    setStatus("success");
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden rounded-t-[2.5rem] bg-linear-to-b from-[#efe9de] via-[#e8e1d4] to-[#cdc5b6] text-[#1f1b16] dark:from-[#1a2327] dark:via-[#131b1f] dark:to-ink-deep dark:text-cream">
      {/* Illustration, bleeding off the left edge on large screens */}
      <CoderScene className="pointer-events-none absolute bottom-16 left-0 hidden w-[26rem] -translate-x-10 lg:block xl:w-[34rem] xl:-translate-x-14" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-10 pt-16 sm:px-6 lg:min-h-[38rem] lg:grid-cols-12 lg:pb-24">
        {/* Wordmark */}
        <div className="lg:col-span-5">
          <p className="font-display text-4xl sm:text-5xl">YSSE</p>
          <p className="mt-3 max-w-xs text-lg text-[#6d655a] dark:text-cream/60">
            Learn, build and grow together.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-3">
          <div>
            <h3 className="font-display text-base">Explore</h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base">Contact</h3>
            <ul className="mt-5 space-y-3">
              {contactItems.map((item) => (
                <li
                  key={item.icon}
                  className="flex items-start gap-2.5 text-sm text-[#6d655a] dark:text-cream/60"
                >
                  <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-4 lg:border-l lg:border-black/10 lg:pl-10 dark:lg:border-white/10">
          <h3 className="font-display text-2xl">Stay in the loop</h3>
          <p className="mt-3 text-[#6d655a] dark:text-cream/60">
            Notices, events and new programs from YSSE, straight to your inbox.
          </p>

          <form onSubmit={handleSubscribe} noValidate className="mt-6">
            <div className="flex items-center rounded-full bg-black/[0.04] p-1.5 ring-1 ring-black/5 transition focus-within:ring-2 focus-within:ring-[#1f1b16]/30 dark:bg-white/5 dark:ring-white/10 dark:focus-within:ring-mint/40">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus(null);
                }}
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[#1f1b16] placeholder:text-[#8d8579] focus:outline-none dark:text-cream dark:placeholder:text-cream/40"
              />
              <button
                type="submit"
                className="rounded-full bg-[#171410] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2c261f] dark:bg-mint dark:text-ink-deep dark:hover:bg-leaf"
              >
                Subscribe
              </button>
            </div>

            {status === "error" && (
              <p role="alert" className="mt-2 text-sm font-medium text-red-600 dark:text-red-400">
                Please enter a valid email address.
              </p>
            )}
            {status === "success" && (
              <p role="status" className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                Thanks! This is a frontend-only demo, so nothing is sent or
                stored.
              </p>
            )}
          </form>

          <div className="mt-7 flex items-center gap-5">
            {socials.map((social) => (
              <a
                key={social.name}
                href="#"
                aria-label={`${social.name} (placeholder)`}
                className="text-[#6d655a] transition hover:-translate-y-0.5 hover:text-[#1f1b16] dark:text-cream/60 dark:hover:text-mint"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Illustration on smaller screens */}
        <div className="lg:hidden">
          <CoderScene className="mx-auto w-full max-w-sm" />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-black/10 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-[#8d8579] sm:flex-row sm:px-6 dark:text-cream/50">
          <p>© {year} YSSE. Sample project built with React and Tailwind CSS.</p>
          <p className="flex gap-5">
            <span>Privacy Policy (placeholder)</span>
            <span>Terms (placeholder)</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
