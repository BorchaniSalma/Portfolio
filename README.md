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
