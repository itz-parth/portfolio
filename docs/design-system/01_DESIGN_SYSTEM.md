# 01_Design System

**File:** `01_Design System` (Figma Page)  
**Binding:** All colors, spacing, typography bound to Figma Variables → 1:1 Tailwind CSS mapping

---

## 1. Color Tokens (Figma Variables)

### Primitives

| Variable | Value | Usage |
|----------|-------|-------|
| `color/primitive/espresso-deep` | `#0E0C0A` | Page canvas below hero |
| `color/primitive/espresso-surface` | `#161310` | Project frames, drawer backgrounds |
| `color/primitive/espresso-elevated` | `#1E1A16` | Hover states, drawer cards, sticky top bar |
| `color/primitive/terracotta` | `#C48A62` | Links, active indicators, primary accent |
| `color/primitive/terracotta-hero` | `#B57E57` | Hero left panel ONLY |
| `color/primitive/cream-warm` | `#F4EFEA` | Text primary |
| `color/primitive/sand-warm` | `#A89F96` | Text secondary, body copy |
| `color/primitive/mono-muted` | `#6E655D` | Mono eyebrows, dates, keyboard hints |
| `color/primitive/hairline` | `rgba(255,244,232,0.08)` | 1px structural dividers |
| `color/primitive/border-hover` | `rgba(196,138,98,0.35)` | Interactive border highlight |
| `color/primitive/backdrop` | `rgba(8,7,6,0.72)` | Drawer backdrop blur |

### Semantic (mapped to primitives)

| Variable | Maps To | Usage |
|----------|---------|-------|
| `color/bg/canvas` | `color/primitive/espresso-deep` | `#0E0C0A` |
| `color/bg/surface-subtle` | `color/primitive/espresso-surface` | `#161310` |
| `color/bg/surface-elevated` | `color/primitive/espresso-elevated` | `#1E1A16` |
| `color/accent/terracotta` | `color/primitive/terracotta` | `#C48A62` |
| `color/accent/hero-warm` | `color/primitive/terracotta-hero` | `#B57E57` |
| `color/border/hairline` | `color/primitive/hairline` | `rgba(255,244,232,0.08)` |
| `color/border/hover` | `color/primitive/border-hover` | `rgba(196,138,98,0.35)` |
| `color/text/primary` | `color/primitive/cream-warm` | `#F4EFEA` |
| `color/text/secondary` | `color/primitive/sand-warm` | `#A89F96` |
| `color/text/muted` | `color/primitive/mono-muted` | `#6E655D` |
| `color/backdrop/drawer` | `color/primitive/backdrop` | `rgba(8,7,6,0.72)` |

---

## 2. Typography Scale

| Token | Desktop | Mobile | Line-height | Tracking | Font | Case |
|-------|---------|--------|-------------|----------|------|------|
| `text/hero-display` | 64px | 40px | 1.05 | -0.03em | Bold Sans + Italic Serif accent | Normal |
| `text/section-title` | 36px | 26px | 1.15 | -0.02em | SemiBold Sans | Normal |
| `text/project-title` | 28px | 22px | 1.2 | -0.015em | SemiBold Sans | Normal |
| `text/body-lead` | 17px | 16px | 1.6 | 0 | Regular Sans | Normal |
| `text/body-compact` | 15px | 14px | 1.55 | 0 | Regular Sans | Normal |
| `text/mono-eyebrow` | 11px | 11px | 1.4 | +0.12em | Monospace | Uppercase |

**Font stack:** Geometric Sans (headings/body) + Italic Serif (hero accent only) + Monospace (eyebrows, strictly 1 per band).

---

## 3. Grid & Spacing

### Desktop (1440px)
- Max container: 1160px, centered
- Columns: 12
- Gutter: 24px
- Vertical padding between major bands: 140px
- Spacing between flagship projects: 64px–72px
- Internal card padding: 24px

### Mobile (390px)
- Side margins: 20px
- Columns: 4
- Gutter: 16px
- Vertical padding between major bands: 88px

### Spacing Scale (Figma Variables / Tailwind)

| Token | Value | CSS Tailwind |
|-------|-------|--------------|
| `space/0` | 0px | `0` |
| `space/1` | 4px | `1` |
| `space/2` | 8px | `2` |
| `space/3` | 12px | `3` |
| `space/4` | 16px | `4` |
| `space/5` | 20px | `5` |
| `space/6` | 24px | `6` |
| `space/8` | 32px | `8` |
| `space/10` | 40px | `10` |
| `space/12` | 48px | `12` |
| `space/16` | 64px | `16` |
| `space/20` | 80px | `20` |
| `space/24` | 96px | `24` |
| `space/32` | 128px | `32` |
| `space/36` | 144px | `36` |

---

## 4. Border & Radius Rules

| Token | Value | Usage |
|-------|-------|-------|
| `border/hairline` | 1px `rgba(255,244,232,0.08)` | Structural dividers, card separators |
| `border/hover` | 1px `rgba(196,138,98,0.35)` | Interactive highlight |
| `radius/sm` | 6px | Small inputs, pills |
| `radius/md` | 12px | Cards, drawer corners |
| `radius/lg` | 20px | Hero panels, large surfaces |
| `radius/full` | 9999px | Avatars, circular badges |

**Rule:** No heavy boxed borders. Hairlines only.

---

## 5. Elevation (Shadows)

| Token | Value | Usage |
|-------|-------|-------|
| `shadow/none` | none | Flat cards (default) |
| `shadow/subtle` | `0 1px 3px rgba(0,0,0,0.3)` | Hover state lift |
| `shadow/drawer` | `0 20px 40px -12px rgba(0,0,0,0.7)` | Drawer overlays |

---

## 6. Layout Constants

| Constant | Desktop | Mobile |
|----------|---------|--------|
| Nav height | 60px | 56px |
| Hero height | 860px | Auto (stacked) |
| Drawer width (desktop) | 680px | N/A |
| Drawer height (mobile) | N/A | 90vh |
| LabSheet width (desktop) | 920px | N/A |
| LabSheet height (desktop) | 640px | N/A |
| LabSheet (mobile) | N/A | Bottom sheet |
| Card aspect (visual frame) | 16:10 | 16:9 |
