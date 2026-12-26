import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function Loader({ onDone }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(onDone, reduce ? 250 : 1500);
    return () => clearTimeout(timer);
  }, [onDone, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="text-center">
        <motion.p
          className="font-display text-6xl tracking-tight text-cream sm:text-8xl"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          NEHA.S
        </motion.p>
        <motion.p
          className="mt-4 text-[11px] uppercase tracking-[0.38em] text-mist"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          Creative Developer
        </motion.p>
      </div>
    </motion.div>
  );
}
