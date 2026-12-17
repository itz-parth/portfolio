# Project Report — Partha Pratim Manna Portfolio

**Project:** partha-portfolio  
**Report Date:** 2026-12-17  
**Version:** 1.0.0  
**Status:** Active / In Development  
**Owner:** Partha Pratim Manna

---

## 1. Executive Summary

This report documents the **Partha Pratim Manna Portfolio** — a one-page personal portfolio website built with **React 19, Vite 8, and Tailwind CSS 4**. The site showcases the owner's professional profile, technical skills, project work, experience, and certifications. It is designed as a lightweight, responsive, and accessible single-page application with CSS-only animations and a warm terracotta/espresso color theme.

The project is production-ready and can be developed locally with `npm run dev`, built for production with `npm run build`, and previewed with `npm run preview`.

---

## 2. Project Overview

| Attribute              | Value                                                       |
|------------------------|-------------------------------------------------------------|
| Project name           | partha-portfolio                                            |
| Owner                  | Partha Pratim Manna                                         |
| Role / Title           | Full-Stack · AI · Cloud & Infra Engineer                    |
| Location               | Pune, India                                                 |
| Availability           | Open for collaboration (Cloud, AI & select full-stack)      |
| Primary stack          | React 19, Vite 8, Tailwind CSS 4, Lucide React              |
| Build tool             | Vite                                                        |
| Styling                | Tailwind CSS (JIT via `@tailwindcss/vite`)                  |
| Package manager        | npm (package-lock.json committed)                           |
| Module system          | ES modules (`"type": "module"`)                             |
| Deployment targets     | Vercel (frontend), Render (backend APIs for projects)       |
| Accessibility features | Skip-to-content link, focus-visible outlines, reduced-motion support |

---

## 3. Objectives

1. Present a clean, one-page professional portfolio that is easy to maintain.
2. Keep all site copy in a single data file (`src/content.js`) so content can be edited without touching components.
3. Deliver a responsive, accessible UI with CSS-only animations that respect `prefers-reduced-motion`.
4. Showcase full-stack, AI, and cloud/infrastructure projects with live demos and source links.
5. Provide fast load times and a production build output in `/dist`.

---

## 4. Technology Stack

### 4.1 Core Dependencies

| Package              | Version   | Purpose                          |
|----------------------|-----------|----------------------------------|
| react                | ^19.3.1   | UI library                       |
| react-dom            | ^19.3.1   | React DOM renderer               |
| lucide-react         | ^1.89.0   | Icon library                     |

### 4.2 Dev Dependencies

| Package                      | Version    | Purpose                          |
|------------------------------|------------|----------------------------------|
| vite                         | ^8.4.2     | Build tool & dev server          |
| @vitejs/plugin-react         | ^6.3.1     | React plugin for Vite            |
| tailwindcss                  | ^4.3.5     | Utility-first CSS framework      |
| @tailwindcss/vite            | ^4.3.5     | Tailwind Vite plugin             |

### 4.3 Design Tokens (src/index.css)

Custom theme values defined under `@theme`:

| Token              | Value         | Usage                      |
|--------------------|---------------|----------------------------|
| `--color-terracotta` | #c88352      | Accent / hero surface      |
| `--color-copper`     | #d48653      | Focus rings, accents       |
| `--color-burnt`      | #8d4e2b      | Dark accent                |
| `--color-espresso`   | #23140c      | Dark text                  |
| `--color-obsidian`   | #180e08      | Background                 |
| `--color-cocoa`      | #2e1c12      | Surface                    |
| `--color-cream`      | #f5ece2      | Foreground text            |
| `--color-sand`       | #bfa895      | Muted text                 |
| `--font-sans`        | Inter         | Body font                  |
| `--font-display`     | Plus Jakarta Sans | Display/headings        |
| `--font-mono`        | JetBrains Mono | Code / eyebrow labels     |
| `--font-serif`       | Playfair Display | Decorative serif        |

---

## 5. Project Structure

```
partha-portfolio/
├── dist/                  # Production build output
├── node_modules/          # Installed dependencies
├── public/
│   ├── avatar.webp        # Avatar / favicon
│   ├── portrait.webp      # Hero portrait
│   └── resume.pdf         # Downloadable CV
├── src/
│   ├── App.jsx            # Root app, section ordering
│   ├── content.js         # All site copy & data (single source of truth)
│   ├── index.css          # Tailwind imports + theme + custom CSS
│   ├── main.jsx           # React entry point (StrictMode)
│   ├── components/
│   │   ├── Contact.jsx        # Contact band, copy-email, socials, footer
│   │   ├── Experience.jsx     # LTIMindtree timeline, education, certifications
│   │   ├── FloatingNav.jsx    # Sticky navigation
│   │   ├── Hero.jsx           # Split hero, portrait, résumé card, stats
│   │   ├── Projects.jsx       # Spotlight + secondary project cards
│   │   ├── SectionHeading.jsx # Shared eyebrow + title
│   │   └── Stack.jsx          # Grouped skill chips
│   └── hooks/
│       └── useReveal.js   # Scroll-reveal hook
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── report.md              # This report
```

