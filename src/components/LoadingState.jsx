function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-ink-soft">
      <div className="flex items-center justify-between">
        <div className="h-10 w-10 rounded-xl bg-ink/10 dark:bg-white/10" />
        <div className="h-3 w-20 rounded-full bg-ink/10 dark:bg-white/10" />
      </div>
      <div className="mt-4 h-5 w-24 rounded-full bg-ink/10 dark:bg-white/10" />
      <div className="mt-4 h-5 w-3/4 rounded bg-ink/10 dark:bg-white/10" />
      <div className="mt-3 space-y-2">
        <div className="h-3 w-full rounded bg-ink/10 dark:bg-white/10" />
        <div className="h-3 w-5/6 rounded bg-ink/10 dark:bg-white/10" />
      </div>
      <div className="mt-5 h-10 w-32 rounded-xl bg-ink/10 dark:bg-white/10" />
    </div>
  );
}

function LoadingState({ count = 3, label = "Loading..." }) {
  return (
    <div role="status" aria-live="polite">
      <div className="mb-6 flex items-center gap-3 text-ink/70 dark:text-cream/70">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink/20 border-t-ink dark:border-white/20 dark:border-t-mint" />
        <span className="font-medium">{label}</span>
      </div>
      <div className="grid animate-pulse gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    </div>
  );
}

export default LoadingState;
