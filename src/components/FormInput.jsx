import FormError from "./FormError";

function FormInput({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  onFocus,
  onBlur,
  placeholder,
  required = false,
  error,
  helpText,
  as = "input",
  rows = 4,
  children,
}) {
  const errorId = `${id}-error`;
  const baseClass =
    "mt-1.5 w-full rounded-xl border bg-cream/40 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/45 transition-colors focus:bg-white focus:outline-none dark:bg-[#071820] dark:text-white dark:placeholder:text-cream/45 dark:focus:bg-[#0d2631] dark:[color-scheme:dark] " +
    (error
      ? "border-rose-500 focus:border-rose-600 dark:border-rose-400 dark:focus:border-rose-300"
      : "border-ink/15 focus:border-ink dark:border-white/15 dark:focus:border-mint");

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-ink dark:text-white"
        >
          {label}{" "}
          {required ? (
            <span className="text-rose-600 dark:text-rose-300" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="text-xs font-normal text-ink/55 dark:text-cream/55">
              (Optional)
            </span>
          )}
        </label>
        {helpText && (
          <span className="text-xs text-ink/55 dark:text-cream/60">
            {helpText}
          </span>
        )}
      </div>

      {as === "select" ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={baseClass}
        >
          {children}
        </select>
      ) : as === "textarea" ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={baseClass}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={baseClass}
        />
      )}

      <FormError id={errorId} message={error} />
    </div>
  );
}

export default FormInput;
