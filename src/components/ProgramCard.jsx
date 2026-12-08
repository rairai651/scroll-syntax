import Button from "./Button";
import Icon from "./Icon";
import ProgramArt from "./ProgramArt";
import Reveal from "./Reveal";

// featured = a wide card (image on the left on large screens)
function ProgramCard({ program, delay = 0, featured = false }) {
  return (
    <Reveal delay={delay} className={`h-full ${featured ? "lg:col-span-2" : ""}`}>
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-3xl bg-white/80 shadow-lg shadow-ink/5 ring-1 ring-ink/5 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink/10 dark:bg-ink-soft/80 dark:ring-white/10 ${
          featured ? "lg:flex-row" : ""
        }`}
      >
        <div
          className={`relative h-52 overflow-hidden ${
            featured ? "lg:h-auto lg:min-h-72 lg:w-5/12 lg:shrink-0" : ""
          }`}
        >
          <div className="h-full w-full transition duration-500 group-hover:scale-105">
            {program.image ? (
              <img
                src={program.image}
                alt={program.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <ProgramArt category={program.category} />
            )}
          </div>
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur">
            {program.category}
          </span>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink-deep/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            <Icon name="clock" className="h-3.5 w-3.5" />
            {program.duration}
          </span>
        </div>

        <div
          className={`flex flex-1 flex-col items-start gap-3 p-7 ${
            featured ? "lg:justify-center" : ""
          }`}
        >
          <h3
            className={`font-display text-ink dark:text-white ${
              featured ? "text-2xl" : "text-xl"
            }`}
          >
            {program.title}
          </h3>
          <p className="text-ink/70 dark:text-cream/70">
            {program.shortDescription}
          </p>
          <Button
            to={`/programs/${program.id}`}
            className={featured ? "mt-2" : "mt-auto"}
          >
            View Details
            <Icon
              name="arrow-right"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Button>
        </div>
      </article>
    </Reveal>
  );
}

export default ProgramCard;
