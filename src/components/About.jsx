import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { facts, profile } from "../data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function CountUp({ to }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const started = useRef(false);
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (reduce) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const duration = 900;
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - progress) ** 3;
          setValue(Math.round(eased * to));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduce, to]);

  return <span ref={ref}>{String(value).padStart(2, "0")}</span>;
}

function Portrait() {
  const [photo, setPhoto] = useState(false);

  useEffect(() => {
    let ignore = false;
    fetch(profile.portrait)
      .then((response) => {
        const type = response.headers.get("content-type") || "";
        if (!ignore && response.ok && type.startsWith("image/")) setPhoto(true);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <figure className="relative aspect-[4/5] overflow-hidden border border-cream/15 bg-charcoal">
      {photo ? (
        <img
          src={profile.portrait}
          alt="Portrait of Neha S"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative flex h-full w-full items-end bg-[radial-gradient(circle_at_30%_20%,rgba(228,197,201,0.35),transparent_28%),radial-gradient(circle_at_70%_60%,rgba(154,48,66,0.7),transparent_42%),linear-gradient(160deg,#2a1218_0%,#12080b_48%,#070506_100%)] p-6">
          <span className="pointer-events-none absolute left-6 top-6 font-display text-[7rem] italic leading-none text-cream/25">
            N
          </span>
          <figcaption className="relative text-[11px] uppercase tracking-[0.28em] text-cream/80">
            Neha S
          </figcaption>
        </div>
      )}
    </figure>
  );
}

export default function About() {
  return (
    <section id="about" className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading index="02" eyebrow="About" title="A Little About Me" />
          </div>
          <div className="lg:col-span-7 lg:pt-16">
            {profile.about.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.08 * index}>
                <p className={`max-w-xl text-lg leading-relaxed text-cream/85 ${index > 0 ? "mt-6" : ""}`}>
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid items-stretch gap-10 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Portrait />
          </Reveal>
          <dl className="grid grid-cols-1 gap-px bg-cream/10 sm:grid-cols-2 lg:col-span-7">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-ink px-6 py-8 sm:px-8">
                <dt className="font-display text-5xl text-cream">
                  {typeof fact.value === "number" ? <CountUp to={fact.value} /> : fact.text}
                </dt>
                <dd className="mt-3 text-sm uppercase tracking-[0.18em] text-mist">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
