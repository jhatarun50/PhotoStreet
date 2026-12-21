# Part 26 edge cases — tests

Each case lists how it is handled in code and how to test it. Automated
smoke coverage (headless Chrome via CDP, per tier with `?tier=0|1|2`):
no console errors, no horizontal overflow, hero LCP image present,
`html[data-tier]` correct, Lenis/cursor/pin present only on tier 2.

## a) No-JS / JS failure
- Content is visible by default; hidden reveal states exist only under
  `html.js[data-tier]` (set by the inlined capability script in `<head>`).
- Failsafe: the capability script arms a 2.5s timer — if no reveal ever
  fired (no `.is-visible`, no `view-tl`), it adds `.reveal-all`, which
  forces all reveal content visible.
- Test: disable JavaScript → page fully visible, filmstrip scrolls
  natively, forms use native validation. Break the Base module bundle →
  after 2.5s any stuck `[data-reveal]` content appears.

## b) Late fonts/images/embeds/consent bar
- Fonts use `font-display: swap` with metric-matched fallbacks;
  images reserve aspect-ratio; consent is a `position:fixed` overlay
  (card or bottom bar) so it never shifts layout.
- Test: throttle Slow 4G + 4× CPU on `?tier=1` → CLS stays ~0 except a
  possible ≤0.001 font-swap residue; open "Manage cookies" → no shift.

## c) iOS Low Power Mode / blocked autoplay
- Reels keep the poster and show a labelled round play button when
  `play()` rejects or Save-Data/reduced-motion/tier 0 applies; tap
  retries with a user gesture.
- Test: block media autoplay (DevTools overrides) or emulate
  Save-Data → play buttons visible; tap plays muted loop.

## d) Safari
- `100svh` used for hero/filmstrip; capability does not rely on
  `deviceMemory`/`connection` (missing signals = unknown → coarse
  pointers classify tier 1); ScrollTrigger `ignoreMobileResize: true`;
  no filmstrip pin on coarse pointers (`pointer:fine` required);
  backdrop-filter remains only on the nav pill.
- Test: Safari/WebKit at desktop width → no pin resize jumps; iPad
  (coarse) → native filmstrip scroll.

## e) Resize / orientation
- ScrollTrigger refresh is debounced (200ms) on resize and run once
  after `document.fonts.ready`.
- Test: rotate/resize during the filmstrip pin and after load → no
  jump or misaligned track.

## f) Hidden tab
- Reels pause on `visibilitychange`; the contact-sheet cycle checks
  `document.hidden`; Lenis `autoRaf` suspends when hidden; cursor rAF
  only runs while settling.
- Test: switch tab for 10s on the homepage → no motion/battery drain
  on return; videos paused.

## g) ClientRouter navigation
- `astro:before-swap` kills ScrollTriggers bound to the outgoing DOM;
  Base/Filmstrip/Work listeners are bound once per document (dataset
  guards), SplitText marks handled headings, and the resize-refresh
  listener is bound once per session.
- Test: navigate home → work → services → home 30 times in a loop,
  watching heap (Performance monitor) → no steady growth, no console
  errors, no duplicated filter/menu behaviour.

## h) Hover-only effects
- JS pointer effects (spotlight, magnetic, parallax, cursor) require
  `(pointer: fine)`; CSS hover states are the residual risk area —
  touch gets active/pressed feedback via `:active` scale where defined.
- Test: touch device/emulation → no stuck hover states after tap.

## i) Keyboard / AT
- Global `:focus-visible` rings remain; tabs (services/process) have
  full keyboard models; aria-live regions (work count, site-check
  status) update on user action only, not continuously.
- Test: keyboard-only walk of nav, process tabs, work filters, FAQ at
  each tier → visible focus everywhere, no traps.

## j) High-DPI + low RAM
- Tier 0/1 classify from `deviceMemory` when present; images are
  lazy + `content-visibility` below the fold; srcsets cap at the
  sizes the layout needs.
- Test: DevTools tier 1 (`?tier=1`) on a DPR-3 emulation → no
  horizontal scroll, images sharp but not oversized in the network log.

## k) Slow API / offline
- Site Check: 60s timeout, friendly errors with retry, session cache.
- Enquiry form: 15s AbortController timeout on the Web3Forms POST,
  inline error alert with WhatsApp/email fallbacks; service worker
  serves `/offline/` for navigations when the network fails.
- Test: throttle to Slow 3G / offline → site check errors are readable
  and retryable; form shows the error alert, never hangs.

## l) Print / forced colors
- Print stylesheet forces reveal content visible and kills animations.
- Forced-colors block gives CanvasText borders (cards, toast) and
  ButtonText for the connector/cursor so meaning is not colour-only.
- Test: print preview (content all visible) and Windows forced-colors
  mode (borders/structure remain).

## m) Extreme viewports
- Verified overflow-free at 320px, 390px, 1440px, 1920px and 2560px
  widths in the tier smoke test; 200% zoom behaves as a narrower
  layout viewport (same checks); larger system fonts wrap within
  max-width containers (container model uses minmax(0,1fr) grids).
- Test: resize through 320 → 2560 and zoom 200% → no horizontal
  scrollbar, no clipped headings/buttons.
