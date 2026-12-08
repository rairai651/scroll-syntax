import { Link, useParams } from "react-router-dom";
import programs from "../data/programs";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import ProgramCard from "../components/ProgramCard";
import ProgramArt from "../components/ProgramArt";
import Button from "../components/Button";
import Band from "../components/Band";
import Icon from "../components/Icon";
import IconBadge from "../components/IconBadge";
import Reveal from "../components/Reveal";

function ProgramDetails() {
  const { id } = useParams();
  const program = programs.find((item) => item.id === Number(id));

  if (!program) {
    return (
      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <IconBadge name="compass" size="lg" />
        <h1 className="mt-6 font-display text-4xl text-ink sm:text-5xl dark:text-white">
          Program Not Found
        </h1>
        <p className="mt-3 text-lg text-ink/70 dark:text-cream/70">
          Sorry, no program exists with the ID "{id}".
        </p>
        <Button to="/programs" className="mt-8">
          <Icon name="arrow-left" className="h-4 w-4" />
          Back to Programs
        </Button>
      </section>
    );
  }

  const related = programs.filter((item) => item.id !== program.id).slice(0, 3);

  const facts = [
    { icon: "tag", label: "Category", value: program.category },
    { icon: "clock", label: "Duration", value: program.duration },
    { icon: "map-pin", label: "Mode", value: program.mode },
    { icon: "shield-check", label: "Eligibility", value: program.eligibility },
  ];

  return (
    <>
      <PageHeader title={program.title} subtitle={program.category} />

      <section className="mx-auto -mt-10 max-w-6xl px-4 pb-20 sm:px-6">
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:-translate-x-1 hover:text-emerald-700 dark:text-mint dark:hover:text-white"
        >
          <Icon name="arrow-left" className="h-4 w-4" />
          Back to Programs
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="h-72 overflow-hidden rounded-3xl shadow-xl sm:h-96 lg:sticky lg:top-24">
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
          </div>

          <Reveal variant="right" className="lg:col-span-3">
            <h2 className="font-display text-3xl text-ink dark:text-white">
              About this program
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/70 dark:text-cream/70">
              {program.fullDescription}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-ink-soft"
                >
                  <IconBadge name={fact.icon} size="sm" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink/50 dark:text-cream/50">
                      {fact.label}
                    </p>
                    <p className="font-medium text-ink dark:text-white">
                      {fact.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-xl bg-sky/30 px-4 py-3 text-sm italic text-ink dark:bg-white/10 dark:text-cream">
              This is sample information for demonstration only.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact">Ask About This Program</Button>
              <Button to="/programs" variant="outline">
                <Icon name="arrow-left" className="h-4 w-4" />
                Back to Programs
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Band>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Keep exploring" title="More Programs" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <ProgramCard key={item.id} program={item} delay={index * 120} />
            ))}
          </div>
        </div>
      </Band>
    </>
  );
}

export default ProgramDetails;
