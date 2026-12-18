# 03_Desktop_1440

**File:** `03_Desktop_1440` (Figma Page)  
**Canvas:** 1440 × 1024px (full scroll height ~2600px)  
**Container:** 1160px max, centered, 12-col grid, 24px gutter

---

## Band 01 — Hero (1440 × 860px)

Keep ~95% identical to existing split-screen design.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  HERO (split screen: 50% terracotta / 50% espresso)                         │
│                                                                              │
│  ┌─────────────────────────┬──────────────────────────────────────────────┐ │
│  │  TERRACOTTA LEFT        │  ESPRESSO RIGHT                              │ │
│  │                         │                                              │ │
│  │  "Jack of all trades.   │  01 / OPERATING PRINCIPLE                    │ │
│  │  Master of Agentic      │                                              │ │
│  │  Workflows."            │  (mono eyebrow + section title)              │ │
│  │                         │                                              │ │
│  │  [Portrait illustration]│  Resume Card                                 │ │
│  │                         │  ┌─────────────────────────────────────┐    │ │
│  │  Explore builds         │  │  [CV thumbnail]  View CV ↗          │    │ │
│  │  See agentic workflow   │  │  Download PDF · llms.txt            │    │ │
│  │  → (opens LabSheet      │  └─────────────────────────────────────┘    │ │
│  │   Workflow tab)         │                                              │ │
│  │                         │  AVAILABLE · PUNE, IN                        │ │
│  │  4 bottom proof points: │                                              │ │
│  │  • Agentic-First        │                                              │ │
│  │  • 2 Live               │                                              │ │
│  │  • LTIMindtree          │                                              │ │
│  │  • 48h                  │                                              │ │
│  └─────────────────────────┴──────────────────────────────────────────────┘ │
│                                                                              │
│  [Removed: overlapping "01 · Hero" right-rail text]                          │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Mobile (390px):** Stack terracotta hero on top. "Explore builds" + "View CV" immediately visible above fold. Operating Principle in dark band beneath.

---

## Band 02 — Selected Work (1440 × ~1080px)

**Eyebrow:** `SELECTED WORK |` (mono, 11px, uppercase)  
**Title:** `Production systems built end-to-end.` (section title, 36px)

### Project 01 — Aura (Real-Time Social Listening Platform)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  CARD / ProjectEditorial — Flat 12-col horizontal                            │
│  ┌──────────────────────────┬────────────────────────────────────────────┐   │
│  │  LEFT (7 cols)           │  RIGHT (5 cols)                            │   │
│  │  ┌─────────────────┐     │  01 · REAL-TIME SYSTEMS (eyebrow)          │   │
│  │  │ 16:10 visual    │     │  Aura — Real-Time Social Listening         │   │
│  │  │  showcase frame │     │  Platform (project title)                  │   │
│  │  │                 │     │                                              │   │
│  │  │ scale(1.02) on  │     │  Synchronized YouTube listening rooms      │   │
│  │  │ hover           │     │  with host-authoritative playback, shared    │   │
│  │  │                 │     │  queues, and live chat. (2 sentences,      │   │
│  │  └─────────────────┘     │  max 35 words)                             │   │
│  │                          │                                              │   │
│  │                          │  FastAPI · Socket.IO · Redis · PostgreSQL  │   │
│  │                          │  (quiet dot-separated tags)                  │   │
│  │                          │                                              │   │
│  │                          │  Live Demo ↗    GitHub                       │   │
│  │                          │  Architecture & Trade-offs →                 │   │
│  └──────────────────────────┴────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Architecture Drawer Content (Aura):**
- Dual-store backend: Redis (5-min TTL ephemeral room state) + PostgreSQL + Async SQLAlchemy/Alembic (persistent auth)
- JWT (HS256) + bcrypt + HTTP-only refresh token rotation + per-IP/per-socket rate limiting
- Multi-stage Docker builds & GitHub Actions CI/CD (Pytest, httpx, Playwright E2E) → Render & Vercel

---

