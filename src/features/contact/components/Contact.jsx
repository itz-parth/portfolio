import { useEffect, useState } from "react";
import { Check, Download, Mail } from "lucide-react";
import { profile } from "../../../content";
import { useReveal } from "../../../shared/hooks/useReveal";

function useISTClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { ref, isVisible } = useReveal();
  const istTime = useISTClock();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section scroll-mt-6 bg-obsidian ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-10 lg:px-20">
        <div
          style={{ "--reveal-delay": "80ms" }}
          className="reveal-item contact-surface flex flex-col gap-10 rounded-3xl border border-cream/15 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-14"
        >
          <div className="max-w-[640px]">
            <p className="eyebrow mb-3 flex items-center gap-2 text-cream/80">
              <span className="size-2 rounded-full bg-sage" />
              06 / Contact Closer
            </p>
            <h2 className="font-display text-[clamp(1.9rem,4vw,2.65rem)] font-extrabold leading-[1.08]">
              {profile.contactHeadline}{" "}
              <span className="font-serif font-semibold italic text-cream underline decoration-specular/50 decoration-2 underline-offset-4">
                {profile.contactAccent}
              </span>
            </h2>
            <p className="mt-4 text-[15px] text-cream/85">
              Based in {profile.location}
              {istTime ? ` · ${istTime} IST` : ""} — ready for high-ownership
              full-stack, AI orchestration, and cloud infrastructure builds.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={copyEmail}
                className="flex h-12 items-center gap-3 rounded-full bg-cream px-5 text-sm font-semibold text-espresso shadow-xl transition hover:bg-white sm:px-6 focus:ring-2 focus:ring-copper focus:outline-none"
              >
                <span>{profile.email}</span>
                <span className="inline-flex items-center gap-1 rounded bg-espresso/10 px-2 py-0.5 font-mono text-[11px]">
                  {copied ? (
                    <>
                      <Check
                        className="size-3 text-emerald-700"
                        aria-hidden="true"
                      />
                      COPIED
                    </>
                  ) : (
                    "COPY"
                  )}
                </span>
              </button>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.name}`}
                title="Open in mail client"
                className="grid size-12 shrink-0 place-items-center rounded-full border border-cream/20 bg-obsidian/70 text-cream transition hover:border-cream/50 hover:bg-obsidian focus:ring-2 focus:ring-copper focus:outline-none"
              >
                <Mail className="size-4" />
              </a>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied ? "Email copied to clipboard" : ""}
            </p>

            <ul className="flex flex-wrap items-center gap-2.5 text-[13px] font-medium">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.download ? undefined : "_blank"}
                    rel="noreferrer"
                    download={social.download}
                    className="flex items-center gap-1 rounded-full border border-cream/15 bg-obsidian/70 px-4 py-2 transition hover:border-cream/40 hover:bg-obsidian focus:ring-2 focus:ring-copper focus:outline-none"
                  >
                    {social.label}
                    {social.download && <Download className="size-3.5" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-cream/10 pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <a
              href={`${import.meta.env.BASE_URL}llms.txt`}
              target="_blank"
              rel="noreferrer"
              className="text-sand/75 transition hover:text-cream"
            >
              llms.txt
            </a>
            <a
              href="#top"
              className="text-sand/85 transition hover:text-cream"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
