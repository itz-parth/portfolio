import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Layers, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import CaseStudyDrawer from "./CaseStudyDrawer";
import { secondaryProjects, spotlightProjects } from "../content";
import { useReveal } from "../hooks/useReveal";

const waveBars = [40, 70, 100, 55, 90, 45, 80, 35];

function AuraVisual() {
  return (
    <div className="relative flex h-[230px] flex-col justify-between border-b border-cream/10 bg-[#100906] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="depth-layer flex min-w-0 items-center gap-2 rounded-full border border-sage/35 bg-sage/10 px-3 py-1">
          <span className="size-2 shrink-0 rounded-full bg-sage animate-pulse" />
          <span className="truncate font-mono text-[10px] text-sage sm:text-[11px]">
            NEXUS LOBBY · ROOM #AURA-04
          </span>
        </div>
        <div className="depth-layer hidden shrink-0 items-center gap-2 font-mono text-[10px] sm:flex">
          <span className="rounded border border-copper/30 bg-copper/15 px-2 py-0.5 text-copper">
            HOST: PARTHA
          </span>
          <span className="rounded border border-cream/10 bg-cream/5 px-2 py-0.5 text-sand">
            14 GUESTS
          </span>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-cream/10 bg-espresso p-4">
        <div className="flex items-center justify-between gap-3 text-[10px] sm:text-[11px]">
          <span className="truncate font-medium text-cream">
            YouTube Sync Stream · 18ms latency
          </span>
          <span className="shrink-0 font-mono text-sage">SOCKET.IO LIVE</span>
        </div>
        <div className="flex h-10 items-end gap-1.5">
          {waveBars.map((height, index) => (
            <div
              key={index}
              className="w-2 origin-bottom rounded-sm bg-copper transition-transform duration-300 group-hover:scale-y-125 motion-reduce:transition-none motion-reduce:group-hover:scale-y-100"
              style={{
                height: `${height}%`,
                opacity: 0.45 + index * 0.07,
                transitionDelay: `${index * 35}ms`,
              }}
            />
          ))}
          <div className="ml-3 h-1.5 flex-1 self-center overflow-hidden rounded-full bg-cream/10">
            <div className="h-full w-2/3 rounded-full bg-copper transition-all duration-500 group-hover:w-4/5 motion-reduce:transition-none motion-reduce:group-hover:w-2/3" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeVisual({ isVisible }) {
  return (
    <div className="relative flex h-[230px] items-center justify-between gap-4 border-b border-cream/10 bg-[#100906] p-5 sm:gap-6 sm:p-6">
      <div className="flex min-w-0 items-center gap-4">
        <div className="relative grid size-20 shrink-0 place-items-center sm:size-24">
          <svg
            className="absolute inset-0 size-full -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="rgba(246,239,230,0.1)"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="#D9824B"
              strokeWidth="8"
              fill="none"
              strokeDasharray="264"
              strokeDashoffset={isVisible ? 32 : 264}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out delay-200 group-hover:stroke-[#F0B48A] motion-reduce:transition-none"
            />
          </svg>
          <div className="depth-layer text-center">
            <div className="font-display text-xl font-extrabold leading-none transition-colors duration-300 group-hover:text-specular motion-reduce:transition-none sm:text-[22px]">
              88
            </div>
            <div className="mt-0.5 font-mono text-[9px] text-sand">
              /100 ATS
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-copper">
            JD Match Pipeline
          </div>
          <div className="text-[13px] font-semibold text-cream">
            PDF / DOCX Sanitizer
          </div>
          <div className="depth-layer flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="rounded border border-sage/35 bg-sage/15 px-2 py-0.5 text-sage">
              +FastAPI
            </span>
            <span className="rounded border border-copper/35 bg-copper/15 px-2 py-0.5 text-specular">
              Gap: K8s
            </span>
          </div>
        </div>
      </div>

      <div className="hidden w-[180px] shrink-0 space-y-1.5 rounded-xl border border-cream/10 bg-espresso p-3 font-mono text-[10px] text-sand transition duration-300 group-hover:border-copper/30 xl:block">
        <div className="text-cream">1. pypdf / docx parse</div>
        <div className="text-cream">2. Pydantic schema check</div>
        <div className="text-copper">3. LLM section roast</div>
      </div>
    </div>
  );
}

function ArchitectureView({ architecture }) {
  return (
    <div className="flex h-[230px] flex-col justify-between border-b border-cream/10 bg-[#100906] p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-copper">
          System Topology
        </span>
        <span className="font-mono text-[10px] text-sage">
          Production Data Flow
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {architecture.nodes.map((node, i) => (
          <div
            key={node.label}
            className="relative flex flex-col justify-between rounded-xl border border-cream/10 bg-espresso p-2.5"
          >
            <span className="font-mono text-[9px] text-muted">0{i + 1}</span>
            <p className="mt-1 font-display text-xs font-bold text-cream">
              {node.label}
            </p>
            <p className="mt-0.5 font-mono text-[9px] text-copper">
              {node.role}
            </p>
          </div>
        ))}
      </div>

      <ul className="space-y-1 font-mono text-[10px] text-sand">
        {architecture.tradeoffs.map((t) => (
          <li key={t} className="truncate">
            <span className="text-sage">▸ </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TiltSpotlightCard({
  project,
  index,
  isVisible,
  isDimmed,
  onOpenDrawer,
}) {
  const [viewMode, setViewMode] = useState("preview");
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 6;
    const rotateX = ((y / rect.height) - 0.5) * -6;
    el.style.setProperty("--mouse-x", `${x}px`);
    el.style.setProperty("--mouse-y", `${y}px`);
    el.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      className="lg:sticky"
      style={{
        top: `${10 + index * 3}vh`,
        zIndex: 10 + index,
      }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ "--reveal-delay": `${index * 110}ms` }}
        className={`tilt-card reveal-item group relative flex flex-col overflow-hidden rounded-2xl border bg-espresso shadow-2xl shadow-obsidian/70 transition ${
          isDimmed
            ? "border-cream/5 opacity-45"
            : "border-cream/10 hover:border-copper/45"
        }`}
      >
        <div className="tilt-glare" aria-hidden="true" />

        {/* Preview | Architecture switcher bar */}
        <div className="flex items-center justify-between border-b border-cream/10 bg-cocoa/50 px-5 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-sage">
            {project.metric}
          </span>
          <div
            role="group"
            aria-label="Card view mode"
            className="inline-flex rounded-lg border border-cream/10 bg-obsidian p-0.5 font-mono text-[10px]"
          >
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`rounded-md px-2.5 py-1 transition ${
                viewMode === "preview"
                  ? "bg-cocoa text-cream"
                  : "text-muted hover:text-cream"
              }`}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => setViewMode("architecture")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                viewMode === "architecture"
                  ? "bg-cocoa text-copper"
                  : "text-muted hover:text-cream"
              }`}
            >
              <Layers className="size-3" />
              Architecture
            </button>
          </div>
        </div>

        {viewMode === "preview" ? (
          project.id === "aura" ? (
            <AuraVisual />
          ) : (
            <ResumeVisual isVisible={isVisible} />
          )
        ) : (
          <ArchitectureView architecture={project.architecture} />
        )}

        <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
          <div className="space-y-3">
            <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-sand">
              {project.description}
            </p>
            <ul className="space-y-2 text-[13px] leading-relaxed text-cream/85">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2.5">
                  <span className="text-copper">▸</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto space-y-5 border-t border-cream/10 pt-4">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-cream/10 bg-cocoa px-2.5 py-1 font-mono text-[11px] text-cream/90"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] font-semibold">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Live Demo for ${project.title}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-copper/40 bg-copper/15 px-4 py-1.5 text-copper transition hover:border-copper hover:bg-copper hover:text-obsidian"
                >
                  Live Demo ↗
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub repository for ${project.title}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cocoa/80 px-4 py-1.5 text-sand transition hover:border-cream/40 hover:text-cream"
                >
                  GitHub
                </a>
              </div>

              <button
                type="button"
                onClick={() => onOpenDrawer(project)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-specular transition hover:text-cream"
              >
                <BookOpen className="size-3.5" />
                Case Study
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects({ selectedTech, onClearTech }) {
  const { ref, isVisible } = useReveal();
  const [drawerProject, setDrawerProject] = useState(null);
  const warmedRef = useRef(false);

  // Pre-warm Render/Vercel endpoints silently when scrolling near #projects.
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !warmedRef.current) {
          warmedRef.current = true;
          for (const p of spotlightProjects) {
            if (p.healthUrl) {
              fetch(p.healthUrl, { mode: "no-cors" }).catch(() => {});
            }
          }
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  const matchesTech = (tags = []) => {
    if (!selectedTech) return true;
    const needle = selectedTech.toLowerCase();
    return tags.some(
      (t) =>
        t.toLowerCase().includes(needle) || needle.includes(t.toLowerCase()),
    );
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section scroll-mt-6 border-t border-cream/10 bg-obsidian ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-20 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="03 / Spotlight Builds"
            title="Systems built for real-time scale & practical AI."
            note="2 sticky case studies · 3 domain builds"
          />

          {selectedTech && (
            <button
              type="button"
              onClick={onClearTech}
              className="inline-flex items-center gap-2 self-start rounded-full border border-copper/45 bg-copper/15 px-3.5 py-1.5 font-mono text-xs text-copper transition hover:bg-copper hover:text-obsidian"
            >
              <span>Filter: {selectedTech}</span>
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Sticky stacking spotlight cards */}
        <div className="mt-10 space-y-8">
          {spotlightProjects.map((project, index) => (
            <TiltSpotlightCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
              isDimmed={!matchesTech(project.tags)}
              onOpenDrawer={setDrawerProject}
            />
          ))}
        </div>

        <div className="mt-16">
          <p className="eyebrow text-muted">
            Additional engineering &amp; computer-vision builds
          </p>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            {secondaryProjects.map((project, index) => {
              const dimmed = !matchesTech(project.tags);
              return (
                <article
                  key={project.title}
                  style={{ "--reveal-delay": `${180 + index * 90}ms` }}
                  className={`reveal-item flex flex-col rounded-xl border bg-espresso p-6 transition ${
                    dimmed
                      ? "border-cream/5 opacity-45"
                      : "border-cream/10 hover:border-copper/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] uppercase leading-relaxed tracking-wider text-copper">
                      {project.label}
                    </p>
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] text-sage">
                    {project.metric}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-sand">
                    {project.description}
                  </p>

                  {(project.tags?.length > 0 || project.github) && (
                    <div className="mt-auto space-y-4 pt-5">
                      {project.tags?.length > 0 && (
                        <ul className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded border border-cream/10 bg-cocoa px-2 py-0.5 font-mono text-[10px] text-cream/85"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                      {project.github && (
                        <div className="flex items-center gap-4 border-t border-cream/10 pt-3 text-xs font-semibold">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`GitHub repository for ${project.title}`}
                            className="text-sand transition hover:text-cream"
                          >
                            GitHub ↗
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <CaseStudyDrawer
        project={drawerProject}
        onClose={() => setDrawerProject(null)}
      />
    </section>
  );
}
