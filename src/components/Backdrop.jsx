import LetterGlitch from "./LetterGlitch";

function Backdrop({ theme = "light" }) {
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {isDark ? (
        <div className="relative h-full w-full">
          <LetterGlitch
            glitchColors={["#ffffff", "#61dca3"]}
            glitchAmount={0.5}
            speed={1}
            flow={0.5}
            clickEffect="tear"
            baseOpacity={0.27}
            characters="01"
            centerFade={0.25}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(97,220,163,0.08),transparent_65%)]" />
        </div>
      ) : (
        <div className="relative h-full w-full">
          <LetterGlitch
            glitchColors={["#0f4c5c", "#059669"]}
            glitchAmount={0.5}
            speed={1}
            flow={0.5}
            clickEffect="tear"
            baseOpacity={0.22}
            characters="01"
            centerFade={0.25}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(16,185,129,0.12),transparent_65%)]" />
        </div>
      )}
    </div>
  );
}

export default Backdrop;
