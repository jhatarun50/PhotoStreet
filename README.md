# PhotoStreets website

Digital growth agency site: brand photography, reels, web dev, SEO, brand management, social, ads.

Astro (static output) + TypeScript strict. Vanilla JS in component `<script>` tags; no framework islands. See `AGENTS.md` for project rules, tokens, and progress.

## Develop

```bash
npm install
npm run dev      # astro dev
npm run build    # astro build → dist/
npm run preview  # serve the production build
```

All editable content lives in `src/data/*.ts` (site constants, nav, services, work, brands). Photography is served from the Cloudinary CDN via `src/lib/media.ts`; local imagery (logo, favicon) lives in `src/assets/` and is imported.
