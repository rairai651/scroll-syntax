import Button from "./Button";
import IconBadge from "./IconBadge";

function EmptyState({ icon = "inbox", title, message, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-ink/25 bg-white/70 px-6 py-14 text-center backdrop-blur-sm dark:border-white/20 dark:bg-ink-soft/50">
      <IconBadge name={icon} size="lg" />
      <p className="mt-5 font-display text-2xl text-ink dark:text-white">
        {title}
      </p>
      <p className="mt-2 text-ink/70 dark:text-cream/70">{message}</p>
      {actionLabel && (
        <Button variant="outline" onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
