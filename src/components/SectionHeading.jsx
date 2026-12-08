import Reveal from "./Reveal";

function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const center = align === "center";

  return (
    <Reveal className={`mb-10 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink shadow-sm ring-1 ring-ink/10 backdrop-blur dark:bg-white/5 dark:text-mint dark:ring-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl lg:text-5xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-lg text-ink/70 dark:text-cream/70 ${
            center ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export default SectionHeading;
