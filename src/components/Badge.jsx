function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold tracking-wide text-ink ring-1 ring-ink/10 dark:bg-mint/10 dark:text-mint dark:ring-mint/20 ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
