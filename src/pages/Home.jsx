import { useState } from "react";
import Button from "../components/Button";
import EyeButton from "../components/EyeButton";
import ScrollStory from "../components/ScrollStory";
import SectionHeading from "../components/SectionHeading";
import ProgramHoverList from "../components/ProgramHoverList";
import CourseCard from "../components/CourseCard";
import EnrollmentModal from "../components/EnrollmentModal";
import NoticeCard from "../components/NoticeCard";
import EventCard from "../components/EventCard";
import DataState from "../components/DataState";
import EmptyState from "../components/EmptyState";
import Band from "../components/Band";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import programs from "../data/programs";
import useCourses from "../hooks/useCourses";
import useNotices from "../hooks/useNotices";
import useEvents from "../hooks/useEvents";
import { isUpcoming } from "../utils/events";

const bentoTiles = [
  {
    icon: "graduation-cap",
    label: "Training",
    note: "Skills and workshops",
    span: "row-span-2",
    tile: "bg-linear-to-br from-ink to-emerald-700 text-white",
    iconBox: "bg-white/15 text-mint",
  },
  {
    icon: "sprout",
    label: "Leadership",
    note: "Grow and guide",
    span: "",
    tile: "bg-white/80 text-ink dark:bg-ink-soft/80 dark:text-white",
    iconBox: "bg-ink/5 text-ink dark:bg-white/10 dark:text-mint",
  },
  {
    icon: "users",
    label: "Community",
    note: "Learn together",
    span: "",
    tile: "bg-linear-to-br from-sky/70 to-mint/70 text-ink dark:from-sky/20 dark:to-mint/20 dark:text-white",
    iconBox: "bg-white/60 text-ink dark:bg-white/10 dark:text-mint",
  },
  {
    icon: "lightbulb",
    label: "Innovation",
    note: "Build new ideas",
    span: "col-span-2",
    tile: "bg-white/80 text-ink dark:bg-ink-soft/80 dark:text-white",
    iconBox: "bg-coral/15 text-coral dark:bg-coral/20",
  },
];

// Shows a dash while data is loading or if the request failed
function countText(state) {
  return state.loading || state.error ? "–" : state.data.length;
}

