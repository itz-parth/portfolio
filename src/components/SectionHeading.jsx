export default function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="eyebrow text-copper">{eyebrow}</p>
        <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.02em]">
          {title}
        </h2>
      </div>
      {note && (
        <p className="font-mono text-xs text-sand/70 lg:text-right">{note}</p>
      )}
    </div>
  );
}
