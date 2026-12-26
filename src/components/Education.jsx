import { education } from "../data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading index="06" eyebrow="Study" title="Education" />
        <ol className="relative mt-16 space-y-0 border-l border-cream/15 pl-8 md:pl-12">
          {education.map((item, index) => (
            <Reveal key={item.credential} as="li" delay={index * 0.08} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[39px] top-2 h-3 w-3 rounded-full border border-wine bg-ink shadow-[0_0_18px_rgba(154,48,66,0.85)] md:-left-[55px]" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-blush">0{index + 1}</p>
              <h3 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-cream md:text-5xl">
                {item.credential}
              </h3>
              <p className="mt-3 text-lg text-mist">{item.school}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
