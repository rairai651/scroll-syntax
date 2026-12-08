// The button you hold. It fills with aqua flame while you hold it.
function HoldButton({ holdProps, holding, progress, denied, children }) {
  const label = denied
    ? "Fix the highlighted fields"
    : holding
      ? "Keep holding..."
      : children;

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        {...holdProps}
        className={
          "relative isolate select-none overflow-hidden rounded-full px-8 py-4 font-semibold text-white shadow-lg shadow-ink-deep/30 transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf dark:ring-1 dark:ring-mint/40 " +
          (denied
            ? "animate-shake bg-red-700"
            : "bg-ink-deep hover:-translate-y-0.5")
        }
        style={{ touchAction: "none", WebkitTouchCallout: "none" }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 -z-10 bg-linear-to-r from-teal-300 via-cyan-300 to-emerald-300"
          style={{ width: progress * 100 + "%" }}
        />
        <span
          className="relative inline-flex items-center gap-2.5"
          style={{
            color: progress > 0.5 ? "#04222b" : "#ffffff",
            transition: "color 0.2s",
          }}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.2 1 2 2 2.5C10.5 8 11 5 12 2z" />
          </svg>
          {label}
        </span>
      </button>
      <p className="text-xs text-ink/60 dark:text-cream/60">
        Hold the button to confirm. Let go early and the page heals back.
      </p>
    </div>
  );
}

export default HoldButton;
