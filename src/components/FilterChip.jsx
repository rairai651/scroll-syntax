function FilterChip({ active, onClick, count, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition duration-200 ${
        active
          ? "border-ink bg-ink text-mint shadow-md dark:border-mint dark:bg-mint dark:text-ink-deep"
          : "border-ink/20 bg-white text-ink hover:-translate-y-0.5 hover:border-ink dark:border-white/20 dark:bg-transparent dark:text-cream dark:hover:border-mint"
      }`}
    >
      {children}
      {count !== undefined && (
        <span className="ml-2 text-xs opacity-70">{count}</span>
      )}
    </button>
  );
}

export default FilterChip;
