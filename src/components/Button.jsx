import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf";

const variants = {
  primary:
    "bg-linear-to-r from-ink to-emerald-600 text-white shadow-lg shadow-ink/25 hover:shadow-xl hover:shadow-emerald-600/30 dark:from-mint dark:to-leaf dark:text-ink-deep dark:shadow-leaf/20",
  outline:
    "border-2 border-ink/80 bg-transparent text-ink hover:bg-ink hover:text-white dark:border-mint dark:text-mint dark:hover:bg-mint dark:hover:text-ink-deep",
  light:
    "bg-white text-ink-deep shadow-lg shadow-black/10 hover:bg-mint",
};

function Button({
  to,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  children,
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export default Button;
