// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` to the owner's real domain (§15.8). Drives canonical URLs + sitemap.
const SITE = process.env.SITE_URL || 'https://example.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // §10: all CSS extracted to external files so `style-src 'self'` holds with no 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  integrations: [sitemap()],
});
