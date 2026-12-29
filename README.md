# Salma Borchani · Portfolio

Source code of **[salma-borchani.netlify.app](https://salma-borchani.netlify.app)**, the personal website of Salma Borchani, AI engineer and data scientist based in Paris.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Netlify](https://img.shields.io/badge/hosted%20on-Netlify-00C7B7?logo=netlify&logoColor=white)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20FR-1f6f73)

---

## Contents

1. [About the site](#about-the-site)
2. [Features](#features)
3. [Tech stack](#tech-stack)
4. [Getting started](#getting-started)
5. [Project structure](#project-structure)
6. [Editing content](#editing-content)
7. [Design](#design)
8. [Deployment](#deployment)
9. [License and contact](#license-and-contact)

---

## About the site

The site presents Salma's work in **machine learning, generative AI and data engineering**, her **published astronomy research**, and her path through Tunisia, the United States, the United Kingdom and France. It is available in **English and French**.

| Page | Content |
|---|---|
| **Home** | Introduction, featured case studies, journey |
| **Work** | All case studies, each on its own page (`/work/<slug>/`) |
| **Research** | Publications, including the co-authored astronomy paper |
| **About** | Background, experience timeline, education, skills, résumé download |

The site is fully static: no backend, no database, no cookies, no analytics and no third-party scripts.

## Features

- **Bilingual.** Every page exists in English (`/…`) and French (`/fr/…`), linked with `hreflang` tags.
- **Content-driven.** All text lives in typed TypeScript files. Components never hard-code content.
- **Accessible.** Designed for WCAG 2.1 AA: AA text contrast, a skip link, visible focus, full keyboard navigation and `prefers-reduced-motion` support. The site stays fully readable without JavaScript.
- **Fast.** Static HTML and CSS, self-hosted fonts, and illustrations generated as inline SVG at build time. Client-side JavaScript is limited to the mobile menu and a fade-in on scroll.
- **Search- and share-friendly.** Every page has its own metadata, Open Graph and Twitter cards, and a canonical URL. The site also provides `Person` structured data (JSON-LD), `sitemap.xml` and `robots.txt`.
- **Hardened.** A Content-Security-Policy and other security headers are set in `netlify.toml`.

## Tech stack

| Area | Choice |
|---|---|
| Framework | [Astro](https://astro.build) 7, static output |
| Language | TypeScript (strict) |
| Styling | Scoped component CSS and design tokens in `src/styles/global.css` |
| Fonts | Instrument Sans and IBM Plex Mono, self-hosted via Fontsource |
| Hosting | Netlify, deployed automatically from `main` |

## Getting started

**Requirements:** Node.js 22.12 or later.

```bash
git clone https://github.com/BorchaniSalma/Portfolio.git
cd Portfolio
npm install
npm run dev        # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Run Astro and TypeScript checks |
| `npm run resume` | Regenerate the résumé PDF (see [Résumé](#résumé)) |

## Project structure

```
src/
├── content/        Site content in English: profile, projects, experience, research, skills
│   ├── fr/         French translations, matched to the English records
│   └── types.ts    Shared types for all content records
├── i18n/           Interface labels (EN/FR) and helpers that merge content per language
├── pages/          Routes (EN at the root, FR under fr/), plus 404, sitemap.xml and robots.txt
├── views/          Page templates shared by the English and French routes
├── components/     UI components: header, project cards, timeline, illustrations…
├── layouts/        Base layout: <head>, SEO metadata, structured data
├── styles/         Global styles and design tokens
└── lib/            Small helpers
public/             Static files served as-is: icons, social image, portrait, résumé
resume-source/      HTML source of the résumé PDF
scripts/            Build scripts (résumé generation)
```

## Editing content

All wording lives in `src/content/`. Edit the TypeScript files there and the pages update automatically.

| To change… | Edit |
|---|---|
| Profile, hero and About text, availability note | `src/content/profile.ts` |
| Case studies | `src/content/projects.ts` |
| Experience, education and journey | `src/content/experience.ts` |
| Publications | `src/content/research.ts` |
| Skills | `src/content/skills.ts` |
| Interface labels (navigation, headings, buttons) | `src/i18n/ui.ts` |

**Case studies.** Each public project gets a page at `/work/<slug>/`. Set `featured` and `featuredOrder` to show a project on the homepage. Set `visibility` to control whether it is built: anything marked `pending` or `private` is never published.

### Translations

Facts and settings (dates, links, metric values, visibility) are defined once, in the English files. French text lives in `src/content/fr/` under the same file names. Each French record is matched to its English one by key: project slug, role start date, institution short name, country, arXiv id or skill-group name.

Missing French text falls back to English, so the build never breaks. When you add or change English content, update the French file too.

### Résumé

The downloadable PDF is generated from `resume-source/resume-en.html`:

```bash
npm i -D playwright      # once
npm run resume           # writes public/resume/Salma_Borchani_Resume_EN.pdf
```

A complete multi-page CV is built from `src/content/` with `npm run cv`. It is written to `resume-source/Salma_Borchani_CV_Full_EN.pdf` and is not published on the site.

The download button appears only when that file exists and `resume.enabled` is `true` in `profile.ts`.

### Portrait

The photo lives in `public/images/`, in JPG and WebP at two sizes, and is set by `portrait` in `profile.ts`. Set it to `null` to show the `SB` monogram instead.

> **Everything in `public/` is published as-is.** Only add files that are meant to be public.

## Design

The visual concept is **"scattered signal → reliable structure"**. The hero illustration starts as an irregular field of points, like a sky survey, and resolves into a connected lattice with a highlighted route. It mirrors a path from scientific research to AI engineering.

- **Palette:** warm paper `#f8f6f1`, navy `#24465c` and a teal accent `#1f6f73`, all meeting WCAG AA contrast.
- **Themes:** cybersecurity work uses a dark **cyber** surface (honeycomb grid, circuit traces), and astronomy research uses a **space** night sky (stars, orbits). Set `theme: 'cyber' | 'space'` on a project or role to apply one.
- **Illustrations:** original, deterministic SVG generated at build time. They are decorative (`aria-hidden`) and do not represent data.
- **Motion:** subtle, and fully disabled under `prefers-reduced-motion`.

## Deployment

The site is hosted on Netlify. `netlify.toml` defines the build command, the Node version, cache rules and security headers. Every push to `main` triggers a new deployment.

The public address comes from `SITE_URL` in `netlify.toml` and is used for canonical URLs, `hreflang` links, Open Graph URLs and the sitemap. If the site moves to a custom domain, update that value. To build locally with a specific address:

```bash
SITE_URL=https://example.com npm run build
```

## License and contact

The **code** is open to read and learn from. The **content** (text, photos and résumé) belongs to Salma Borchani and may not be reused without permission.

- Website: [salma-borchani.netlify.app](https://salma-borchani.netlify.app)
- LinkedIn: [linkedin.com/in/salma-borcheni](https://www.linkedin.com/in/salma-borcheni/)
- GitHub: [@BorchaniSalma](https://github.com/BorchaniSalma)