---

## 6. Content Inventory

### 6.1 Profile (src/content.js)

- **Name:** Partha Pratim Manna
- **Role:** Full-Stack · AI · Cloud & Infra Engineer
- **Location:** Pune, India
- **Email:** parthapm2018@gmail.com
- **Resume:** /resume.pdf
- **Availability:** Open for collaboration — Cloud, AI & select full-stack builds
- **Socials:** GitHub, LinkedIn, LeetCode, Download Resume

### 6.2 Hero Stats

| Value | Label                                      |
|-------|--------------------------------------------|
| 8.6   | BCA CGPA · IEM Kolkata                     |
| 5+    | Full-Stack & AI Builds                     |
| 2×    | Hackathon Builder                          |

### 6.3 Spotlight Projects

| # | Project | Description | Key Technologies | Live Demo | Source |
|---|---------|-------------|------------------|-----------|--------|
| 1 | Aura — Real-Time Social Listening Platform | Synchronized media platform with central lobby (Nexus) and isolated listening rooms for simultaneous YouTube playback, live chat, and collaborative queue management. | FastAPI, Async SQLAlchemy, React, Tailwind CSS, Socket.IO | https://aura-opal-pi.vercel.app/ | github.com/itz-parth/AURA |
| 2 | RoastMyResume — AI Resume & ATS Analyzer | Full-stack AI resume evaluation platform that parses uploaded documents, computes ATS compatibility scores, and generates section-by-section feedback. | Python, FastAPI, React, pypdf, python-docx, LLM API, Render | https://roast-my-resume-chi.vercel.app/ | github.com/itz-parth/RoastMyResume |

### 6.4 Secondary Projects

| Project | Context | Description | Technologies |
|---------|---------|-------------|--------------|
| Driver Behavior Assessment System | Final Year Project Lead · 5-Member Team | Real-time driver drowsiness and distraction monitoring using facial landmark detection. | Python, OpenCV, Facial Landmarks, Streamlit |
| Skin Compatibility Analyzer | Diversion State-Level Hackathon · 2-Member Team | ML-powered analyzer evaluating 500+ cosmetic ingredients. | React, FastAPI, Scikit-learn, Python |
| HackOlution Rapid Prototype | HackOlution · Inter-College Hackathon | End-to-end full-stack web prototype shipped under hackathon constraints. | React, REST APIs, Tailwind CSS, Rapid Prototyping |

### 6.5 Experience

| Attribute | Value |
|-----------|-------|
| Company | LTIMindtree |
| Role | Cloud and Infra Management Engineer |
| Location | Pune, India |
| Period | Aug 2026 – Present |
| Focus | Enterprise IT infrastructure operations, ITIL v4 (incident/problem/change management), AWS & Azure cloud architecture tracks |

### 6.6 Education

| Attribute | Value |
|-----------|-------|
| School | Institute of Engineering and Management (IEM), Kolkata |
| Degree | Bachelor of Computer Applications (BCA) |
| Period | 2023 – 2026 |
| Score | 8.6 / 10.0 |

### 6.7 Certifications

| Certification | Status |
|---------------|--------|
| AWS Cloud Practitioner | Prep Done |
| Microsoft Azure Fundamentals (AZ-900) | In Progress |
| ITIL v4 | In Progress |

### 6.8 Technical Stack (grouped)

| Group | Items |
|-------|-------|
| Backend & Real-Time | FastAPI, Node.js, Async SQLAlchemy, Socket.IO, WebSockets, REST APIs |
| AI & Cloud | LLM APIs, OpenCV, Scikit-learn, Streamlit, AWS, Azure |
| Frontend | React, Tailwind CSS, HTML5, CSS3 |
| Languages | Python, JavaScript, SQL, C++, Java |
| Databases | PostgreSQL, MongoDB, MySQL |
| Cloud & Tools | Docker, Git, Render, Linux |

---

## 7. Components

