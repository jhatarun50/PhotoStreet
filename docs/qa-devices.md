# Real-device QA checklist (Part 29)

Run through this list on each device class before launch and after
major motion/perf changes. Automated tiers: `?tier=0|1|2` (see
docs/edge-cases.md); Playwright suite in tests/tier.spec.ts.

## 2GB Android (tier 0/1 path)
- [ ] Chrome data-saver / Lite mode off-by-default check: `?tier=0`
      renders with no Lenis, no cursor, native filmstrip, static
      marquee, instant filters; content fully visible with no JS.
- [ ] Scroll the homepage end-to-end (6x CPU throttle in DevTools at
      minimum): no jank freezing, no blank sections (content-visibility
      placeholders resolve), images lazy-load progressively.
- [ ] Enquiry wizard completes on a slow connection; step validation
      errors appear inline.

## iPhone in Low Power Mode
- [ ] Reels show posters with play buttons (autoplay rejected);
      tapping a reel plays it muted/looping.
- [ ] No horizontal scroll at 360–430px widths; 100svh hero fits.
- [ ] Address bar show/hide during scroll does not jump the hero
      perforation strip or pin (filmstrip is native on coarse pointers).

## Data Saver on (Save-Data header)
- [ ] Capability classifies tier 0: no speculation rules, reels are
      poster + tap-to-play, no prerender/prefetch behaviour expected.
- [ ] Site Check and enquiry still work (interaction-triggered only).

## Offline
- [ ] Reload with network off after first visit: service worker serves
      the cached shell; uncached routes show the /offline/ page.
- [ ] Enquiry submit offline shows the inline error (no hang); the
      15s timeout fires as a last resort.
- [ ] Site Check offline shows its error state with retry.

## 3G throttle (DevTools Slow 3G + 4x CPU)
- [ ] LCP < 2.0s on a service page; CLS ~0 (font swap + consent bar
      do not shift content).
- [ ] `?tier=1`: CSS reveals only, native filmstrip, hover states
      absent on touch; mega-menu still opens (tap) and locks scroll.
- [ ] RUM sample: `?rum=1` page includes a `/api/vitals` beacon in the
      Network panel after INP/LCP settle.

## Backgrounded tab / app switch
- [ ] Switch away for 30s on the homepage: contact-sheet cycle and
      any playing reel pause; return shows no catch-up animation burst.
- [ ] Background the tab mid-filmstrip-pin (desktop): pin position is
      retained on return, no jump.

## DPR / zoom / text size
- [ ] 200% browser zoom: no horizontal scroll, nothing clipped.
- [ ] Largest system font size (Android/iOS settings): headings wrap
      inside containers; buttons keep ≥44px targets (FAQ CTA 44px).
- [ ] 320px viewport and 2560px monitor: layout holds, no overflow.

## Navigation memory (desktop Chrome)
- [ ] DevTools Performance Monitor: run 30 router navigations
      (home ↔ work ↔ services) — JS heap growth <10%, no detached
      ScrollTriggers accumulating; filmstrip still pins correctly on
      every return to the homepage (tier 2).
