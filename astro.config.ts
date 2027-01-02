import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile, appendFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { SITE_URL } from './src/data/site';

const isStaging = process.env.PUBLIC_ENV === 'staging';

// Static output. SITE_URL lives in src/data/site.ts (change it there only).
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({ filter: (page) => !page.endsWith('/offline/') }),
    {
      name: 'staging-robots',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          if (!isStaging) return;
          const outDir = fileURLToPath(dir);
          await writeFile(join(outDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
          await appendFile(join(outDir, '_headers'), '\n/*\n  X-Robots-Tag: noindex, nofollow\n');
        },
      },
    },
  ],
  // Part 11A: the six old flat service URLs redirect to the new taxonomy.
  redirects: {
    '/services/web-development': '/services/digital-solutions/website-development/',
    '/services/seo': '/services/digital-solutions/seo/',
    '/services/brand-management': '/services/creative-branding/brand-identity/',
    '/services/brand-photography': '/services/photography-videography/',
    '/services/social-media-management': '/services/digital-solutions/social-media-management/',
    '/services/ads-performance': '/services/digital-solutions/digital-marketing/',
    // Fix 4: /work/[slug] detail pages deleted — old URLs go to /work/.
    '/work/product-first-visuals': '/work/',
    '/work/storefront-that-converts': '/work/',
    '/work/search-growth-measured': '/work/',
    '/work/identity-campaign-system': '/work/',
    '/work/always-on-social-content': '/work/',
    '/work/launch-campaign-that-sells': '/work/',
    '/work/lifestyle-product-stories': '/work/',
    '/work/catalog-checkout-ready': '/work/',
    '/work/editorial-product-frames': '/work/',
  },
  compressHTML: true,
  // Run dev + preview on 5173 (explicit --port flags, e.g. Playwright 4322
  // or the receipts script 4333, still take precedence).
  server: {
    port: 5173,
  },
  build: {
    // Hashed asset filenames under /_astro/ (safe to cache immutably).
    assets: '_astro',
    // Inline the (single, shared) stylesheet: 'auto' only inlines <4KB,
    // and the render-blocking request cost more than the HTML grows.
    // Part 29/8: external hashed CSS (cacheable) instead of one giant
    // inline <style>; only sub-4KB sheets stay inline.
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
  },
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
});