function Home() {
  const coursesState = useCourses();
  const noticesState = useNotices();
  const eventsState = useEvents();
  const [selectedCourse, setSelectedCourse] = useState(null);

  const featuredCourses = coursesState.data.slice(0, 3);

  const latestNotices = [...noticesState.data]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const upcomingEvents = eventsState.data
    .filter((event) => isUpcoming(event))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <>
      {/* 1. Hero: pinned scroll story */}
      <ScrollStory />

      {/* Stats strip (live counts from the API) */}
      <Reveal variant="zoom" className="relative z-10 mx-auto -mt-20 max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-2 divide-y divide-ink/10 rounded-3xl bg-white/85 p-2 shadow-2xl shadow-ink/10 ring-1 ring-ink/10 backdrop-blur-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-white/10 dark:bg-ink-soft/85 dark:ring-white/10">
          {[
            { value: programs.length, label: "Programs" },
            { value: countText(coursesState), label: "Courses" },
            { value: countText(noticesState), label: "Notices" },
            { value: countText(eventsState), label: "Events" },
          ].map((stat) => (
            <div key={stat.label} className="px-2 py-5 text-center sm:py-7">
              <p className="font-display text-3xl text-ink sm:text-5xl dark:text-mint">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink/60 sm:text-sm dark:text-cream/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-ink/60 dark:text-cream/60">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-leaf" />
          </span>
          Live from the API: course, notice, and event counts are fetched with the Fetch API.
        </p>
      </Reveal>

      {/* 2. About preview */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
        <Reveal variant="left">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink shadow-sm ring-1 ring-ink/10 backdrop-blur dark:bg-white/5 dark:text-mint dark:ring-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            Who we are
          </p>
          <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl lg:text-5xl dark:text-white">
            About YSSE
          </h2>
          <p className="mb-8 mt-5 text-lg leading-relaxed text-ink/70 dark:text-cream/70">
            Placeholder text giving a short overview of YSSE's purpose and
            activities. This will be replaced with verified information.
          </p>
          <Button to="/about" variant="outline">
            Learn More
          </Button>
        </Reveal>

        <div className="grid auto-rows-fr grid-cols-2 gap-4">
          {bentoTiles.map((tile, index) => (
            <Reveal
              key={tile.label}
              variant="zoom"
              delay={index * 100}
              className={tile.span}
            >
              <div
                className={`flex h-full min-h-36 flex-col justify-between rounded-3xl p-5 shadow-lg shadow-ink/5 ring-1 ring-ink/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:ring-white/10 ${tile.tile}`}
              >
                <span
                  className={`grid h-11 w-11 place-items-center rounded-2xl ${tile.iconBox}`}
                >
                  <Icon name={tile.icon} className="h-6 w-6" />
                </span>
                <div className="mt-6">
                  <p className="font-display text-lg">{tile.label}</p>
                  <p className="text-sm opacity-70">{tile.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Programs & activities */}
      <Band>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="What we offer"
            title="Programs & Activities"
            subtitle="Hover over a row to explore our sample programs."
          />
          <ProgramHoverList programs={programs} />
          <Reveal variant="zoom" className="mt-12 text-center">
            <Button to="/programs">View All Programs</Button>
          </Reveal>
        </div>
      </Band>

      {/* 4. Featured Courses (from the API) */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Learn & grow"
          title="Featured Courses"
          subtitle="Sample skill-building tracks loaded from the API."
        />
        <DataState
          loading={coursesState.loading}
          error={coursesState.error}
          onRetry={coursesState.retry}
          isEmpty={coursesState.data.length === 0}
          loadingCount={3}
          loadingLabel="Loading featured courses..."
          errorTitle="We couldn't load the featured courses"
          empty={{
            icon: "graduation-cap",
            title: "No courses available",
            message: "There are no courses right now. Please check back later.",
          }}
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onEnroll={(c) => setSelectedCourse(c)}
              />
            ))}
          </div>
          <Reveal variant="zoom" className="mt-12 text-center">
            <Button to="/courses">View All Courses</Button>
          </Reveal>
        </DataState>
      </section>

      {/* 5. Latest notices (from the API) */}
      <Band>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Stay updated"
                title="Latest Notices"
                subtitle="Sample announcements loaded from the API."
              />
              <Reveal variant="left">
                <Button to="/notices">View All Notices</Button>
              </Reveal>
            </div>

            <div className="lg:col-span-2">
              <DataState
                loading={noticesState.loading}
                error={noticesState.error}
                onRetry={noticesState.retry}
                isEmpty={noticesState.data.length === 0}
                loadingCount={3}
                loadingLabel="Loading latest notices..."
                errorTitle="We couldn't load the latest notices"
                empty={{
                  icon: "inbox",
                  title: "No notices available",
                  message: "There are no notices right now. Please check back later.",
                }}
              >
                <div className="space-y-5">
                  {latestNotices.map((notice, index) => (
                    <NoticeCard
                      key={notice.id}
                      notice={notice}
                      delay={index * 120}
                    />
                  ))}
                </div>
              </DataState>
            </div>
          </div>
        </div>
      </Band>

      {/* 6. Upcoming events (from the API) */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Mark your calendar"
          title="Upcoming Events"
          subtitle="Sample events loaded from the API."
        />
        <DataState
          loading={eventsState.loading}
          error={eventsState.error}
          onRetry={eventsState.retry}
          isEmpty={eventsState.data.length === 0}
          loadingCount={3}
          loadingLabel="Loading upcoming events..."
          errorTitle="We couldn't load the events"
          empty={{
            icon: "calendar",
            title: "No events available",
            message: "There are no events right now. Please check back later.",
          }}
        >
          {upcomingEvents.length === 0 ? (
            <EmptyState
              icon="calendar"
              title="No upcoming events"
              message="There are no upcoming events right now. Please check back soon."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event, index) => (
                <EventCard
                  key={event.id}
                  event={event}
                  delay={index * 120}
                />
              ))}
            </div>
          )}
          <Reveal variant="zoom" className="mt-12 text-center">
            <Button to="/events">View All Events</Button>
          </Reveal>
        </DataState>
      </section>

      {/* 7. Call to action */}
      <section className="px-4 pb-24 pt-8 sm:px-6">
        <Reveal variant="zoom" className="mx-auto max-w-5xl">
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-linear-to-br from-ink-deep via-ink to-emerald-700 px-6 py-16 text-center shadow-2xl shadow-ink/30 sm:px-12">
            <div className="absolute -left-16 -top-16 -z-10 h-64 w-64 animate-blob rounded-full bg-coral/25 blur-3xl" />
            <div className="absolute -bottom-20 -right-16 -z-10 h-72 w-72 animate-blob rounded-full bg-sky/25 blur-3xl [animation-delay:-9s]" />
            <div className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:26px_26px]" />
            <h2 className="font-display text-3xl text-white sm:text-5xl">
              Get Involved
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-cream/80">
              Explore opportunities or reach out to learn more about YSSE.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <EyeButton to="/programs" colorway="mint">
                Explore Programs
              </EyeButton>
              <EyeButton to="/contact" colorway="coral" eyes={1}>
                Contact Us
              </EyeButton>
            </div>
          </div>
        </Reveal>
      </section>

      {selectedCourse && (
        <EnrollmentModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </>
  );
}

export default Home;
