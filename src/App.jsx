import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { profile } from "./data/site";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

async function openResume() {
  const response = await fetch(profile.resume);
  const type = response.headers.get("content-type") || "";
  if (!response.ok || type.includes("text/html")) {
    throw new Error("Resume file is not available yet.");
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Neha-S-Resume.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [resumeNote, setResumeNote] = useState("");
  const finish = useCallback(() => setLoading(false), []);

  async function onResume() {
    try {
      await openResume();
      setResumeNote("");
    } catch {
      setResumeNote("Add your PDF as public/Neha-S-Resume.pdf and this button will download it.");
    }
  }

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-cream focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <CustomCursor />
      <div className="grain hidden md:block" aria-hidden="true" />
      <AnimatePresence>{loading ? <Loader key="loader" onDone={finish} /> : null}</AnimatePresence>
      <Navbar />
      <main>
        <Hero ready={!loading} onResume={onResume} />
        {resumeNote ? (
          <p className="mx-auto max-w-[1400px] px-5 pb-6 text-sm text-blush md:px-10" role="status">
            {resumeNote}
          </p>
        ) : null}
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
