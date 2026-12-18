# 02_Components

**File:** `02_Components` (Figma Page)  
**Pattern:** All components are Auto Layout master sets with Hover / Active / Mobile variants. Layer names are semantic for dev parity.

---

## 1. Nav / TopBar

**Variants:** `Hero-Transparent`, `Scrolled-SolidBlur`

| Property | Value |
|----------|-------|
| Height | 60px (desktop), 56px (mobile) |
| Width | Full width |
| Bottom border | 1px `border/hairline` |
| Background (transparent) | `bg/canvas` (hero area) |
| Background (scrolled) | `bg/surface-elevated` + `rgba(14,12,10,0.88)` + backdrop blur |
| Left | "Partha Pratim Manna" (text/primary, SemiBold) |
| Right | Work, Background, Lab, CV ↗ (text/secondary, 14px) |
| Removed | Floating pill, right-edge scroll indicator rail |

**Motion:** IntersectionObserver fades in Scrolled-SolidBlur over 200ms ease-out after Hero leaves viewport (threshold 0.1).

---

## 2. Card / ProjectEditorial

**Variants:** `Default`, `Hover`, `Mobile`

| Property | Default | Hover | Mobile |
|----------|---------|-------|--------|
| Layout | Flat 12-column horizontal | Same | Stacked vertical |
| Rotation | None (0°) | None | None |
| Stacking | None | None | None |
| Overlap | None | None | None |
| Left (7 cols desktop) | 16:10 visual showcase frame | `scale(1.02)` | Full-width image |
| Right (5 cols desktop) | Index eyebrow, title, 2-sentence summary (max 35 words), max 4 quiet dot-separated tech tags, actions | Same | Same, stacked |
| Tech tags | Dot-separated, no boxed pills | Dot-separated | Dot-separated |
| Actions | Live Demo ↗, GitHub, Architecture & Trade-offs → (outlined) | Same | Same |

**Visual frame:** Flat, no tilt, no 3D depth, no glare overlay.

---

## 3. Drawer / ArchitectureSheet

**Variants:** `Desktop-SlideOver`, `Mobile-BottomSheet`

| Property | Desktop | Mobile |
|----------|---------|--------|
| Width | 680px | Full width |
| Height | Auto (content) | 90vh |
| Position | Slide from right | Slide from bottom |
| Backdrop | `rgba(8,7,6,0.72)` + backdrop blur | `rgba(8,7,6,0.72)` + backdrop blur |
| Close | Esc, backdrop click, X button | Esc, backdrop click, drag down |

**Modules (in order):**
1. Minimalist System Architecture Diagram (node-link, hairline connectors)
2. 3 Key Engineering Decisions (numbered list, quiet typography)
3. Full Stack Breakdown (2-column clean table)
4. Sticky Footer: "Open Live Demo ↗" + "View Source on GitHub"

---

## 4. Drawer / LabSheet

**Variants:** `Desktop-Centered`, `Mobile-BottomSheet`

| Property | Desktop | Mobile |
|----------|---------|--------|
| Width | 920px | Full width |
| Height | 640px | 90vh |
| Position | Centered modal | Bottom sheet |
| Tabs | 3D Spatial \| Agentic Workflow \| Full Stack & More Builds | Same (scrollable tab bar) |

**Tab: 3D Spatial**
- WebGL/Blender wireframe canvas
- Solid / Wireframe toggle
- Lazy-mounted (zero idle GPU)

**Tab: Agentic Workflow**
- Spec-to-ship Agentic Workflow loop (5-step diagram)

**Tab: Full Stack & More Builds**
- Categorized technical stack (4 groups)
- Secondary builds grid

---

## 5. Row / Credential

**Variants:** `Experience`, `Education`

| Property | Value |
|----------|-------|
| Layout | Borderless horizontal row |
| Separator | 1px `border/hairline` between rows |
| Left | Company / School name + role/degree |
| Right | Location + period |
| Style | No double-boxed cards, no filled backgrounds |

---

## 6. Action / CopyEmailPill

**Variants:** `Idle`, `Hover`, `Copied ✓`

| Property | Idle | Hover | Copied |
|----------|------|-------|--------|
| Background | `bg/surface-subtle` | `bg/surface-elevated` | `bg/surface-subtle` |
| Border | 1px `border/hairline` | 1px `border/hover` | 1px `border/hairline` |
| Text | `parthapm2018@gmail.com` | Same | "Copied ✓" (text/accent-terracotta) |
| Icon | Copy outline | Copy outline | Check outline |
| Size | Auto-height, px-4 py-2 | Same | Same |

**Behavior:** One-click copy to clipboard, instant confirmation state (resets to Idle after 2s).

---

## 7. Component Naming Convention (Dev Parity)

| Figma Layer Name | Tailwind Class / React Component |
|------------------|----------------------------------|
| `Section/SelectedWork` | `section#selected-work` |
| `Card/ProjectEditorial` | `<ProjectCard>` |
| `Drawer/Architecture` | `<ArchitectureSheet>` |
| `Drawer/LabSheet` | `<LabSheet>` |
| `Nav/TopBar` | `<TopBar>` |
| `Row/Credential` | `<CredentialRow>` |
| `Action/CopyEmailPill` | `<CopyEmailPill>` |
