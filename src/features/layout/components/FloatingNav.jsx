import { useEffect, useState } from "react";
import { ArrowUp, Command } from "lucide-react";
import { navLinks } from "../../../content";

export default function FloatingNav({ onNavigate, onOpenPalette }) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setVisible(y > 420);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-cream/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-burnt via-copper to-specular will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <nav
        aria-label="Floating navigation"
        aria-hidden={!visible}
        className={`glass-dock fixed left-1/2 top-4 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full px-2 py-1.5 transition duration-300 ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        {navLinks.map((link) => {
          const isActive = activeId === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              tabIndex={visible ? undefined : -1}
              aria-current={isActive ? "location" : undefined}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                isActive
                  ? "bg-copper text-obsidian font-semibold shadow-sm"
                  : "text-cream/75 hover:bg-white/5 hover:text-cream"
              }`}
            >
              {link.label}
            </a>
          );
        })}

        <span className="mx-0.5 h-3.5 w-px bg-cream/15" aria-hidden="true" />

        {onOpenPalette && (
          <button
            type="button"
            onClick={onOpenPalette}
            tabIndex={visible ? undefined : -1}
            aria-label="Open command palette"
            title="Command Palette (Ctrl/Cmd + K)"
            className="hidden items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[10px] text-sand transition hover:bg-white/10 hover:text-cream sm:inline-flex"
          >
            <Command className="size-3" />
            <span>K</span>
          </button>
        )}

        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, "#top")}
          tabIndex={visible ? undefined : -1}
          aria-label="Back to top"
          title="Back to top"
          className="grid size-7 place-items-center rounded-full text-cream/75 transition hover:bg-white/10 hover:text-cream"
        >
          <ArrowUp className="size-3.5" />
        </a>
      </nav>
    </>
  );
}
