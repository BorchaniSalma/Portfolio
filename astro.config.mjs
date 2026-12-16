// @ts-check
import { defineConfig } from 'astro/config';

/**
 * The public address, used for canonical URLs, hreflang links, the sitemap
 * and absolute Open Graph URLs.
 * - SITE_URL wins if set (e.g. https://salmaborchani.com).
 * - On Netlify, the site's main URL (URL) is used automatically.
 * - Locally, neither is set and those tags are simply left out.
 */
const site = process.env.SITE_URL || process.env.URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
