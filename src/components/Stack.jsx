import { lazy, Suspense } from "react";
import { Box } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { stackGroups } from "../content";
import { useReveal } from "../hooks/useReveal";

const SpatialCanvas = lazy(() => import("./SpatialCanvas"));

export default function Stack({
  selectedTech,
  onSelectTech,
  wireframe,
  onToggleWireframe,
}) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="lab"
      ref={ref}
      className="scroll-mt-6 border-t border-cream/10 bg-obsidian"
    >
      <div
        id="stack"
        className={`reveal-section mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-20 lg:py-24 ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          eyebrow="04 / 3D Lab & Technical Stack"
          title="Interactive spatial craft & clickable engineering proof."
          note="Click any skill chip to filter matching builds"
        />

        {/* Asymmetric Bento Grid: 3D Lab (5 cols) + 4 Domain Stack Cards (7 cols) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Dedicated 3D & Creative Lab Bento Card */}
          <div
            style={{ "--reveal-delay": "60ms" }}
            className="reveal-item flex flex-col justify-between overflow-hidden rounded-2xl border border-cream/10 bg-espresso lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-cream/10 bg-cocoa/60 px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-[11px] text-copper">
                <Box className="size-3.5" />
                <span>3D &amp; Spatial Lab</span>
              </div>
              <div
                role="group"
                aria-label="3D render mode"
                className="inline-flex rounded-lg border border-cream/10 bg-obsidian p-0.5 font-mono text-[10px]"
              >
                <button
                  type="button"
                  onClick={() => onToggleWireframe(false)}
                  className={`rounded-md px-2.5 py-1 transition ${
                    !wireframe
                      ? "bg-cocoa text-cream"
                      : "text-muted hover:text-cream"
                  }`}
                >
                  Solid
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWireframe(true)}
                  className={`rounded-md px-2.5 py-1 transition ${
                    wireframe
                      ? "bg-cocoa text-copper"
                      : "text-muted hover:text-cream"
                  }`}
                >
                  Wireframe
                </button>
              </div>
            </div>

            <div className="relative h-[260px] bg-[#100906] sm:h-[300px]">
              <Suspense
                fallback={
                  <div className="grid size-full place-items-center font-mono text-xs text-muted">
                    Initializing 3D canvas…
                  </div>
                }
              >
                <SpatialCanvas
                  wireframe={wireframe}
                  interactive
                  className="size-full"
                />
              </Suspense>
              <span className="pointer-events-none absolute bottom-3 left-4 rounded-full border border-cream/10 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] text-sand">
                Drag to orbit · DPR capped 1.5×
              </span>
            </div>

            <div className="p-5">
              <p className="font-display text-base font-bold text-cream">
                Real-Time Geometry &amp; Shader Craft
              </p>
              <p className="mt-1 text-xs leading-relaxed text-sand">
                Self-authored 3D projection, Blender-to-web pipelines, and
                GPU-conscious rendering with automatic reduced-motion fallbacks.
              </p>
            </div>
          </div>

          {/* 4 Engineering Domain Stack Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {stackGroups.map((group, index) => (
              <div
                key={group.title}
                style={{ "--reveal-delay": `${120 + index * 75}ms` }}
                className="reveal-item flex flex-col justify-between rounded-2xl border border-cream/10 bg-espresso p-6"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
                    {group.title}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-[12.5px]">
                    {group.items.map((item) => {
                      const active = selectedTech === item;
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => onSelectTech(item)}
                            aria-pressed={active}
                            className={`rounded-lg border px-3 py-1.5 transition ${
                              active
                                ? "border-copper bg-copper font-semibold text-obsidian"
                                : "border-cream/10 bg-cocoa text-cream hover:border-copper/45"
                            }`}
                          >
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
