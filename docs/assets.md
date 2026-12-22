# Media assets (Fix 7)

Every media slot on the site is an `Asset` (`src/data/assets.ts`). `Media.astro`
renders a real file from `src/assets/real/<id>.<ext>` when one exists, otherwise
a designed `PlaceholderCard`. Dropping a real file in needs **zero code changes** —
the slot swaps automatically on the next build, and the file then joins the
image/video sitemaps and JSON-LD (placeholders never do).

Accepted extensions: `jpg, jpeg, png, webp, avif` for photos; `mp4, webm` for
video (mp4 preferred). For a video slot, a same-basename image is used as poster.

## Expected files

| Slot | Filename pattern | Ratio | Suggested size |
|---|---|---|---|
| Hero contact sheet | `hero-01.jpg` … `hero-09.jpg` | 4:5 | 1600px wide |
| Reels (video + poster image) | `reel-01.mp4` … `reel-06.mp4` (+ `reel-01.jpg` posters) | 9:16 | 540×960, ≤1.2MB each |
| Filmstrip | `filmstrip-01.jpg` … `filmstrip-12.jpg` | 4:5 | 1200px wide |
| Work featured | `work-featured.jpg` | 21:9 | 2400px wide |
| Work grid | `work-<slug>.jpg` (slug from `src/data/work.ts`) | 4:5 | 1200px wide |
| Case-study cover | `case-<slug>.jpg` | 16:10 | 2000px wide |
| Case-study gallery | `case-<slug>-g1.jpg`, `g2`, … | 4:3 | 1600px wide |
| Industries | `industry-01.jpg` … `industry-08.jpg` | 4:3 | 1200px wide |
| Service heroes | `service-<category-slug>-hero.jpg` | 16:10 | 2000px wide |
| Landing heroes | `landing-<slug>-hero.jpg` | 16:10 | 2000px wide |

Hero frames 2 and 6 are reel slots and reuse `reel-02` / `reel-06` ids.

## Checking what still needs real files

```bash
npm run build
npm run assets:report
```

Prints placeholder slot counts by section (`hero`, `reels`, `filmstrip`, `work`,
`cases`, `industries`, `services`, `landings`) from the built HTML.
