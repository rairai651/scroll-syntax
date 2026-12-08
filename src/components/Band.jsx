// A section band that fades in and out instead of having hard edges.
function Band({ children, className = "" }) {
  return (
    <section
      className={`bg-linear-to-b from-transparent via-white/80 to-transparent py-24 dark:via-ink-soft/50 ${className}`}
    >
      {children}
    </section>
  );
}

export default Band;
