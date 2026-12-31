# Aditya Gujar Pasi — Developer Portfolio

Personal developer portfolio built with **Angular 21**, **Bootstrap 5**, **Bootstrap Icons**, **TypeScript**, and a **Deep Space + Aurora** theme (Dark mode default with a persistent Light/Dark mode toggle).

## Features
- **Single-page responsive layout** optimized for mobile, tablet, and desktop
- **Deep Space + Aurora design system** with Sky Blue & Indigo accents (`data-bs-theme` Dark default + Light mode toggle saved in `localStorage`)
- **Single source of truth** (`src/app/data/portfolio.data.ts`) for all personal info, skills, experience, education, projects, and links
- **Profile Photo & Resume PDF** integrated (`public/images/profile.jpg`, `public/resume.pdf` downloading as `Aditya_Gujar_Pasi_Resume.pdf`)
- **PolyGlotAI Featured Case Study** with real UI screenshots and an accessible modal gallery
- **Ongoing Project Highlight** (`Angular Voice Assistant / Language Learning` clearly marked `In Progress`)
- **Education & Experience Timeline** — Crimsons Systems internship (Aug–Sep 2026, IT Park Jabalpur) & BCA at St. Aloysius College (Autonomous), Jabalpur
- **Contact Section** with Copy Email, `mailto:`, GitHub/LinkedIn links, Resume PDF download, and **Formspree-ready** contact form
- **SEO & Accessibility** — OpenGraph/Twitter meta tags, skip-to-content link, semantic landmarks, keyboard `Escape` modal close, and `prefers-reduced-motion` support
- **Vercel Ready** (`vercel.json` included with SPA fallback rewrites)

## Quick Start

> Requires **Node.js LTS** installed and available in your terminal `PATH`.

```powershell
cd F:\Angular_Practices\aditya-portfolio
npm install
npm start
```

Open `http://localhost:4200` in your browser.

## Build & Unit Tests

```powershell
npm test -- --no-watch
npm run build
```

Production build outputs to `dist/aditya-portfolio/browser`.

## Remaining Setup (Optional)

All personal info, photo, resume PDF, internship dates, education, email, GitHub, and LinkedIn are already configured in `src/app/data/portfolio.data.ts`.

- **Formspree Contact Form:** Open [formspree.io/forms](https://formspree.io/forms) → click your form → **Integration** → copy the endpoint (`https://formspree.io/f/xxxxxxxx`) and replace `formspreeEndpoint` in `src/app/data/portfolio.data.ts`.
- **Project Links (Optional):** Add real `githubUrl` / `liveUrl` values inside `PROJECTS_LIST` whenever public.

## Deploy to Vercel

1. Push to GitHub (`https://github.com/Young-Mind-Sun/Aditya_Portfolio.git`).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import `Young-Mind-Sun/Aditya_Portfolio`.
3. Verify settings (auto-detected for Angular):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist/aditya-portfolio/browser`
4. Click **Deploy**. `vercel.json` handles SPA routing and asset caching automatically.
