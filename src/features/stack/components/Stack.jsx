import SectionHeading from "../../../shared/components/SectionHeading";
import { stackGroups } from "../../../content";
import { useReveal } from "../../../shared/hooks/useReveal";

export default function Stack() {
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
          eyebrow="04 / Technical Stack"
          title="Engineering systems, languages, and tools."
          note="Explore the skills behind my builds"
        />

        {/* 4 Engineering Domain Stack Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group, index) => (
            <div
              key={group.title}
              style={{ "--reveal-delay": `${120 + index * 75}ms` }}
              className="reveal-item flex flex-col justify-between rounded-2xl border border-cream/10 bg-espresso p-6 transition hover:border-copper/30"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
                  {group.title}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2 text-[12.5px]">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="group inline-flex items-center gap-1.5 rounded-lg border border-cream/10 bg-obsidian px-3 py-1.5 font-mono text-xs text-cream/90 transition hover:border-copper/50 hover:bg-cocoa hover:text-copper">
                        <span className="size-1.5 rounded-full bg-copper/70 group-hover:bg-copper" />
                        <span>{item}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 border-t border-cream/10 pt-4 font-mono text-[10px] text-muted">
                Click chip to filter projects ↗
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
