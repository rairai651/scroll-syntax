function SearchBar({ value, onChange, placeholder = "Search courses by title or description..." }) {
  return (
    <div className="relative flex-1">
      <label htmlFor="course-search-input" className="sr-only">
        Search courses
      </label>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-ink/45 dark:text-cream/45"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 stroke-current"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      </span>
      <input
        id="course-search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink/15 bg-cream/40 py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink/45 transition-colors focus:border-ink focus:bg-white focus:outline-none dark:border-white/15 dark:bg-ink-deep dark:text-white dark:placeholder:text-cream/45 dark:focus:border-mint"
      />
    </div>
  );
}

export default SearchBar;
