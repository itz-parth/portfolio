import SectionHeading from "../../../shared/components/SectionHeading";
import { education, experience } from "../../../content";
import { useReveal } from "../../../shared/hooks/useReveal";

export default function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className="scroll-mt-6 border-t border-cream/10 bg-[#170E09]"
    >
      <div
        className={`reveal-section mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-20 lg:py-24 ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          eyebrow="05 / Enterprise Grounding"
          title="Production operations & computer science foundation."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Experience timeline (7 cols) */}
          <div
            style={{ "--reveal-delay": "60ms" }}
            className="reveal-item flex flex-col rounded-2xl border border-cream/10 bg-espresso p-6 sm:p-8 lg:col-span-7"
          >
            <p className="eyebrow text-muted">Experience</p>
            <div className="relative mt-6 flex-1 space-y-4 border-l border-copper/40 pl-6">
              <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-sage" />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-[22px] font-bold">
                  {experience.company}
                </h3>
                <span className="rounded-full border border-sage/35 bg-sage/10 px-2.5 py-1 font-mono text-[11px] text-sage">
                  {experience.period}
                </span>
              </div>

              <p className="text-sm font-medium text-sand">
                {experience.role} · {experience.location}
              </p>

              <ul className="space-y-3 pt-1 text-sm leading-relaxed text-cream/85">
                {experience.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span className="text-copper">▸</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="border-t border-cream/10 pt-3 font-mono text-[11px] text-muted">
                {experience.activeTracks}
              </p>
            </div>
          </div>

          {/* Education (5 cols) */}
          <div
            style={{ "--reveal-delay": "150ms" }}
            className="reveal-item flex flex-col justify-between rounded-2xl border border-cream/10 bg-espresso p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow text-muted">Education</p>
                <span className="rounded-full border border-copper/35 bg-cocoa px-3 py-1 font-mono text-xs font-semibold text-copper">
                  {education.score}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug">
                {education.school}
              </h3>
              <p className="mt-2 text-sm text-sand">{education.degree}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-cream/10 pt-4 font-mono text-xs text-muted">
              <span>{education.period}</span>
              <span>Kolkata, IN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
