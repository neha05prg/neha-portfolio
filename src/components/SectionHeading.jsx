import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function SectionHeading({ index, eyebrow, title, lede, italic = false }) {
  const reduce = useReducedMotion();

  return (
    <div className="max-w-4xl">
      <motion.p
        className="text-[11px] uppercase tracking-[0.34em] text-blush/80"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6, ease }}
      >
        {index} — {eyebrow}
      </motion.p>
      <motion.h2
        className={`mt-4 font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.92] text-cream ${
          italic ? "italic" : ""
        }`}
        initial={reduce ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease, delay: 0.05 }}
      >
        {title}
      </motion.h2>
      {lede ? (
        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, ease, delay: 0.12 }}
        >
          {lede}
        </motion.p>
      ) : null}
    </div>
  );
}
