import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { nav } from "../data/site";

const chapter = [
  ...nav,
  { href: "#education", id: "education", label: "Education" },
  { href: "#certifications", id: "certifications", label: "Certifications" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = chapter
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[55] h-px w-full origin-left bg-wine"
        style={{ scaleX }}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || open ? "bg-ink/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="font-display text-2xl tracking-wide text-cream">
            <span>NEHA</span>
            <span className="ml-2">S</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`relative text-[11px] uppercase tracking-[0.24em] transition-colors ${
                  active === item.id ? "text-cream" : "text-mist hover:text-cream"
                }`}
              >
                {item.label}
                {active === item.id ? (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-2 left-0 h-px w-full bg-wine"
                  />
                ) : null}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden border border-cream/25 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-cream transition hover:border-cream/70 lg:inline-flex"
          >
            Let’s talk
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col justify-end bg-ink/95 px-6 pb-12 pt-28 lg:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {chapter.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-5xl text-cream"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}
