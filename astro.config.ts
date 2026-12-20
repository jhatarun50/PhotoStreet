import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/site';

// Static output. SITE_URL lives in src/data/site.ts (change it there only).
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [sitemap()],
  compressHTML: true,
  build: {
    // Hashed asset filenames under /_astro/ (safe to cache immutably).
    assets: '_astro',
    // Inline the (single, shared) stylesheet: 'auto' only inlines <4KB,
    // and the render-blocking request cost more than the HTML grows.
    inlineStylesheets: 'always',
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