### Project 02 — RoastMyResume (AI Resume & ATS Analyzer)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  CARD / ProjectEditorial — Flat 12-col horizontal                            │
│  ┌──────────────────────────┬────────────────────────────────────────────┐   │
│  │  LEFT (7 cols)           │  RIGHT (5 cols)                            │   │
│  │  ┌─────────────────┐     │  02 · AI SYSTEMS (eyebrow)                 │   │
│  │  │ 16:10 visual    │     │  RoastMyResume — AI Resume & ATS           │   │
│  │  │  showcase frame │     │  Analyzer (project title)                  │   │
│  │  │                 │     │                                              │   │
│  │  │ scale(1.02) on  │     │  Full-stack AI resume evaluation that      │   │
│  │  │ hover           │     │  parses messy PDF/DOCX layouts, scores     │   │
│  │  │                 │     │  ATS fit, and surfaces role-specific       │   │
│  │  └─────────────────┘     │  keyword gaps. (2 sentences, max 35 words) │   │
│  │                          │                                              │   │
│  │                          │  Python · FastAPI · Pydantic · LLM APIs    │   │
│  │                          │  (quiet dot-separated tags)                  │   │
│  │                          │                                              │   │
│  │                          │  Live Demo ↗    GitHub                       │   │
│  │                          │  Architecture & Trade-offs →                 │   │
│  └──────────────────────────┴────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Architecture Drawer Content (RoastMyResume):**
- Multi-format ingestion (pypdf, python-docx) → extract, sanitize, normalize unstructured layouts
- Pydantic schema-validated RESTful FastAPI endpoints
- Optional Job Description matching via structured LLM prompting
- Deployed end-to-end across Render & Vercel

---

## Band 03 — Background & On-Demand Lab (1440 × ~420px)

**Clean 2-column hairline split:**

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  LEFT (7 cols) — Credentials                          │ RIGHT (5 cols) — Lab │
│                                                     │ Triggers               │
│  LTIMindtree                                      │                          │
│  Cloud & Infra Management Engineer                │  ┌─────────────────┐    │
│  Pune, India (Aug 2026 – Present)                 │  │ 3D & Spatial    │    │
│                                                   │  Lab →              │    │
│  Enterprise IT infrastructure operations, ITIL v4 │  │ WebGL geometry  │    │
│  incident/problem/change workflows, AWS & Azure   │  │ & Blender craft │    │
│  cloud tracks.                                    │  └─────────────────┘    │
│                                                   │                          │
│  Institute of Engineering and Management (IEM),   │  ┌─────────────────┐    │
│  Kolkata                                          │  │ Agentic         │    │
│  B.C.A. (2023 – 2026 · 8.6 / 10.0 CGPA)           │  │ Workflow &      │    │
│                                                   │  More Builds →    │    │
│                                                   │  │ Spec-driven     │    │
│  + View Full Technical Stack                      │  │ Driver Drowsiness│    │
│  (opens LabSheet)                                 │  │ CV Lead &       │    │
│                                                   │  │ Skin Analyzer   │    │
│                                                   │  └─────────────────┘    │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## Band 04 — Whisper Footer (1440 × 220px)

**Background:** `#0E0C0A` (deep espresso) with single 1px top hairline `rgba(255,244,232,0.08)`

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  "Got a hard problem? Let's talk."        Pune, India · Live IST             │
│                                                                              │
│  CopyEmailPill: parthapm2018@gmail.com   GitHub · LinkedIn · LeetCode        │
│                                                            · Resume PDF · llms.txt │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Replaces:** Giant orange gradient contact banner.

---

## Overlay States

### Drawer A: ArchitectureSheet (Aura or RoastMyResume)
- Slide from right, 680px wide
- Backdrop: `rgba(8,7,6,0.72)` blur
- Modules: Architecture diagram, 3 decisions, stack breakdown, sticky footer CTAs

### Drawer B: LabSheet
- Centered modal, 920 × 640px
- Tabs: 3D Spatial / Agentic Workflow / Full Stack & More Builds
- 3D canvas lazy-mounted on tab open