| Component | Responsibility |
|-----------|----------------|
| `App.jsx` | Root layout; orders sections (Hero → Projects → Experience → Stack → Contact); provides skip-to-content link and FloatingNav. |
| `Hero.jsx` | Split terracotta/espresso hero with portrait, résumé card, hero stats, and CSS-only motion (glow, grain, letter rise, sheen, halo, float). |
| `Projects.jsx` | Two spotlight cards with UI mockups plus three secondary build cards. |
| `Experience.jsx` | LTIMindtree timeline entry, education summary, and certification list. |
| `Stack.jsx` | Grouped skill-chip display from `stackGroups`. |
| `Contact.jsx` | Contact band with copy-email button, social links, and footer. |
| `SectionHeading.jsx` | Shared eyebrow + title used by each section. |
| `FloatingNav.jsx` | Sticky navigation with anchors to #projects, #experience, #stack, #contact. |
| `useReveal.js` | Scroll-triggered reveal hook for sections and staggered items. |

---

## 8. Build & Deployment

### 8.1 Available Scripts (package.json)

| Script | Command | Purpose |
|--------|---------|---------|
| `dev` | `vite` | Start local dev server (usually http://localhost:5173) |
| `build` | `vite build` | Production build output to `/dist` |
| `preview` | `vite preview` | Preview the production build locally |

### 8.2 Vite Configuration (vite.config.js)

- Plugins: `@vitejs/plugin-react`, `@tailwindcss/vite`
- No additional build overrides; standard Vite defaults apply.

### 8.3 Deployment Notes

- Frontend is suitable for static hosting (Vercel, Netlify, GitHub Pages, etc.).
- Project backends (Aura, RoastMyResume) are deployed separately on Render.
- `resume.pdf` is served from `/public` and linked as a downloadable asset.

---

## 9. Accessibility & UX

- **Skip-to-content link** for keyboard users.
- **Focus-visible outlines** (copper color, 2px, offset 2px) for keyboard navigation.
- **`prefers-reduced-motion`** media query disables animations, grain, and sheen when requested.
- **`scroll-behavior: smooth`** for anchor navigation (disabled under reduced motion).
- **Semantic HTML** with `<main>`, `<a>` anchors, and ARIA-conscious patterns.
- **Mobile-responsive** layout; hero portrait hidden on small screens per `content.js` mobile design.

---

## 10. Risks & Limitations

| Item | Description | Mitigation |
|------|-------------|------------|
| Single data file | All content in `content.js`; growing content could make the file large. | Consider splitting into domain-specific data files if the site expands significantly. |
| No backend in this repo | Portfolio itself is static; project demos link to external deployments (Vercel/Render). | External services are outside this repo's control; monitor uptime separately. |
| Images in WebP | `portrait.webp` and `avatar.webp` used; older browsers may lack support. | WebP is widely supported; consider JPEG/PNG fallbacks if legacy support is required. |
| No test suite | No testing framework configured. | Add Vitest/React Testing Library if component logic grows. |

---

## 11. Recommendations

| Priority | Recommendation | Effort |
|----------|----------------|--------|
| Medium | Add a blog or "writes" section to demonstrate thought leadership. | Medium |
| Low | Add a `sitemap.xml` and `robots.txt` for SEO discoverability. | Low |
| Low | Integrate basic analytics (e.g., Plausible or GoatCounter) for visitor insights. | Low |
| Medium | Add unit/component tests with Vitest + React Testing Library. | Medium |
| Low | Add a dark/light theme toggle (current theme is fixed dark). | Medium |

---

## 12. Conclusion

The Partha Pratim Manna Portfolio is a modern, maintainable, and accessible one-page site built with a contemporary frontend stack (React 19 + Vite 8 + Tailwind CSS 4). Content is centralized in `src/content.js`, making it easy to keep the profile, projects, experience, and skills up to date. The site is ready for local development, production building, and static hosting. With minor enhancements (testing, SEO files, optional blog), it can serve as a strong professional presence.

---

## Appendix A: File Reference

| File | Purpose |
|------|---------|
| `src/content.js` | Single source of truth for all site copy and project data |
| `src/App.jsx` | Root component and section ordering |
| `src/index.css` | Tailwind theme, custom colors, animations, reduced-motion handling |
| `src/main.jsx` | React entry point with StrictMode |
| `vite.config.js` | Vite + React + Tailwind configuration |
| `package.json` | Project metadata, dependencies, and npm scripts |
| `public/resume.pdf` | Downloadable CV |
| `public/portrait.webp` | Hero portrait image |
| `public/avatar.webp` | Avatar / favicon |

---

*End of report*
