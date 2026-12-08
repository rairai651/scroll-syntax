import Icon from "./Icon";

const boxSizes = {
  sm: "h-10 w-10 rounded-xl",
  md: "h-12 w-12 rounded-xl",
  lg: "h-16 w-16 rounded-2xl",
};

const iconSizes = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

function IconBadge({ name, size = "md", className = "" }) {
  return (
    <span
      className={`grid shrink-0 place-items-center bg-linear-to-br from-sky/60 to-mint/60 text-ink dark:from-mint/20 dark:to-sky/20 dark:text-mint ${boxSizes[size]} ${className}`}
    >
      <Icon name={name} className={iconSizes[size]} />
    </span>
  );
}

export default IconBadge;
