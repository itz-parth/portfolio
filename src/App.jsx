import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Hero from "./components/Hero";
import AgenticEdge from "./components/AgenticEdge";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import FloatingNav from "./components/FloatingNav";
import SectionRail from "./components/SectionRail";
import CommandPalette from "./components/CommandPalette";

export default function App() {
  const lenisRef = useRef(null);
  const [selectedTech, setSelectedTech] = useState(null);
  const [wireframe, setWireframe] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Initialize Lenis smooth scroll when reduced motion is not requested.
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    document.body.classList.add("has-proximity-snap");
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      document.body.classList.remove("has-proximity-snap");
    };
  }, []);

  // Global Cmd/Ctrl + K shortcut for Command Palette.
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToTarget = useCallback((href) => {
    const id = href.startsWith("#") ? href.slice(1) : href;
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -16 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleSelectTech = useCallback(
    (tech) => {
      setSelectedTech((prev) => {
        const next = prev === tech ? null : tech;
        if (next) {
          scrollToTarget("#projects");
        }
        return next;
      });
    },
    [scrollToTarget],
  );

  return (
    <div className="min-h-screen bg-obsidian text-cream">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-espresso"
      >
        Skip to content
      </a>

      <FloatingNav
        onNavigate={scrollToTarget}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <SectionRail onNavigate={scrollToTarget} />

      <Hero onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <AgenticEdge />
        <Projects
          selectedTech={selectedTech}
          onClearTech={() => setSelectedTech(null)}
        />
        <Stack
          selectedTech={selectedTech}
          onSelectTech={handleSelectTech}
          wireframe={wireframe}
          onToggleWireframe={setWireframe}
        />
        <Experience />
        <Contact />
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={scrollToTarget}
        wireframe={wireframe}
        onToggleWireframe={setWireframe}
      />
    </div>
  );
}
