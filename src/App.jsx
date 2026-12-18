import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Hero } from "./features/hero";
import { Projects } from "./features/projects";
import { Stack } from "./features/stack";
import { Experience } from "./features/experience";
import { Contact } from "./features/contact";
import { FloatingNav, SectionRail } from "./features/layout";

export default function App() {
  const lenisRef = useRef(null);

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

  return (
    <div className="min-h-screen bg-obsidian text-cream">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-espresso"
      >
        Skip to content
      </a>

      <FloatingNav onNavigate={scrollToTarget} />
      <SectionRail onNavigate={scrollToTarget} />

      <Hero />
      <main>
        <Projects />
        <Stack />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
