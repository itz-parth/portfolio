import { useState } from "react";
import { Terminal, ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { agenticSteps } from "../content";
import { useReveal } from "../hooks/useReveal";

export default function AgenticEdge() {
  const { ref, isVisible } = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = agenticSteps[activeIndex];

  return (
    <section
      id="workflow"
      ref={ref}
      className="snap-band scroll-mt-6 border-t border-cream/10 bg-obsidian"
    >
      <div
        className={`reveal-section mx-auto flex max-w-[1440px] flex-col justify-center px-5 py-20 sm:px-10 lg:min-h-[100svh] lg:px-20 lg:py-24 ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          eyebrow="02 / Agentic Edge — How I Ship"
          title="High agency, deterministic loops, zero guesswork."
          note="48h stack ramp-up · Spec to production"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive 5-step selector */}
          <div
            style={{ "--reveal-delay": "80ms" }}
            className="reveal-item flex flex-col gap-2.5 lg:col-span-5"
          >
            {agenticSteps.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={active}
                  className={`group flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition ${
                    active
                      ? "border-copper/50 bg-cocoa text-cream shadow-lg shadow-obsidian/40"
                      : "border-cream/10 bg-espresso text-sand hover:border-cream/25 hover:text-cream"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs ${
                        active ? "text-copper" : "text-muted"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="font-display text-sm font-bold sm:text-[15px]">
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`size-4 shrink-0 transition ${
                      active
                        ? "translate-x-0 text-copper"
                        : "-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Live terminal & architectural reasoning pane */}
          <div
            style={{ "--reveal-delay": "160ms" }}
            className="reveal-item flex flex-col justify-between overflow-hidden rounded-2xl border border-cream/10 bg-espresso lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-cream/10 bg-cocoa/70 px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-[11px] text-sand">
                <Terminal className="size-3.5 text-copper" />
                <span>agentic-loop · step {current.step}/05</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-sage">
                <span className="size-1.5 rounded-full bg-sage animate-pulse" />
                Loop Active
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="space-y-4">
                <div className="rounded-lg border border-cream/10 bg-obsidian px-4 py-3 font-mono text-xs text-specular">
                  <span className="text-muted">$ </span>
                  {current.command}
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-cream sm:text-2xl">
                    {current.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-sand sm:text-[15px]">
                    {current.detail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-sage/30 bg-sage/10 px-4 py-3 font-mono text-xs text-cream/90">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sage" />
                <span>{current.output}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
