import { useState } from "react";
import PageHeader from "../components/PageHeader";
import EventCard from "../components/EventCard";
import DataState from "../components/DataState";
import EmptyState from "../components/EmptyState";
import FilterChip from "../components/FilterChip";
import Button from "../components/Button";
import useEvents from "../hooks/useEvents";
import { isUpcoming } from "../utils/events";

const statusOptions = ["All", "Upcoming", "Past"];

function Events() {
  // Data from the API, plus loading and error information
  const { data: events, loading, error, retry } = useEvents();

  // Filter controls
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  // Everything below is calculated from the data and the two filters
  const categories = ["All", ...new Set(events.map((event) => event.category))];

  const filtered = events.filter((event) => {
    const matchesCategory = category === "All" || event.category === category;
    const matchesStatus =
      status === "All" || (status === "Upcoming") === isUpcoming(event);
    return matchesCategory && matchesStatus;
  });

  const upcoming = filtered
    .filter((event) => isUpcoming(event))
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = filtered
    .filter((event) => !isUpcoming(event))
    .sort((a, b) => b.date.localeCompare(a.date));

  const hasFilters = category !== "All" || status !== "All";
  const noUpcomingAtAll = !events.some((event) => isUpcoming(event));

  function categoryCount(name) {
    return name === "All"
      ? events.length
      : events.filter((event) => event.category === name).length;
  }

  function statusCount(name) {
    if (name === "All") return events.length;
    return events.filter((event) => (name === "Upcoming") === isUpcoming(event))
      .length;
  }

  function handleReset() {
    setCategory("All");
    setStatus("All");
  }

  return (
    <>
      <PageHeader
        title="Events"
        subtitle="Sample events loaded from the API"
      />

      <section className="mx-auto -mt-10 max-w-6xl px-4 pb-20 sm:px-6">
        <DataState
          loading={loading}
          error={error}
          onRetry={retry}
          isEmpty={events.length === 0}
          loadingCount={6}
          loadingLabel="Loading events..."
          errorTitle="We couldn't load the events"
          empty={{
            icon: "calendar",
            title: "No events available",
            message: "There are no events right now. Please check back later.",
          }}
        >
          <div className="rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-lg backdrop-blur sm:p-5 dark:border-white/10 dark:bg-ink-soft/90">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-cream/50">
              Status
            </p>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((name) => (
                <FilterChip
                  key={name}
                  active={status === name}
                  count={statusCount(name)}
                  onClick={() => setStatus(name)}
                >
                  {name}
                </FilterChip>
              ))}
            </div>

            <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-cream/50">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((name) => (
                <FilterChip
                  key={name}
                  active={category === name}
                  count={categoryCount(name)}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </FilterChip>
              ))}
            </div>

            {hasFilters && (
              <Button
                variant="outline"
                onClick={handleReset}
                className="mt-4 px-4 py-2 text-sm"
              >
                Reset Filters
              </Button>
            )}
          </div>

          <p className="mb-8 mt-6 text-sm text-ink/60 dark:text-cream/60">
            Showing {filtered.length} of {events.length} events. All events are
            sample content for practice.
          </p>

          {filtered.length === 0 ? (
            status === "Upcoming" && noUpcomingAtAll ? (
              <EmptyState
                icon="calendar"
                title="No upcoming events"
                message="There are no upcoming events right now. Please check back soon."
                actionLabel="Show All Events"
                onAction={handleReset}
              />
            ) : (
              <EmptyState
                icon="search"
                title="No events match your filters"
                message="Try a different category or status."
                actionLabel="Reset Filters"
                onAction={handleReset}
              />
            )
          ) : (
            <div className="space-y-12">
              {status !== "Past" && (
                <div>
                  <h2 className="mb-5 font-display text-2xl text-ink dark:text-white">
                    Upcoming Events
                    <span className="ml-3 text-base text-ink/50 dark:text-cream/50">
                      {upcoming.length}
                    </span>
                  </h2>
                  {upcoming.length === 0 ? (
                    <EmptyState
                      icon="calendar"
                      title="No upcoming events"
                      message={
                        noUpcomingAtAll
                          ? "There are no upcoming events right now. Please check back soon."
                          : "No upcoming events match your filters."
                      }
                    />
                  ) : (
                    <div className="grid gap-6 md:grid-cols-2">
                      {upcoming.map((event, index) => (
                        <EventCard
                          key={event.id}
                          event={event}
                          delay={(index % 2) * 120}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {status !== "Upcoming" && past.length > 0 && (
                <div>
                  <h2 className="mb-5 font-display text-2xl text-ink dark:text-white">
                    Past Events
                    <span className="ml-3 text-base text-ink/50 dark:text-cream/50">
                      {past.length}
                    </span>
                  </h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    {past.map((event, index) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        delay={(index % 2) * 120}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DataState>
      </section>
    </>
  );
}

export default Events;
