function PageHeader({ title, subtitle }) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-ink-deep via-ink to-emerald-800 [-webkit-mask-image:linear-gradient(to_bottom,black_72%,transparent)] [mask-image:linear-gradient(to_bottom,black_72%,transparent)]" />
      <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-leaf/20 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 text-center sm:px-6 sm:pt-16">
        <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-base text-cream/75 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export default PageHeader;
