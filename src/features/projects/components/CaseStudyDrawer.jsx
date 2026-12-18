import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";

export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const sections = [
    { label: "01 / Problem", body: project.caseStudy.problem },
    { label: "02 / Architecture", body: project.caseStudy.architecture },
    { label: "03 / Hardest Bug & Trade-off", body: project.caseStudy.hardestBug },
    { label: "04 / What I'd Redesign Today", body: project.caseStudy.redesignToday },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-cream/15 bg-espresso p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-cream/10 pb-5">
          <div>
            <p className="eyebrow text-sage">{project.metric}</p>
            <h3
              id="case-study-title"
              className="mt-2 font-display text-2xl font-extrabold text-cream"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-cream/15 bg-cocoa text-sand transition hover:border-copper/50 hover:text-cream focus:ring-2 focus:ring-copper focus:outline-none"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Key metric callout strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 border border-cream/10 rounded-xl bg-cocoa/40 p-5">
          <div className="rounded-lg border border-cream/10 bg-obsidian/50 p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-copper">Live Demo</p>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block text-sm font-medium text-cream transition hover:text-specular underline decoration-cream/30 hover:decoration-cream"
            >
              Open Live ↗
            </a>
          </div>
          <div className="rounded-lg border border-cream/10 bg-obsidian/50 p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-copper">Repository</p>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block text-sm font-medium text-cream transition hover:text-specular underline decoration-cream/30 hover:decoration-cream"
            >
              Inspect Code ↗
            </a>
          </div>
        </div>

        <div className="mt-6 flex-1 space-y-6">
          {sections.map((sec) => (
            <div
              key={sec.label}
              className="rounded-xl border border-cream/10 bg-cocoa/60 p-5"
            >
              <p className="eyebrow text-copper">{sec.label}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-cream/90">
                {sec.body}
              </p>
            </div>
          ))}

          <div>
            <p className="eyebrow text-muted">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-cream/10 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-sand"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-cream/10 pt-5">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-copper px-5 py-2 text-xs font-semibold text-obsidian transition hover:bg-specular"
          >
            Open Live Demo
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cocoa px-5 py-2 text-xs font-semibold text-cream transition hover:border-cream/40"
          >
            Inspect Repository
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
