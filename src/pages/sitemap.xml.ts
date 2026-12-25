import type { APIRoute } from 'astro';
import { publicProjects } from '../content/projects';
import { localize, locales } from '../i18n';

/**
 * Sitemap with English and French URLs and hreflang alternates.
 * Absolute URLs need a domain: on Netlify it is picked up automatically
 * (the URL variable); elsewhere set SITE_URL (see README).
 */
export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/world/', '/work/', '/research/', '/about/', ...publicProjects.map((p) => `/work/${p.slug}/`)];
  const abs = (p: string) => new URL(p, site).href;
  const urls = site
    ? paths
        .flatMap((p) =>
          locales.map((l) => {
            const alts = locales.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${abs(localize(a, p))}"/>`).join('\n');
            return `  <url>\n    <loc>${abs(localize(l, p))}</loc>\n${alts}\n  </url>`;
          }),
        )
        .join('\n')
    : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
