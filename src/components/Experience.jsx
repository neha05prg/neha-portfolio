import { experience } from "../data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-cream/10 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading index="05" eyebrow="Path" title="My Experience" />
        <ol className="mt-16 space-y-0">
          {experience.map((item) => (
            <Reveal key={item.role} as="li" className="grid gap-6 border-t border-cream/10 py-10 md:grid-cols-12">
              <p className="text-sm uppercase tracking-[0.18em] text-blush md:col-span-3">{item.dates}</p>
              <div className="md:col-span-9">
                <h3 className="font-display text-4xl text-cream md:text-5xl">{item.role}</h3>
                <p className="mt-2 text-lg text-cream/80">{item.org}</p>
                <p className="mt-5 max-w-2xl leading-relaxed text-mist">{item.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.focus.map((focus) => (
                    <li
                      key={focus}
                      className="border border-cream/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-cream/75"
                    >
                      {focus}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.22em]">
          <a href="#education" className="text-mist transition hover:text-cream">
            Education
          </a>
          <a href="#certifications" className="text-mist transition hover:text-cream">
            Certifications
          </a>
        </div>
      </div>
    </section>
  );
}
