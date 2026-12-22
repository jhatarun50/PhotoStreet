# Real-user monitoring (Part 29)

Cookieless field measurement via the `web-vitals` attribution build
plus a long-animation-frame observer. No cookies, no PII — payloads
carry the path only (no query string).

## Collection

- Sampled at 20% of sessions (`Math.random() < 0.2` at load, or force
  with `?rum=1` for QA). The collector (`src/scripts/rum.ts`) is
  lazy-loaded on idle only for sampled sessions.
- Metrics: LCP, CLS, INP, FCP, TTFB (attribution build), plus `loaf`
  beacons for individual long animation frames ≥100ms (throttled to
  one per 10s).
- Transport: `navigator.sendBeacon` to `POST /api/vitals` (keepalive
  fetch fallback). Endpoint: `functions/api/vitals.ts` (Cloudflare
  Pages Function) — validates and whitelists fields, logs the payload,
  and writes an Analytics Engine data point when a `VITALS` dataset
  binding is configured (`blobs: [page, metric, tier, topLoafScript]`,
  `doubles: [value]`, `indexes: [page]`).

## Payload

```json
{
  "metric": "lcp",
  "value": 1820.4,
  "rating": "needs-improvement",
  "page": "/services/photography-videography/food-photography/",
  "tier": "2",
  "effectiveType": "4g",
  "deviceMemory": 8,
  "hardwareConcurrency": 8,
  "viewport": "390x844",
  "navigationType": "navigate",
  "prerender": false,
  "bfcache": false,
  "topLoafScript": "https://photostreets.com/_astro/gsap.x.js",
  "attribution": "img.hero12-img"
}
```

- `navigationType`: PerformanceNavigationTiming type (`navigate`,
  `reload`, `back_forward`, `prerender`); `prerender` mirrors
  `document.prerendering`, `bfcache` is set from the `pageshow`
  persisted flag.
- `topLoafScript`: script URL responsible for the longest observed
  long animation frame this page view (empty until one is seen).
- `attribution`: short element descriptor for LCP/CLS/INP origins
  (tag + up to two classes, or the LCP image URL, truncated to 120
  chars). No text content is ever sent.

## Dashboard queries

Against the Analytics Engine dataset (SQL) or any warehouse table
with the same columns:

```sql
-- p75 LCP by page (last 28 days)
SELECT page,
  quantile(0.75)(value) AS p75_lcp_ms,
  count() AS samples
FROM vitals
WHERE metric = 'lcp'
GROUP BY page
ORDER BY p75_lcp_ms DESC;

-- Core Web Vitals pass rates by tier
SELECT tier, metric,
  mean(toTypeName(rating = 'good')) AS good_share,
  quantile(0.75)(value) AS p75
FROM vitals
GROUP BY tier, metric;

-- INP regressions by interaction target
SELECT attribution, quantile(0.75)(value) AS p75_inp, count() AS n
FROM vitals
WHERE metric = 'inp'
GROUP BY attribution
ORDER BY p75_inp DESC
LIMIT 10;

-- Worst long-animation-frame offenders
SELECT topLoafScript, count() AS occurrences,
  quantile(0.75)(value) AS p75_loaf_ms
FROM vitals
WHERE metric = 'loaf'
GROUP BY topLoafScript
ORDER BY occurrences DESC;

-- Field performance on slow networks / low-end devices
SELECT effectiveType, quantile(0.75)(value) AS p75_lcp
FROM vitals
WHERE metric = 'lcp' AND effectiveType IN ('3g', '2g', 'slow-2g')
GROUP BY effectiveType;

-- Tier downgrade pressure (probe/guard):
-- compare tier distribution against deviceMemory buckets
SELECT tier, deviceMemory, count() AS sessions
FROM vitals
GROUP BY tier, deviceMemory;
```

Alerting suggestions: p75 LCP > 2500ms or p75 INP > 200ms on any key
page for 3 consecutive days; `loaf` occurrences from one script URL
rising week over week.
