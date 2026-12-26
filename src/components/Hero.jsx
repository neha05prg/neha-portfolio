import { Github, Linkedin } from "./BrandIcons";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/site";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1];

function Line({ children, ready, delay, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero({ ready, onResume }) {
  const letters = profile.mark.split("");

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-16 top-[12%] h-[58vh] w-[58vh] rounded-full bg-[radial-gradient(circle,rgba(154,48,66,0.55),rgba(110,28,42,0.12)_46%,transparent_70%)] blur-2xl motion-safe:animate-[drift_16s_ease-in-out_infinite]" />
        <div className="absolute -left-24 bottom-[-10%] h-[42vh] w-[42vh] rounded-full bg-[radial-gradient(circle,rgba(90,20,32,0.45),transparent_68%)] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
      </div>
      <div className="pointer-events-none absolute inset-3 border border-cream/10 md:inset-5" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col px-5 pb-16 pt-28 md:px-10 md:pb-14">
        <h1 className="max-w-full font-display font-medium leading-[0.78] tracking-[-0.045em] text-cream text-[clamp(4.6rem,17vw,13.5rem)]">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true" className="flex flex-wrap">
            {letters.map((letter, index) => (
              <span 
                key={`${letter}-${index}`} 
                className={`inline-block overflow-hidden pb-2 ${letter === ' ' ? 'w-[0.35em]' : ''}`}
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={ready ? { y: "0%" } : { y: "110%" }}
                  transition={{ duration: 0.95, ease, delay: 0.08 + index * 0.045 }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <Line ready={ready} delay={0.45} className="mt-6">
          <p className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.28em] text-blush sm:text-xs">
            {profile.roles.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-3">
                {index > 0 ? <span className="text-wine">/</span> : null}
                {role}
              </span>
            ))}
          </p>
        </Line>

        <Line ready={ready} delay={0.58} className="mt-6 max-w-xl">
          <p className="font-display text-2xl italic leading-snug text-cream/85 sm:text-3xl">
            “{profile.statement}”
          </p>
        </Line>

        <Line ready={ready} delay={0.72} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Magnetic>
            <a
              href="#work"
              className="inline-flex items-center justify-center bg-cream px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ink transition hover:bg-blush"
            >
              View my work
            </a>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={onResume}
              className="inline-flex items-center justify-center border border-cream/35 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-cream transition hover:border-cream/80 hover:bg-cream/5"
            >
              Download resume
            </button>
          </Magnetic>
        </Line>

        <Line ready={ready} delay={0.84} className="mt-10 flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center border border-cream/20 text-cream transition hover:border-wine hover:text-blush"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center border border-cream/20 text-cream transition hover:border-wine hover:text-blush"
          >
            <Linkedin size={18} />
          </a>
        </Line>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-cream/75"
      >
        <span className="relative h-11 w-6 rounded-full border border-cream/40">
          <span className="absolute left-1/2 top-2 ml-[-2px] h-1.5 w-1 rounded-full bg-cream motion-safe:animate-[wheel_1.5s_ease-in-out_infinite]" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.32em]">Scroll</span>
      </a>
    </section>
  );
}
