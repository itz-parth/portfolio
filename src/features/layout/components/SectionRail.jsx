import { useEffect, useState } from "react";
import { sectionRail } from "../../../content";

export default function SectionRail({ onNavigate }) {
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = sectionRail
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section progress rail"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {sectionRail.map((item) => {
        const active = activeId === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(item.href);
              }
            }}
            aria-label={`Jump to ${item.label}`}
            className="group flex items-center gap-2 font-mono text-[10px] focus:ring-2 focus:ring-copper focus:outline-none rounded-full p-1"
          >
            <span
              className={`transition duration-200 ${
                active
                  ? "text-copper opacity-100"
                  : "text-muted opacity-0 group-hover:opacity-100"
              }`}
            >
              {item.index} · {item.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-all duration-200 ${
                active
                  ? "w-5 bg-copper"
                  : "w-2.5 bg-cream/20 group-hover:w-4 group-hover:bg-cream/50"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
