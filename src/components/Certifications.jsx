import { certifications } from "../data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="border-t border-cream/10 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          index="07"
          eyebrow="Credentials"
          title="Certifications"
          lede="Programs completed across cloud foundations, applied AI, data, and cybersecurity."
        />
        <ul className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((item, index) => (
            <Reveal key={item} as="li" delay={(index % 3) * 0.06}>
              <article className="flex h-full min-h-52 flex-col justify-between border border-cream/12 bg-charcoal/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-wine/70 hover:shadow-[0_20px_60px_rgba(110,28,42,0.18)]">
                <p className="font-display text-3xl text-blush/80">0{index + 1}</p>
                <h3 className="mt-8 font-display text-3xl leading-tight text-cream">{item}</h3>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
