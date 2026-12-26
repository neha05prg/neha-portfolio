import { profile } from "../data/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="#top" className="font-display text-4xl text-cream">
            NEHA.S
          </a>
          <p className="mt-3 text-sm text-mist">© {new Date().getFullYear()} {profile.name}</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Footer">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[11px] uppercase tracking-[0.18em] text-mist hover:text-cream">
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#top" className="text-[11px] uppercase tracking-[0.22em] text-cream">
          Back to top
        </a>
      </div>
    </footer>
  );
}
