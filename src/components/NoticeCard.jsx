import { useState } from "react";
import Badge from "./Badge";
import Button from "./Button";
import IconBadge from "./IconBadge";
import Reveal from "./Reveal";

const icons = {
  Announcement: "megaphone",
  Internship: "briefcase",
  Training: "book-open",
  Recruitment: "user-plus",
  General: "calendar",
};

const statusStyles = {
  Published:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  Important:
    "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  Closed: "bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-cream/70",
};

function NoticeCard({ notice, delay = 0 }) {
  const [expanded, setExpanded] = useState(false);

  const formattedDate = new Date(notice.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col items-start gap-3 rounded-3xl bg-white/80 p-6 shadow-lg shadow-ink/5 ring-1 ring-ink/5 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink/10 dark:bg-ink-soft/80 dark:ring-white/10">
        <div className="flex w-full items-center justify-between gap-3">
          <IconBadge
            name={icons[notice.category] || "megaphone"}
            size="sm"
            className="transition duration-300 group-hover:scale-110 group-hover:-rotate-6"
          />
          <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink/70 dark:bg-white/10 dark:text-cream/70">
            {formattedDate}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge>{notice.category}</Badge>
          {notice.status && (
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                statusStyles[notice.status] || statusStyles.Published
              }`}
            >
              {notice.status}
            </span>
          )}
        </div>

        <h3 className="font-display text-xl text-ink dark:text-white">
          {notice.title}
        </h3>
        <p className="text-ink/70 dark:text-cream/70">{notice.description}</p>

        {expanded && (
          <p className="rounded-2xl bg-sky/20 p-3 text-sm italic text-ink dark:bg-white/10 dark:text-cream">
            Sample content: the full notice text would appear here.
          </p>
        )}

        <Button
          variant="outline"
          className="mt-auto px-5 py-2.5 text-sm"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show Less" : "Read More"}
        </Button>
      </article>
    </Reveal>
  );
}

export default NoticeCard;
