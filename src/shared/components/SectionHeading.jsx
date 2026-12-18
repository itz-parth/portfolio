export default function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <p className="eyebrow text-copper">{eyebrow}</p>
          <span className="h-px w-12 bg-copper/40" />
        </div>
        <h2 className="mt-1 font-display text-[clamp(1.9rem,4vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.02em]">
          {title}
        </h2>
      </div>
      {note && (
        <p className="font-mono text-xs text-sand/70 lg:text-right">{note}</p>
      )}
    </div>
  );
}
