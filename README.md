# Yuvraj Bhalchandra Tapre — Portfolio

A premium, responsive personal portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features

- Editorial dark/light theme with a warm accent palette
- Responsive layout (desktop, tablet, mobile)
- Smooth scroll navigation with active section indicator
- Scroll-triggered reveal animations (Framer Motion)
- Accessible markup, keyboard navigation, and skip link
- SEO meta tags + Open Graph / Twitter card metadata
- Downloadable resume (`public/resume.pdf`)
- Contact form with validation and honest backend setup state
- Project cards ready for real content
- 404 page, robots.txt, and sitemap

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Install & Run

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

## Personalization

Most personal content is centralized in:

```
src/data/content.ts
```

Update this file to change:

- Name, title, location, and bio
- Social links (GitHub, LinkedIn, email)
- Skills and categories
- Projects (titles, descriptions, tags, live/source links)
- Education / experience timeline
- Stats

### Important placeholders to replace

- `profile.email` — add your email address (also enables the contact form mailto fallback)
- `profile.linkedin` — add your LinkedIn URL
- `projects` — replace `[PROJECT 1-4]` with real projects
- `public/resume.pdf` — replace with your actual resume PDF
- `index.html` canonical/OG URLs — update if you deploy to a different domain

## Contact Form

The contact form includes client-side validation and clear status messages.

It is **not connected to a backend by default**. To receive messages, connect one of these:

- [Formspree](https://formspree.io/) — post the form to a Formspree endpoint
- [EmailJS](https://www.emailjs.com/) — send from the client
- Your own API endpoint

If you add `profile.email` in `src/data/content.ts`, the form will fall back to opening the visitor's email client with a pre-filled message.

## Project Notes

GitHub profile used: https://github.com/yuvrajtapre06

At the time of building this portfolio, the profile had no public repositories. The Projects section includes editable placeholder cards — replace them with your real work as you publish it.

## Folder Structure

```text
public/
  favicon.svg
  og-image.svg
  resume.pdf
  robots.txt
  sitemap.xml
  404.html
src/
  components/
    About.tsx
    Contact.tsx
    Experience.tsx
    Footer.tsx
    Hero.tsx
    Loader.tsx
    Navbar.tsx
    Projects.tsx
    Reveal.tsx
    SectionHeading.tsx
    Skills.tsx
    Stats.tsx
  data/
    content.ts
  hooks/
    useActiveSection.ts
    useTheme.ts
  App.tsx
  index.css
  main.tsx
```

## Deployment

This is a static Vite site and can be deployed to:

- GitHub Pages
- Vercel
- Netlify

For GitHub Pages with a custom base path, configure `base` in `vite.config.ts`.

## License

Personal portfolio project. Content and branding belong to Yuvraj Bhalchandra Tapre.
