import Badge from "./Badge";
import Icon from "./Icon";
import Reveal from "./Reveal";
import { isUpcoming } from "../utils/events";

function EventCard({ event, delay = 0 }) {
  const upcoming = isUpcoming(event);
  const date = new Date(`${event.date}T00:00:00`);
  const day = date.getDate();
  const month = date.toLocaleDateString("en-GB", { month: "short" });
  const year = date.getFullYear();

  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`group flex h-full gap-4 rounded-3xl p-5 shadow-lg shadow-ink/5 ring-1 ring-ink/5 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink/10 dark:ring-white/10 ${
          upcoming
            ? "bg-white/80 dark:bg-ink-soft/80"
            : "bg-white/50 dark:bg-ink-soft/50"
        }`}
      >
        <div
          className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl shadow-md transition duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
            upcoming
              ? "bg-linear-to-br from-coral to-sun text-white dark:from-mint dark:to-leaf dark:text-ink-deep"
              : "bg-slate-300 text-slate-700 dark:bg-white/10 dark:text-cream/70"
          }`}
        >
          <span className="font-display text-3xl leading-none">{day}</span>
          <span className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wide">
            {month} {year}
          </span>
        </div>

        <div className="flex flex-col items-start gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{event.category}</Badge>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                upcoming
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-cream/70"
              }`}
            >
              {upcoming ? "Upcoming" : "Past"}
            </span>
          </div>
          <h3 className="font-display text-lg text-ink dark:text-white">
            {event.title}
          </h3>
          <p className="text-sm text-ink/70 dark:text-cream/70">
            {event.description}
          </p>
          <p className="flex items-center gap-2 text-sm text-ink/70 dark:text-cream/70">
            <Icon name="clock" className="h-4 w-4 shrink-0" />
            {event.time}
          </p>
          <p className="flex items-center gap-2 text-sm text-ink/70 dark:text-cream/70">
            <Icon name="map-pin" className="h-4 w-4 shrink-0" />
            {event.location}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export default EventCard;
