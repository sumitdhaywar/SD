# Sumit Sunil Dhaywar — Personal Portfolio

Minimal, editorial personal portfolio for **Sumit Sunil Dhaywar**, AI & Machine Learning Diploma student at CSMSS College of Polytechnic, Chhatrapati Sambhajinagar.

## Tech Stack

- **React 18.3** + **TypeScript 5.6** + **Vite 6**
- **Tailwind CSS 3.4** (class-based dark mode with CSS custom properties)
- **Framer Motion 11** (reduced-motion aware transitions & staggered reveals)
- **Lucide React** icons
- **Google Fonts**: Inter (body) & Manrope (display headings)

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

Run type-checking:

```bash
npm run typecheck
```

## Updating Content

All personal details, education, skills, projects, timeline entries, stats, and SEO/social metadata are centralized in [`src/data/content.ts`](src/data/content.ts). UI components read exclusively from this file.

To replace the resume PDF, update `public/resume.pdf`. Project artwork lives in `public/projects/`.

## GitHub Pages Deployment

This project is configured to work on both root domains and project subpaths (such as `https://sumitdhaywar.github.io/SD/`):

- `vite.config.ts` sets `base: './'` so built asset paths remain relative.
- `public/.nojekyll` prevents Jekyll from processing static files.
- All public assets in `index.html` use `%BASE_URL%` and TypeScript code uses `import.meta.env.BASE_URL`.
- `.github/workflows/deploy.yml` builds and publishes `./dist` automatically on pushes to `main`.

### One-time repository setup

1. Push this repository to GitHub (default branch: `main`).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or trigger **Deploy to GitHub Pages** manually from the **Actions** tab).

## Accessibility & Performance

- Skip-to-content link, semantic landmarks, and `aria-labelledby` section wiring
- Visible `:focus-visible` outlines using the accent token
- Full `prefers-reduced-motion` support (skips intro loader and disables motion transforms)
- Default dark mode (`#111315`) with persisted light mode toggle (`#F6F6F4`) and dynamic `meta[name="theme-color"]`
- Custom dark-themed `public/404.html`, `public/robots.txt`, `public/sitemap.xml`, `public/favicon.svg`, and `public/og-image.svg`
