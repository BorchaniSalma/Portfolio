// @ts-check
import { defineConfig } from 'astro/config';

/**
 * SITE_URL is the public domain, e.g. https://salmaborchani.com
 * Leave it unset until a domain is chosen: canonical URLs, the sitemap and
 * absolute Open Graph URLs are only emitted once it is set.
 */
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
