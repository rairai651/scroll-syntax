import EyeButton from "../components/EyeButton";

function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="bg-linear-to-r from-ink to-emerald-600 bg-clip-text font-display text-8xl text-transparent sm:text-9xl dark:from-mint dark:to-sky">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl text-ink sm:text-4xl dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-3 text-lg text-ink/70 dark:text-cream/70">
        The page you are looking for does not exist or has been moved.
      </p>
      <EyeButton to="/" colorway="coral" className="mt-8">
        Go to Home
      </EyeButton>
    </section>
  );
}

export default NotFound;
