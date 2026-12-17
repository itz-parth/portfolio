# Partha Pratim Manna — portfolio

A one-page portfolio built with **React + Vite + Tailwind CSS**. Content lives in
one file, and each section is a small component, so the code stays easy to read.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

```bash
npm run build     # production build in /dist
npm run preview   # preview the production build
```

## Structure

| What                          | Where                        |
| ----------------------------- | ---------------------------- |
| Name, intro, email, socials   | `src/content.js`             |
| Stats, projects, experience   | `src/content.js`             |
| Education and certifications  | `src/content.js`             |
| Technical stack               | `src/content.js`             |
| Colours and fonts             | `@theme` in `src/index.css`  |
| Page order                    | `src/App.jsx`                |

### Components

- `Hero.jsx` — split terracotta / espresso hero, portrait, résumé card and stats.
- `Projects.jsx` — two spotlight cards with small UI mockups, plus three builds.
- `Experience.jsx` — LTIMindtree timeline, education and certifications.
- `Stack.jsx` — grouped skill chips.
- `Contact.jsx` — contact band with copy-email button, social links and footer.
- `SectionHeading.jsx` — the shared eyebrow + title used by each section.

## Assets

- `public/portrait.webp` — portrait in the hero.
- `public/avatar.webp` — small avatar and favicon.
- `public/resume.pdf` — file behind “Download CV” / “Download Resume”.

## Notes

- Colours are defined once in `src/index.css`. Change `--color-copper` to swap
  the orange accent.
- The hero motion is CSS-only (ambient glow, grain, letter entrance, sheen,
  portrait float). It turns off under `prefers-reduced-motion`.
- The hero portrait only shows on large screens; below that the layout follows
  the mobile design in `content.js`.
- Anchor links in the hero and mobile menu point at `#projects`, `#experience`,
  `#stack` and `#contact`.
