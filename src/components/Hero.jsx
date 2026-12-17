import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowRight, Command, Download, ExternalLink, Menu, X } from "lucide-react";
import { heroStats, navLinks, profile } from "../content";

const SpatialCanvas = lazy(() => import("./SpatialCanvas"));

export default function Hero({ onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      setScrollY(Math.min(window.scrollY, 700));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleMagneticMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setCtaOffset({ x, y });
  };

  return (
    <section
      id="top"
      className="snap-band hero-surface mx-auto max-w-[1440px] overflow-hidden text-cream"
    >
      <div className="grid lg:min-h-[100svh] lg:grid-cols-[minmax(0,1fr)_370px] xl:grid-cols-[minmax(0,1fr)_440px]">
        {/* Left: positioning headline, 3D spatial lattice, portrait, CTAs & proof */}
        <div className="relative flex flex-col overflow-hidden px-5 pb-10 pt-6 sm:px-10 lg:px-14 lg:pb-11 lg:pt-10 xl:px-16">
          {/* Drifting light and film grain behind the hero content */}
          <div
            aria-hidden="true"
            className="hero-ambient will-change-transform"
            style={{ transform: `translate3d(0, ${scrollY * 0.08}px, 0)` }}
          >
            <span className="hero-glow hero-glow-1" />
            <span className="hero-glow hero-glow-2" />
            <span className="hero-grain" />
          </div>

          {/* Subtle lazy-loaded 3D agentic lattice */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-16 z-10 hidden size-[360px] opacity-45 lg:block xl:right-8 xl:size-[420px]"
          >
            <Suspense fallback={null}>
              <SpatialCanvas wireframe className="size-full" />
            </Suspense>
          </div>

          <div className="reveal relative z-30 flex items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}avatar.webp`}
                alt={profile.name}
                className="size-9 rounded-full border border-cream/30 object-cover"
              />
              <span className="font-display text-base font-bold tracking-tight">
                {profile.name}
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-sage/40 bg-obsidian/55 px-2.5 py-0.5 font-mono text-[10px] text-sage sm:inline-flex">
                <span className="size-1.5 rounded-full bg-sage" />
                Available
              </span>
            </a>

            <div className="flex items-center gap-2">
              {onOpenPalette && (
                <button
                  type="button"
                  onClick={onOpenPalette}
                  aria-label="Open command palette"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-cream/20 bg-espresso/40 px-2.5 font-mono text-[11px] text-cream/85 transition hover:border-cream/40 lg:hidden"
                >
                  <Command className="size-3.5" />
                  <span>K</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="grid size-9 place-items-center rounded-lg border border-cream/20 bg-espresso/40 lg:hidden"
              >
                {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </div>

          {/* Small-screen navigation */}
          {menuOpen && (
            <nav className="relative z-30 mt-3 flex flex-col rounded-xl border border-cream/15 bg-espresso p-2 lg:hidden">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-cream/85 hover:bg-white/5"
                >
                  <span className="mr-2 font-mono text-[11px] text-copper">
                    {link.index}
                  </span>
                  {link.label}
                </a>
              ))}
            </nav>
          )}

          {/* Editorial Headline */}
          <div
            className="reveal relative z-20 mt-10 max-w-[780px] lg:mt-16"
            style={{ animationDelay: "80ms" }}
          >
            <p className="eyebrow mb-4 flex items-center gap-3 text-[10px] tracking-[0.18em] text-cream/85 sm:text-[11px]">
              <span className="h-px w-7 bg-cream/60" />
              {profile.role}
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
              {profile.headlineStart}{" "}
              <span className="font-serif font-semibold italic text-cream underline decoration-specular/50 decoration-2 underline-offset-8">
                {profile.headlineAccent}
              </span>
            </h1>
            <p className="mt-5 max-w-[560px] text-sm leading-relaxed text-cream/85 sm:text-base">
              {profile.subheadline}
            </p>
          </div>

          {/* Portrait sits behind the lower-right on large screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-2 z-10 hidden w-[360px] max-w-[40%] will-change-transform lg:block xl:w-[410px]"
            style={{ transform: `translate3d(0, ${scrollY * 0.14}px, 0)` }}
          >
            <span className="hero-halo" />
            <img
              src={`${import.meta.env.BASE_URL}portrait.webp`}
              alt=""
              fetchPriority="high"
              className="reveal-portrait relative z-10 w-full drop-shadow-[0_24px_32px_rgba(18,11,7,0.5)]"
            />
          </div>

          {/* Mobile human presence: circular avatar + oxidized-sage availability badge */}
          <div
            className="reveal relative z-20 mt-6 flex items-center gap-3 sm:hidden"
            style={{ animationDelay: "200ms" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-obsidian/65 px-3 py-1 font-mono text-[11px] text-sage">
              <span className="size-1.5 rounded-full bg-sage" />
              {profile.availability}
            </span>
          </div>

          <div
            className="reveal relative z-20 mt-auto pt-8 lg:pt-12"
            style={{ animationDelay: "280ms" }}
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#projects"
                onMouseMove={handleMagneticMove}
                onMouseLeave={() => setCtaOffset({ x: 0, y: 0 })}
                style={{
                  transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
                }}
                className="group inline-flex h-12 items-center gap-4 rounded-full bg-cream pl-6 pr-2.5 text-sm font-semibold text-espresso shadow-lg shadow-obsidian/30 transition-[background-color,transform] duration-200 hover:bg-white"
              >
                Explore builds
                <span className="grid size-8 place-items-center rounded-full bg-burnt text-cream transition group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" />
                </span>
              </a>
              <a
                href="#workflow"
                className="text-sm font-medium underline decoration-cream/40 underline-offset-4 transition hover:decoration-cream"
              >
                See agentic workflow
              </a>
            </div>

            <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-cream/20 pt-5 sm:grid-cols-4 sm:max-w-[640px]">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-lg font-bold leading-tight sm:text-xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cream/75">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right: navigation, quick command trigger, résumé & live status */}
        <aside className="flex flex-col justify-between gap-10 border-t border-cream/10 bg-espresso px-6 py-10 sm:px-10 lg:border-l lg:border-t-0 lg:px-9 lg:py-10 xl:px-11">
          <div className="hidden items-center justify-between gap-3 lg:flex">
            <nav className="flex items-center gap-5 text-[13px] font-medium text-sand">
              {navLinks.slice(0, 4).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-cream"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                title="Command Palette (Ctrl/Cmd + K)"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cream/15 bg-cocoa px-2.5 py-1.5 font-mono text-[11px] text-sand transition hover:border-copper/45 hover:text-cream"
              >
                <Command className="size-3" />
                <span>K</span>
              </button>
            )}
          </div>

          <div className="space-y-4">
            <p className="eyebrow text-copper">01 / Operating Principle</p>
            <p className="font-display text-[clamp(1.35rem,2vw,1.8rem)] font-bold leading-[1.28] tracking-[-0.02em] text-cream">
              Spec-driven engineering paired with{" "}
              <span className="font-serif font-semibold italic text-specular">
                autonomous execution
              </span>{" "}
              — built for speed without sacrificing architectural rigor.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <p className="eyebrow text-muted">Résumé</p>
              <div className="mt-2.5 space-y-4 rounded-2xl border border-cream/10 bg-cocoa p-5">
                <div>
                  <p className="font-display text-[17px] font-bold">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-sand">
                    Cloud &amp; Infra Engineer · {profile.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-11 flex-1 items-center justify-between rounded-full border border-cream/10 bg-obsidian pl-5 pr-2 text-[13px] font-medium transition hover:border-copper/50"
                  >
                    View CV
                    <span className="grid size-7 place-items-center rounded-full bg-burnt transition group-hover:bg-copper group-hover:text-obsidian">
                      <ExternalLink className="size-3.5" />
                    </span>
                  </a>
                  <a
                    href={profile.resume}
                    download
                    aria-label="Download CV"
                    title="Download PDF"
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-cream/10 bg-obsidian text-sand transition hover:border-copper/50 hover:text-cream"
                  >
                    <Download className="size-4" />
                  </a>
                </div>
              </div>
              <p className="eyebrow mt-2.5 text-muted">
                View PDF · 1 page · <a href={`${import.meta.env.BASE_URL}llms.txt`} target="_blank" rel="noreferrer" className="underline decoration-cream/30 hover:text-cream">llms.txt</a>
              </p>
            </div>

            <div className="border-t border-cream/10 pt-4">
              <p className="eyebrow flex items-center gap-2 text-sage">
                <span className="size-2 rounded-full bg-sage" />
                {profile.availability}
              </p>
              <p className="mt-1 text-[13px] text-sand">
                {profile.availabilityNote}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
