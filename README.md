<<<<<<< HEAD
# Salma Borchani: Portfolio

The personal website of Salma Borchani, an AI engineer and data scientist based in Paris.

**Live site:** https://salma-borchani.netlify.app

It holds case studies of her work in machine learning, generative AI and data engineering, her published astronomy
research, and her path through Tunisia, the United States, the United Kingdom and France. The site is available in
English and French.

## Built with

- [Astro](https://astro.build) and TypeScript, generating a fully static site
- Self-hosted fonts: Instrument Sans and IBM Plex Mono
- Hosted on Netlify

There is no backend, no database, no contact form, no analytics and no third-party scripts. The only JavaScript is a
small script for the mobile menu and a gentle fade-in on scroll.

## Design

The visual idea is *scattered signal → reliable structure*: the illustrations start as an irregular field of points,
like a sky survey, and settle into a connected structure. Every illustration is original SVG, drawn in code when the
site is built. Two visual themes are drawn from the work itself: a night sky for the astronomy research and a circuit
pattern for the cybersecurity projects.

Accessibility was part of the design from the start:
- text contrast meets WCAG AA
- the whole site works by keyboard, and without JavaScript
- animation is turned off for visitors who prefer reduced motion

## Running it locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Content

All text, the portrait and the résumé belong to Salma Borchani. Please don't reuse them without permission. You're
welcome to read the code and learn from how the site is built.
=======
# Salma Borchani — Portfolio

Source code for **[salma-borchani.netlify.app](https://salma-borchani.netlify.app)**, the personal website of
Salma Borchani, AI Engineer & Data Scientist based in Paris.

The site presents selected work, research, experience and education in **English and French**. It is a fully
static site built with [Astro](https://astro.build) and TypeScript: no backend, no database, no cookies and no
tracking. The only client-side JavaScript is about 1 KB, for the mobile menu and a fade-in on scroll.

## Highlights

- **Bilingual:** every page exists at `/…` (English) and `/fr/…` (French), linked with `hreflang`.
- **Content-driven:** all text and facts live in typed TypeScript files; components never hard-code content.
- **Accessible:** tested with axe-core against WCAG 2.1 AA. It is keyboard-navigable, has a skip link and
  visible focus, respects `prefers-reduced-motion`, and stays fully readable without JavaScript.
- **Fast:** static HTML and CSS, self-hosted fonts, and original illustrations generated as inline SVG at build time.
- **Search-friendly:** per-page metadata, Open Graph and Twitter cards, `Person` structured data (JSON-LD),
  canonical URLs, a sitemap and `robots.txt`.
- **Hardened:** a Content-Security-Policy and other security headers configured in `netlify.toml`.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Astro 7 (static output) |
| Language | TypeScript (strict) |
| Styling | Scoped CSS and design tokens in `src/styles/global.css` |
| Fonts | Instrument Sans and IBM Plex Mono, self-hosted via Fontsource |
| Hosting | Netlify, deployed automatically from `main` |

## Getting started

Requires **Node.js 22.12 or later**.

```bash
npm install
npm run dev        # local development server at http://localhost:4321
```

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Run Astro and TypeScript checks |
| `npm run resume` | Regenerate the résumé PDF (requires Playwright, see below) |

## Project structure

```
src/
  content/          Site content in English: profile, projects, experience, research, skills
    fr/             French translations, keyed to the English records
    types.ts        Shared types for all content records
  i18n/             Interface labels (EN/FR) and helpers that merge content per language
  views/            Page templates shared by the English and French routes
  pages/            Routes, plus 404, sitemap.xml and robots.txt
  components/       UI components (header, project cards, timeline, illustrations…)
  layouts/          Base layout: <head>, SEO metadata, structured data
  styles/           Global styles and design tokens
  lib/              Small helpers
public/             Static files served as-is (icons, social image, résumé, images)
resume-source/      HTML source of the résumé PDF
scripts/            Build scripts (résumé generation)
```

## Editing content

All wording lives in `src/content/`. Edit the TypeScript files there; the pages update automatically.

- **Profile, hero and About text:** `src/content/profile.ts`
- **Case studies:** `src/content/projects.ts`. Each public project gets a page at `/work/<slug>/`. Use
  `featured` and `featuredOrder` to show a project on the homepage, and `visibility` to control whether it is built.
- **Experience, education and journey:** `src/content/experience.ts`
- **Publications:** `src/content/research.ts`
- **Skills:** `src/content/skills.ts`
- **Interface labels** (navigation, headings, buttons): `src/i18n/ui.ts`

### Translations

Facts and settings (dates, links, metric values, visibility) are defined once, in the English files.
French text lives in `src/content/fr/` under the same file names and is matched by key: project slug, role start
date, institution short name, country, arXiv id and skill-group name. Any missing French text falls back to
English, so the build never breaks. When you add or change English content, update the French file as well.

### Résumé

The downloadable PDF is generated from `resume-source/resume-en.html`:

```bash
npm i -D playwright      # once
npm run resume           # writes public/resume/Salma_Borchani_Resume_EN.pdf
```

The download button appears only when that file exists and `resume.enabled` is `true` in `profile.ts`.

> Everything in `public/` is published as-is. Only add files that are meant to be public.

## Design

The visual concept is **"scattered signal → reliable structure"**: the hero illustration starts as an irregular
field of points, like a sky survey, and resolves into a connected lattice with a highlighted route. It reflects a path
from scientific research to AI engineering.

- **Palette:** warm paper `#f8f6f1`, navy `#24465c` and a teal accent `#1f6f73`, all meeting WCAG AA contrast.
- **Themes:** cybersecurity work uses a dark "cyber" surface (honeycomb grid, circuit traces); astronomy research
  uses a "space" night sky (stars, orbits). Apply a theme with `theme: 'cyber' | 'space'` on a project or role.
- **Illustrations:** original, deterministic SVG generated at build time. They are decorative (`aria-hidden`) and
  do not represent data.
- **Motion:** subtle, and fully disabled under `prefers-reduced-motion`.

## Deployment

The site is hosted on Netlify. `netlify.toml` contains the build command, Node version, cache rules and security
headers, and every push to `main` triggers a new deployment.

The public address is set by `SITE_URL` in `netlify.toml`. Canonical URLs, Open Graph URLs and the sitemap all use it.
If the site moves to a custom domain, update that value. To build locally with a specific address:

```bash
SITE_URL=https://example.com npm run build
```

## Contact

- Website: [salma-borchani.netlify.app](https://salma-borchani.netlify.app)
- LinkedIn: [linkedin.com/in/salma-borcheni](https://www.linkedin.com/in/salma-borcheni/)
- GitHub: [@BorchaniSalma](https://github.com/BorchaniSalma)

© Salma Borchani. The site content, text and photos are personal and may not be reused without permission.
>>>>>>> 7130099df4e6e7049317489225adf791e638bcab
