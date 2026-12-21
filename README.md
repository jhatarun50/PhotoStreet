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

## Receipts band

`npm run receipts` builds nothing itself — it starts a local production preview (`astro preview` on port 4333), runs Lighthouse against it, and writes the category scores (performance, accessibility, SEO, best practices), LCP and total JS size with today's date to `src/data/receipts.json`. The homepage receipts band renders only when that file exists with `isPlaceholder: false` (the shipped file is a placeholder, so the band stays hidden until you run the script). Run `npm run build` after generating receipts so they land in `dist/`.

## Legal pages

The legal pages (`/privacy`, `/terms`, `/cookies`, `/accessibility`, `/impressum`) are placeholders — have them reviewed by a lawyer before launch, and fill in the company fields in `src/data/legal.ts` (`LEGAL_ENTITY`). Cookieless analytics loads only if `PUBLIC_ANALYTICS_DOMAIN` is set **and** the visitor accepts in the consent panel; no cookies of any kind are set before consent.

## Site check

The homepage Site Check section calls the Google PageSpeed Insights API directly from the browser using `PUBLIC_PSI_KEY` (see `.env.example` — restrict the key by HTTP referrer in Google Cloud Console). For stricter control, move the call to a Cloudflare/Netlify function so the key never ships to the client.
