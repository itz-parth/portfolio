# 00_Strategy & Journey

**File:** `00_Strategy & Journey` (Figma Page)  
**Audience:** Recruiters (15–30s scan) + Engineers / Founders (90s deep dive)

---

## 1. Design Philosophy — "Loud Hook, Quiet Gallery, Deep Drawers"

| Principle | Before (Current) | After (Redesign) |
|-----------|------------------|------------------|
| Hero | Split-screen terracotta/espresso — strong, memorable | Keep ~95% identical — this is the **Loud Hook** |
| Below-fold volume | Competing floating pills, right-edge scroll rails, tilted/stacked cards, 25+ skill chips, always-on 3D canvas | Drop visual volume by ~70% — flat editorial hierarchy, generous whitespace |
| Interaction | Always-on 3D canvas, overlapping cards | On-demand slide-over drawers for deep inspection |
| Feel | Visual fatigue, cluttered | Calm, grounded, editorial |

---

## 2. Emotional Pacing Curve

```
Recruiter (15–30s scan)      Engineer / Founder (90s deep dive)
        │                              │
        ▼                              ▼
┌───────────────┐              ┌───────────────┐
│   HERO        │              │   HERO        │
│ (Loud Hook)   │────────────▶│ (Loud Hook)   │
│  10–15s       │              │  15–20s       │
└───────────────┘              └───────────────┘
        │                              │
        ▼                              ▼
┌───────────────┐              ┌───────────────┐
│  WORK         │              │  WORK         │
│  (Quiet)      │              │  (Quiet)      │
│  10–15s       │              │  20–30s       │
└───────────────┘              └───────────────┘
        │                              │
        ▼                              ▼
┌───────────────┐              ┌───────────────┐
│  BACKGROUND   │─────────────▶│  BACKGROUND   │
│  (Quiet)      │   CV trigger │  (Quiet)      │
│  5–10s        │◀─────────────│  10–15s       │
└───────────────┘              └───────────────┘
        │                              │
        ▼                              ▼
┌───────────────┐              ┌───────────────┐
│   LAB         │◀── deep dive │   LAB         │
│ (Deep Drawers)│   drawer open│ (Deep Drawers)│
│   0s (opt-in) │              │   30–60s      │
└───────────────┘              └───────────────┘
```

---

## 3. Before / After Friction Audit

| Friction Point | Before | After |
|----------------|--------|-------|
| Floating right-edge scroll rail | Always visible, overlaps cards | Removed entirely |
| Tilted / stacked project cards | Rotated, overlapping, 3D depth | Flat 12-column editorial cards |
| 25+ clickable skill chips | Dense skill cloud, cognitive load | Categorized stack in LabSheet drawer |
| Always-on 3D canvas | GPU drain, distraction | Lazy-mounted only in LabSheet drawer |
| Loud pill buttons | High-contrast filled pills | Outlined / quiet dot-separated tags |
| Contact banner | Giant orange gradient | Deep espresso whisper footer with hairline |

---

## 4. Low-Fi 4-Band Wireframe (Desktop 1440px)

```
┌─────────────────────────────────────────────────────────────┐
│  NAV (60px, transparent → scrolled blur)                   │
├─────────────────────────────────────────────────────────────┤
│  BAND 01 — HERO (1440 × 860)                               │
│  ┌─────────────┬─────────────────────────────────────────┐ │
│  │ Terracotta  │ Espresso                                │ │
│  │ Left (50%)  │ Right (50%)                             │ │
│  │ Headline    │ 01 / OPERATING                          │ │
│  │ Portrait    │ PRINCIPLE                               │ │
│  │ CTAs        │ Resume Card                             │ │
│  │ Proof pts   │ Status                                  │ │
│  └─────────────┴─────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  BAND 02 — SELECTED WORK (~1080)                            │
│  ┌──────────────┬──────────────────────────────────────┐   │
│  │ Project 01   │ Project 02                           │   │
│  │ Aura         │ RoastMyResume                        │   │
│  │ Flat card    │ Flat card                            │   │
│  │ (no tilt)    │ (no tilt)                            │   │
│  └──────────────┴──────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  BAND 03 — BACKGROUND + LAB TRIGGERS (~420)                 │
│  ┌──────────────────┬────────────────────────────────┐    │
│  │ Credentials      │ Lab Triggers                   │    │
│  │ LTIMindtree      │ 3D & Spatial Lab               │    │
│  │ IEM B.C.A.       │ Agentic Workflow               │    │
│  └──────────────────┴────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────┤
│  BAND 04 — WHISPER FOOTER (~220)                            │
│  ┌──────────────────────┬──────────────────────────────┐   │
│  │ "Got a hard         │ CopyEmailPill + Social links │   │
│  │  problem? Let's     │                              │   │
│  │  talk."             │                              │   │
│  └──────────────────────┴──────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

**Overlay Drawers (appear over bands):**
- **Aura Sheet** — slide from right (desktop) / bottom (mobile)
- **RoastMyResume Sheet** — slide from right (desktop) / bottom (mobile)
- **LabSheet** — centered modal (desktop) / bottom sheet (mobile): 3D Spatial \| Agentic Workflow \| Full Stack tabs