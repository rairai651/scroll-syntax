import { useState } from "react";
import Button from "./Button";
import Icon from "./Icon";
import ProgramArt from "./ProgramArt";
import Reveal from "./Reveal";

// A big numbered list. The active row (hovered, focused or tapped) darkens,
// opens taller with its description, and swings its picture in from a steep
// angle to settle at a slight lean.
function ProgramHoverList({ programs }) {
  const [activeId, setActiveId] = useState(programs[0]?.id);

  // Calculated, not stored: if the active program is filtered out, open the first one
  const openId = programs.some((program) => program.id === activeId)
    ? activeId
    : programs[0]?.id;

  return (
    <ul className="overflow-hidden rounded-3xl bg-white/70 shadow-xl shadow-ink/5 ring-1 ring-ink/10 backdrop-blur dark:bg-ink-soft/70 dark:ring-white/10">
      {programs.map((program, index) => {
        const open = program.id === openId;
        const number = String(index + 1).padStart(2, "0");

        return (
          <li
            key={program.id}
            className="border-t border-ink/10 first:border-t-0 dark:border-white/10"
          >
            <Reveal delay={Math.min(index, 4) * 80}>
              <div
                onMouseEnter={() => setActiveId(program.id)}
                className={`transition-colors duration-500 ${
                  open
                    ? "bg-ink-deep text-white"
                    : "text-ink hover:bg-white/60 dark:text-white dark:hover:bg-white/5"
                }`}
              >
                {/* Row header */}
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActiveId(program.id)}
                  onFocus={() => setActiveId(program.id)}
                  className="flex w-full items-center gap-4 px-5 py-6 text-left sm:gap-8 sm:px-8 sm:py-8"
                >
                  <span
                    className={`font-display text-3xl transition-colors duration-500 sm:text-5xl ${
                      open ? "text-mint" : "text-ink/25 dark:text-white/25"
                    }`}
                  >
                    {number}
                  </span>
                  <span className="flex-1 font-display text-xl leading-tight sm:text-3xl lg:text-4xl">
                    {program.title}
                  </span>
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition duration-500 ${
                      open
                        ? "-rotate-45 bg-mint text-ink-deep"
                        : "bg-ink text-white dark:bg-white/10"
                    }`}
                  >
                    <Icon name="arrow-right" className="h-5 w-5" />
                  </span>
                </button>

                {/* Expanding area */}
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="grid items-center gap-8 px-5 pb-8 sm:px-8 md:grid-cols-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-mint ring-1 ring-white/15">
                            {program.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-cream/80 ring-1 ring-white/15">
                            <Icon name="clock" className="h-3.5 w-3.5" />
                            {program.duration}
                          </span>
                        </div>
                        <p className="mt-4 max-w-md text-lg text-cream/75">
                          {program.shortDescription}
                        </p>
                        <Button
                          to={`/programs/${program.id}`}
                          variant="light"
                          className="mt-6"
                        >
                          View Details
                          <Icon name="arrow-right" className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Picture: swings in from a steep angle, settles at a lean */}
                      <div className="[perspective:1100px]">
                        <div
                          className={`ml-auto h-52 w-full max-w-md overflow-hidden rounded-2xl shadow-2xl shadow-black/40 ring-1 ring-white/10 transition duration-700 ease-[cubic-bezier(0.2,0.9,0.3,1.15)] ${
                            open
                              ? "opacity-100 [transform:rotateZ(-4deg)]"
                              : "opacity-0 [transform:rotateY(-75deg)_rotateX(18deg)_rotateZ(10deg)]"
                          }`}
                        >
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
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

export default ProgramHoverList;
