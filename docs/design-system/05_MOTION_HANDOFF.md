# 05_Motion & Handoff

**File:** `05_Motion & Handoff` (Figma Page)  
**Binding:** Motion specs map to CSS transitions / Framer Motion / Lenis; tokens map 1:1 to Tailwind.

---

## 1. Scroll Behavior

| Rule | Specification |
|------|---------------|
| Scroll-jacking | **None.** Natural browser scrolling only. |
| Anchor links | `scroll-behavior: smooth` |
| Reduced motion | `prefers-reduced-motion: reduce` → all animations disabled, scroll-behavior auto |
| Lenis smooth scroll | Duration 1.1s, custom easing, disabled when reduced motion requested |

---

## 2. Sticky Nav Trigger

| Property | Value |
|----------|-------|
| Detection | IntersectionObserver on Hero |
| Threshold | 0.1 (10% of hero visible) |
| Trigger | Hero leaves viewport |
| Animation | Fade in Nav / TopBar (Scrolled-SolidBlur) over 200ms ease-out |
| Reverse | Fade out when hero re-enters |

---

## 3. Drawer Motion

| Phase | Duration | Easing | Details |
|-------|----------|--------|---------|
| Open (desktop slide-over) | 320ms | `cubic-bezier(0.22, 1, 0.36, 1)` | `translateX(100%) → translateX(0)` + backdrop fade 200ms |
| Open (mobile bottom sheet) | 320ms | `cubic-bezier(0.22, 1, 0.36, 1)` | `translateY(100%) → translateY(0)` + backdrop fade 200ms |
| Close | 240ms | `ease-in` | Reverse direction |
| Close triggers | Esc key, backdrop click, drag down (mobile), X button |
| Body scroll | Locked while drawer open |

---

## 4. Zero Idle GPU Drain (3D Canvas)

| Rule | Specification |
|------|---------------|
| Lazy-mount | WebGL/Canvas 3D scene mounts **only** when "3D & Spatial Lab" drawer tab is opened |
| Unmount | Scene unmounts when drawer closes |
| DPR cap | `window.devicePixelRatio` capped at 1.5x |
| Reduced motion | 3D canvas falls back to static wireframe image when `prefers-reduced-motion` |
| Fallback | Solid / Wireframe toggle preserved in non-WebGL environments |

---

## 5. Dev Handoff — Layer Naming

All Figma layers must use semantic names for 1:1 code mapping:

```
Section/Hero
  └─ Panel/Hero-Terracotta
  └─ Panel/Hero-Espresso
  └─ Text/Hero-Display
  └─ Text/Hero-Eyebrow
  └─ Image/Portrait
  └─ Button/Explore-Builds
  └─ Button/View-CV
  └─ Group/Proof-Points

Nav/TopBar
  ├─ Variant/Hero-Transparent
  └─ Variant/Scrolled-SolidBlur

Section/SelectedWork
  └─ Card/ProjectEditorial
     ├─ Variant/Default
     ├─ Variant/Hover
     └─ Variant/Mobile
     ├─ Frame/Visual-16x10
     └─ Group/Content-Right
        ├─ Text/Eyebrow
        ├─ Text/Project-Title
        ├─ Text/Summary
        ├─ Group/Tech-Tags
        └─ Group/Actions

Drawer/ArchitectureSheet
  ├─ Variant/Desktop-SlideOver
  └─ Variant/Mobile-BottomSheet
     ├─ Diagram/Architecture
     ├─ Group/Engineering-Decisions
     ├─ Group/Stack-Breakdown
     └─ Footer/Sticky-CTAs

Drawer/LabSheet
  ├─ Variant/Desktop-Centered
  └─ Variant/Mobile-BottomSheet
     ├─ Tab/3D-Spatial
     ├─ Tab/Agentic-Workflow
     └─ Tab/Full-Stack

Row/Credential
  ├─ Variant/Experience
  └─ Variant/Education

Action/CopyEmailPill
  ├─ Variant/Idle
  ├─ Variant/Hover
  └─ Variant/Copied
```

---

## 6. Dev Handoff — Token → Tailwind Mapping

### Colors
```js
// tailwind.config.js (conceptual)
theme: {
  colors: {
    canvas: '#0E0C0A',
    'surface-subtle': '#161310',
    'surface-elevated': '#1E1A16',
    terracotta: '#C48A62',
    'hero-warm': '#B57E57',
    'border-hairline': 'rgba(255,244,232,0.08)',
    'border-hover': 'rgba(196,138,98,0.35)',
    'text-primary': '#F4EFEA',
    'text-secondary': '#A89F96',
    'text-muted': '#6E655D',
    'backdrop-drawer': 'rgba(8,7,6,0.72)',
  },
}
```

### Typography
```js
fontSize: {
  'hero-display': ['64px', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
  'section-title': ['36px', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
  'project-title': ['28px', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
  'body-lead': ['17px', { lineHeight: '1.6' }],
  'body-compact': ['15px', { lineHeight: '1.55' }],
  'mono-eyebrow': ['11px', { lineHeight: '1.4', letterSpacing: '0.12em', textTransform: 'uppercase' }],
},
```

### Spacing
```js
spacing: {
  '60': '60px',   // nav height
  '140': '140px', // desktop band padding
  '88': '88px',   // mobile band padding
  '64': '64px',   // project gap
  '72': '72px',   // project gap (alt)
  '24': '24px',   // card padding
},
```

### Border Radius
```js
borderRadius: {
  sm: '6px',
  md: '12px',
  lg: '20px',
  full: '9999px',
},
```

---

## 7. Implementation Checklist

- [ ] Figma Variables created for all color/spacing/typography tokens
- [ ] Auto Layout component sets built with all variants
- [ ] Desktop 1440px frames: Hero, Selected Work ×2, Background+Lab, Footer
- [ ] Mobile 390px frames: All bands stacked + bottom sheet
- [ ] Overlay drawer states: ArchitectureSheet (desktop/mobile), LabSheet (desktop/mobile)
- [ ] HTML/CSS prototype built with Tailwind design tokens
- [ ] React components: TopBar, ProjectCard, ArchitectureSheet, LabSheet, CredentialRow, CopyEmailPill
- [ ] Lazy-mounted 3D canvas with DPR cap and reduced-motion fallback
- [ ] IntersectionObserver nav trigger (threshold 0.1)
- [ ] Drawer open/close with Esc, backdrop click, body scroll-lock
