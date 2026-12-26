import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { profile, projects } from "../data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

function ProjectMedia({ project }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative aspect-[16/10] overflow-hidden ${project.tone}`}>
      {failed ? (
        <div className="flex h-full items-end p-6">
          <span className="font-display text-5xl text-cream/30">{project.title}</span>
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          onError={() => setFailed(true)}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-[#2a1016]/40 mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(null);
  const [repoNote, setRepoNote] = useState("");

  useEffect(() => {
    if (!active) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setActive(null);
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="work" className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          index="04"
          eyebrow="Selected work"
          title="Things I've Built"
          lede="Four projects across booking systems, machine learning, business software, and email forensics."
        />

        <div className="mt-16 flex flex-col gap-20 md:gap-28">
          {projects.map((project, index) => (
            <Reveal key={project.title}>
              <article className={`group grid items-center gap-8 lg:grid-cols-12 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="lg:col-span-7">
                  <ProjectMedia project={project} />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-blush">{project.index}</p>
                  <h3 className="mt-3 font-display text-5xl text-cream md:text-6xl">{project.title}</h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-mist">{project.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="border border-cream/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-cream/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Magnetic>
                      <button
                        type="button"
                        onClick={() => setActive(project)}
                        className="inline-flex items-center gap-2 bg-cream px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-ink transition hover:bg-blush"
                      >
                        View project
                        <ArrowUpRight size={14} />
                      </button>
                    </Magnetic>
                    {project.github ? (
                      <Magnetic>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 border border-cream/30 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-cream transition hover:border-cream/70"
                        >
                          GitHub
                          <ArrowUpRight size={14} />
                        </a>
                      </Magnetic>
                    ) : (
                      <Magnetic>
                        <button
                          type="button"
                          onClick={() =>
                            setRepoNote((current) => (current === project.title ? "" : project.title))
                          }
                          className="inline-flex items-center gap-2 border border-cream/30 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-cream transition hover:border-cream/70"
                        >
                          GitHub
                          <ArrowUpRight size={14} />
                        </button>
                      </Magnetic>
                    )}
                  </div>
                  {repoNote === project.title ? (
                    <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
                      A public repository link has not been added for this project.{" "}
                      <a href={profile.github} target="_blank" rel="noreferrer" className="text-cream underline decoration-wine underline-offset-4">
                        Open the GitHub profile
                      </a>
                      .
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-3 sm:items-center sm:p-8"
          role="presentation"
          onClick={() => setActive(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            className="max-h-[90svh] w-full max-w-3xl overflow-y-auto border border-cream/15 bg-charcoal"
            onClick={(event) => event.stopPropagation()}
          >
            <ProjectMedia project={active} />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-blush">{active.index}</p>
                  <h3 id="project-title" className="mt-2 font-display text-5xl text-cream">
                    {active.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="inline-flex h-11 w-11 items-center justify-center border border-cream/20 text-cream"
                  aria-label="Close project"
                >
                  <X size={18} />
                </button>
              </div>
              <ul className="mt-6 space-y-3 text-cream/85">
                {active.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {active.stack.map((item) => (
                  <li key={item} className="border border-cream/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-cream/80">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                {active.github ? (
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-cream px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-ink"
                  >
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <p className="text-sm text-mist">
                    A public repository link has not been added for this project.{" "}
                    <a className="text-cream underline decoration-wine underline-offset-4" href={profile.github} target="_blank" rel="noreferrer">
                      GitHub profile
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
