import { Code2, Cpu, Database, Monitor, Server } from "lucide-react";
import { skillGroups } from "../data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const icons = [Code2, Monitor, Server, Database, Cpu];

function mark(name) {
  const clean = name.replace(/\s*\([^)]*\)/, "").trim();
  const words = clean.split(/\s+/).filter((word) => word !== "and");
  if (words.length > 1) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

export default function Skills() {
  return (
    <section id="skills" className="border-t border-cream/10 px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1240px]">
        <SectionHeading
          index="03"
          eyebrow="Capabilities"
          title="Skills & Technologies"
          lede="Languages, interfaces, services, data, and the tools around them."
        />
        <div className="mt-16 divide-y divide-cream/10 border-y border-cream/10">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={group.title} delay={index * 0.05} className="grid gap-6 py-8 md:grid-cols-12 md:items-start">
                <div className="flex items-center gap-4 md:col-span-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-cream/15 text-blush">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display text-4xl text-cream">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-3 md:col-span-8">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="group inline-flex items-center gap-3 border border-cream/15 bg-charcoal/40 px-3 py-2 text-sm text-cream/90 transition duration-300 hover:-translate-y-0.5 hover:border-wine/80 hover:bg-burgundy/25">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cream/20 text-[10px] tracking-wider text-blush transition group-hover:border-blush/60">
                          {mark(item)}
                        </span>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
