import { useState } from "react";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import Band from "../components/Band";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import IconBadge from "../components/IconBadge";
import { activities, impactItems, faqs } from "../data/about";

function About() {
  const [openFaq, setOpenFaq] = useState(1);

  function toggleFaq(id) {
    setOpenFaq(openFaq === id ? null : id);
  }

  return (
    <>
      <PageHeader
        title="About YSSE"
        subtitle="Learn who we are and what we do"
      />

      {/* 1. Introduction */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <SectionHeading
          eyebrow="Introduction"
          title="Who We Are"
          subtitle="Placeholder introduction to YSSE, explaining its purpose and overall activities. Replace this with the official description."
          align="center"
        />
      </section>

      {/* 2. Mission & Vision */}
      <Band>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <Reveal variant="left" className="h-full">
            <div className="relative h-full overflow-hidden rounded-3xl bg-linear-to-br from-ink to-ink-soft p-8 text-white shadow-xl sm:p-10">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-leaf/25 blur-2xl" />
              <div className="relative">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-mint">
                  <Icon name="target" className="h-7 w-7" />
                </span>
                <h2 className="mt-5 font-display text-3xl">Our Mission</h2>
                <p className="mt-3 text-lg text-cream/80">
                  Placeholder mission statement. Replace with the official text.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal variant="right" delay={120} className="h-full">
            <div className="relative h-full overflow-hidden rounded-3xl bg-linear-to-br from-sky/60 to-mint/60 p-8 text-ink shadow-xl sm:p-10 dark:from-ink-soft dark:to-ink dark:text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/40 blur-2xl dark:bg-sky/20" />
              <div className="relative">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/50 text-ink dark:bg-white/10 dark:text-mint">
                  <Icon name="eye" className="h-7 w-7" />
                </span>
                <h2 className="mt-5 font-display text-3xl">Our Vision</h2>
                <p className="mt-3 text-lg text-ink/80 dark:text-cream/80">
                  Placeholder vision statement. Replace with the official text.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Band>

      {/* 3. What we do */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Our work"
          title="What We Do"
          subtitle="Our main areas of work (placeholder descriptions)."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((item, index) => (
            <Reveal key={item.id} delay={index * 120} className="h-full">
              <article className="group h-full rounded-2xl border border-ink/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-leaf/60 hover:shadow-xl dark:border-white/10 dark:bg-ink-soft dark:hover:border-mint/50">
                <IconBadge
                  name={item.icon}
                  size="lg"
                  className="transition duration-300 group-hover:scale-110 group-hover:-rotate-6"
                />
                <h3 className="mt-5 font-display text-xl text-ink dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-ink/70 dark:text-cream/70">
                  {item.description}
                </p>
                <p className="mt-3 text-sm text-ink/60 dark:text-cream/60">
                  {item.details}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Impact */}
      <Band>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our impact"
            title="Impact & Achievements"
            subtitle="Figures below are placeholders until verified information is available."
          />
          <div className="grid gap-6 sm:grid-cols-3">
            {impactItems.map((item, index) => (
              <Reveal
                key={item.id}
                variant="zoom"
                delay={index * 120}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-ink/10 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-ink-soft">
                  <p className="bg-linear-to-r from-ink to-emerald-600 bg-clip-text font-display text-3xl text-transparent dark:from-mint dark:to-sky">
                    {item.value}
                  </p>
                  <p className="mt-2 text-ink/70 dark:text-cream/70">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Band>

      {/* 5. Quick answers */}
      <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Quick Answers" align="center" />
        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openFaq === item.id;
            return (
              <Reveal key={item.id} delay={index * 100}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition dark:bg-ink-soft ${
                    isOpen
                      ? "border-leaf dark:border-mint/60"
                      : "border-ink/10 dark:border-white/10"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-lg font-semibold text-ink hover:bg-sky/20 dark:text-white dark:hover:bg-white/5"
                  >
                    {item.question}
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-mint transition-transform duration-300 dark:bg-mint dark:text-ink-deep ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Icon name="plus" className="h-4 w-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-5 text-ink/70 dark:text-cream/70">
                      {item.answer}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 6. Get involved */}
      <section className="relative isolate overflow-hidden py-28 text-center">
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-ink via-ink-soft to-ink-deep [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_40%)] [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
        <div className="absolute -left-20 top-10 -z-10 h-64 w-64 animate-blob rounded-full bg-leaf/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 -z-10 h-72 w-72 animate-blob rounded-full bg-sky/20 blur-3xl [animation-delay:-9s]" />
        <Reveal variant="zoom" className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-display text-3xl text-white sm:text-5xl">
            Get Involved
          </h2>
          <p className="mt-4 text-lg text-cream/80">
            Explore our programs or contact us to learn more.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/programs" variant="light">
              Explore Programs
            </Button>
            <Button
              to="/contact"
              variant="outline"
              className="border-mint text-mint hover:bg-mint hover:text-ink-deep"
            >
              Contact Us
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export default About;
