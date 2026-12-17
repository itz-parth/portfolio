import { useEffect, useState } from "react";
import { Box, Check, Copy, FileText, Search, Terminal, X } from "lucide-react";
import { profile, sectionRail } from "../content";

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  wireframe,
  onToggleWireframe,
}) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const actions = [
    ...sectionRail.map((sec) => ({
      id: `nav-${sec.id}`,
      label: `Jump to ${sec.index} / ${sec.label}`,
      hint: sec.href,
      icon: Terminal,
      run: () => {
        onNavigate(sec.href);
        onClose();
      },
    })),
    {
      id: "copy-email",
      label: copied ? "Email copied to clipboard" : `Copy email (${profile.email})`,
      hint: "Clipboard",
      icon: copied ? Check : Copy,
      run: async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        } catch {
          window.location.href = `mailto:${profile.email}`;
        }
      },
    },
    {
      id: "open-resume",
      label: "Open Résumé (PDF)",
      hint: "/resume.pdf",
      icon: FileText,
      run: () => {
        window.open(profile.resume, "_blank", "noreferrer");
        onClose();
      },
    },
    {
      id: "toggle-3d",
      label: `Switch 3D Lab to ${wireframe ? "Solid" : "Wireframe"} mode`,
      hint: "3D Canvas",
      icon: Box,
      run: () => {
        onToggleWireframe(!wireframe);
        onClose();
      },
    },
    {
      id: "open-llms",
      label: "View Machine Experience (/llms.txt)",
      hint: "MX Spec",
      icon: FileText,
      run: () => {
        window.open(`${import.meta.env.BASE_URL}llms.txt`, "_blank", "noreferrer");
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-obsidian/75 px-4 pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-cream/15 bg-espresso shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-cream/10 px-4 py-3">
          <Search className="size-4 text-copper" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or section…"
            className="w-full bg-transparent font-mono text-xs text-cream placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-muted hover:text-cream"
          >
            <X className="size-4" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center font-mono text-xs text-muted">
              No matching commands.
            </li>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.run}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left font-mono text-xs text-cream/90 transition hover:bg-cocoa hover:text-cream"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="size-3.5 text-copper" />
                      <span>{item.label}</span>
                    </span>
                    <span className="text-[10px] text-muted">{item.hint}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
