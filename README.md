# Salma Borchani — Portfolio

Personal portfolio site: a static site built with [Astro](https://astro.build) and TypeScript.
There is no backend, no database, no contact form and no tracking. The build output (`dist/`) is
plain HTML and CSS plus about 1 KB of JavaScript, for the mobile menu and a gentle fade-in on scroll.

> **Status: not deployed.** Review `APPROVAL-CHECKLIST.md` before publishing.

## Quick start

Requires Node.js ≥ 22.

```bash
npm install
npm run dev        # http://localhost:4321, live reload
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
npm run check      # TypeScript / Astro type checks
```

## Where things are

```
src/
  content/          ← ALL English text and facts live here (edit these files)
    profile.ts      identity, hero, about, values, links, email/résumé/availability switches
    projects.ts     case studies
    experience.ts   roles, education, the four-country journey
    research.ts     publications
    skills.ts       skill groups, each with its evidence
    types.ts        the shape of each record
    fr/             ← French translations of the text above (same file names)
  i18n/             languages: ui.ts (interface labels in EN + FR), index.ts (merges content per language)
  views/            one file per page type, shared by English and French routes  components/       UI building blocks (Header, ProjectCard, ExperienceTimeline, ResearchCard…)
  layouts/Base.astro  <head>, SEO, Open Graph, Person structured data, header and footer
  pages/            routes: /, /work/, /work/[slug]/, /research/, /about/ and the same under /fr/; 404, robots.txt, sitemap.xml
  styles/global.css design tokens (colours, type scale, spacing) and shared styles
  lib/              helpers (seeded random numbers for the illustrations, site settings)
public/             served as is: favicon, og.png (social preview), résumé PDF, images
```

Components never hard-code facts. To change wording, edit `src/content/*.ts`.

## Common edits

### Publish the email address
In `src/content/profile.ts`, set `publishEmail: true`. It then appears in the contact section, the footer
and the structured data, as a simple `mailto:` link.

### Update the résumé download
The public résumé is generated from `resume-source/resume-en.html`, a public version with no phone number and no
uncleared employer figures.

1. Edit `resume-source/resume-en.html`.
2. Run `npm run resume`. It needs Playwright: run `npm i -D playwright && npx playwright install chromium` once.
3. The script writes `public/resume/Salma_Borchani_Resume_EN.pdf`. Commit it.

The download button appears in the hero and contact sections whenever that file exists and `resume.enabled` is `true`.
To hide it, set `resume.enabled: false`. Never put the private CV (with your phone number) in `public/`: everything
in that folder is published.

### Show an "open to opportunities" note
`profile.availability.enabled = true`. It is off by default.

### Add a portrait
Put a real, approved photo in `public/images/` (about 960×1200, a compressed JPG or WebP), then set:
```ts
portrait: { src: '/images/salma.jpg', alt: 'Salma Borchani' },
```

### Add or edit a project
Add a record to `projects` in `src/content/projects.ts`. Each project gets a page at `/work/<slug>/`.

- `visibility: 'public' | 'pending' | 'private'`: only `public` projects are built.
- `featured: true` and `featuredOrder` place a project on the homepage. Three are featured today.
- `motif` picks the abstract illustration: `retrieval`, `survey`, `simulation`, `graph`, `stream`, `signal` or `thermal`.
- `metrics`: each metric has its own `visibility` and an `attribution` line (who achieved it, and the source).
  Only add a metric once it is approved. Example:
  ```ts
  metrics: [{ value: '<number>', label: '<what was measured, precisely>',
              attribution: '<who achieved it · source>', visibility: 'public' }],
  ```
- `links`: add a real public repository or demo only once it exists.

### Add a project image
The cards use generated abstract illustrations. To use an approved figure or diagram instead, put it in
`public/images/` and extend `ProjectCard.astro` and `work/[slug].astro` to render an `<img>` with
`alt` text. Credit the source and check the licence for figures taken from papers.

### Add a skill group
In `src/content/skills.ts`, add a group with `evidence` text and the `projects` slugs that demonstrate it.

### The French version
Every page exists in English (`/about/`) and French (`/fr/about/`), with an EN / FR switch in the header.
`hreflang` links tell search engines the two pages are translations of each other.

- **Facts and settings** (dates order, metrics values, visibility, links, email…) are set once, in the English files.
- **French text** lives in `src/content/fr/*.ts`, keyed by project `slug`, role `start` date, education `shortName`,
  country, arXiv id and skill-group name. Anything not translated falls back to English, so a missing translation
  never breaks the build.
- **Interface labels** (menu, headings, buttons) are in `src/i18n/ui.ts`, under `en` and `fr`.
- When you add a project in English, add its French text to `src/content/fr/projects.ts` under the same slug.
- Metric labels in French are matched to the English metrics **by position**.

## Design notes

- **Concept: "scattered signal → reliable structure."** The hero illustration starts as an irregular field
  of points, like a sky survey, and settles into a connected lattice with one highlighted route.
  It mirrors the positioning: turning complex problems into reliable AI systems, and a path that runs from
  astronomy research to AI engineering. All illustrations are original, deterministic SVG generated at build time.
  They are decorative (`aria-hidden`) and do not depict data.
- **Palette:** warm paper `#f8f6f1`, navy `#24465c` (the CV accent), slate secondary text, a restrained teal accent `#1f6f73`.
  All text meets WCAG AA contrast.
- **Type:** Instrument Sans (variable) for text, IBM Plex Mono for small technical labels. Both are self-hosted.
- **Themes:** cybersecurity work (Sesame IT / Jizo AI) uses a dark teal "cyber" surface with a honeycomb grid,
  circuit traces, moving packets and a shield; the Wyoming astronomy research uses a "space" night sky with stars, orbits
  and a constellation. They appear on project cards, case-study headers, the homepage research band, the Research page,
  and as small badges in the timeline and journey. A project or role gets a theme with `theme: 'cyber' | 'space'` in its
  content record. The colours are tokens in `global.css` (`.theme-cyber`, `.theme-space`).
- **Motion:** a line-draw in the hero, a gentle fade-in on scroll, and subtle hover states. All of it is turned off under
  `prefers-reduced-motion`. Content stays fully visible without JavaScript.

## SEO

- Each page has its own title and description, Open Graph and Twitter tags, and a 1200×630 `og.png`.
- `Person` JSON-LD with approved facts and `sameAs` links (LinkedIn, GitHub).
- Canonical URLs, `hreflang` links, absolute Open Graph URLs and the sitemap need the public address. It is set in
  `netlify.toml` (`SITE_URL = "https://salma-borchani.netlify.app"`). **If you rename the Netlify site or add a custom
  domain, update that line.** For a local build with the real address:
  ```bash
  SITE_URL=https://your-domain.com npm run build
  ```

To regenerate `public/og.png` after changing the hero (optional), take a screenshot of a 1200×630 layout.
The current image shows the name, title, tagline and hero illustration.

## Deployment on Netlify (only after approval)

`netlify.toml` already holds the build settings (Node 22, `npm run build`, publish `dist`), caching rules and
security headers. No environment variables are needed.

1. Push this repository to GitHub (a private repository is fine).
2. On netlify.com: **Add new site → Import an existing project → GitHub**, pick the repository. The settings are read
   from `netlify.toml`; click **Deploy**.
3. **Site configuration → Change site name** to get a readable free address, e.g. `salma-borchani.netlify.app`.
4. Every push to the main branch redeploys automatically.
5. Later, for a custom domain: **Domain management → Add a domain**. HTTPS is automatic. If you want the custom domain
   to be the canonical address, also set `SITE_URL` in **Site configuration → Environment variables**.

Then confirm that `/sitemap.xml` lists 22 pages and submit it in Google Search Console.

## Quality checks performed

- `npm run build` and `npm run check`: no errors.
- axe-core (WCAG 2.1 AA + best practices) on all 22 pages (English and French, including the dark themed sections): no violations.
- Crawled every internal link and anchor: none broken. Custom 404 page in place.
- Loaded under the Content-Security-Policy from `netlify.toml`: no errors; menu, fonts and animations work.
- French pages: no leftover English interface text; `lang="fr"`, `hreflang` and sitemap alternates verified with a simulated Netlify build.
- Keyboard: the skip link comes first, focus is visible, and the mobile menu opens and closes with the keyboard (Esc closes it and returns focus).
- Without JavaScript, all content and navigation are visible. No horizontal scrolling at 390px.
- Scanned the built output for confidential terms and internal metrics: none found.
- External links (LinkedIn, GitHub, arXiv) **could not be reached from the build sandbox**. Check them by hand.

`npm audit` reports a moderate advisory in `svgo`, a build-time dependency of Astro. It does not ship in the
static output. Update Astro when a fixed release is available.

## Privacy rules for this repository

- Never commit the private brief, full CVs with phone numbers, `.tex` sources or employer documents. `.gitignore` blocks
  `private/` and `*.tex` as a safety net.
- Internal project names, internal counts and infrastructure details are deliberately **not** stored here.
  Add them only after written approval.
