import Button from "./Button";
import Icon from "./Icon";

function ErrorState({ title = "Something went wrong", message, detail, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-3xl border border-red-200 bg-red-50 px-6 py-12 text-center dark:border-red-400/30 dark:bg-red-500/10"
    >
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-300">
        <Icon name="alert-circle" className="h-8 w-8" />
      </span>
      <p className="mt-5 font-display text-2xl text-red-800 dark:text-red-200">
        {title}
      </p>
      <p className="mt-2 max-w-md text-red-700 dark:text-red-200/80">
        {message}
      </p>
      {detail && (
        <p className="mt-2 text-xs text-red-700/70 dark:text-red-200/60">
          Details: {detail}
        </p>
      )}
      {onRetry && (
        <Button onClick={onRetry} className="mt-6">
          Retry
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
