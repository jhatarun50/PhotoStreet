// Part 29: cookieless RUM via web-vitals (attribution build) +
// long-animation-frame observer. Loaded dynamically from Base only
// for the sampled session (20%, or ?rum=1 for QA). Payloads are
// beaconed to /api/vitals (functions/api/vitals.ts on CF Pages);
// no cookies, no PII (path only, no query string).

import { onCLS, onFCP, onINP, onLCP, onTTFB } from 'web-vitals/attribution';

interface VitalPayload {
  metric: string;
  value: number;
  rating: string;
  page: string;
  tier: string;
  effectiveType: string;
  deviceMemory: number | null;
  hardwareConcurrency: number | null;
  viewport: string;
  navigationType: string;
  prerender: boolean;
  bfcache: boolean;
  topLoafScript: string;
  attribution?: string;
}

const w = window as unknown as { __psRumLoaded?: boolean; __psLastVital?: VitalPayload };
w.__psRumLoaded = true;

let bfcache = false;
window.addEventListener('pageshow', (event) => {
  if ((event as PageTransitionEvent).persisted) bfcache = true;
});

let topLoafScript = '';
let topLoafDuration = 0;
let lastLoafSent = 0;

function baseFields(): Omit<VitalPayload, 'metric' | 'value' | 'rating'> {
  const nav = navigator as Navigator & {
    connection?: { effectiveType?: string };
    deviceMemory?: number;
  };
  const navEntry = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;
  return {
    page: window.location.pathname,
    tier: document.documentElement.dataset.tier || '',
    effectiveType: nav.connection?.effectiveType || '',
    deviceMemory: nav.deviceMemory ?? null,
    hardwareConcurrency: navigator.hardwareConcurrency ?? null,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    navigationType: navEntry?.type || '',
    prerender: Boolean(document.prerendering),
    bfcache,
    topLoafScript,
  };
}

function send(payload: VitalPayload): void {
  w.__psLastVital = payload;
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon('/api/vitals', new Blob([body], { type: 'application/json' }))) return;
  } catch {}
  try {
    void fetch('/api/vitals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

function sendMetric(metric: string, value: number, rating: string, attribution?: string): void {
  send({ metric, value, rating, ...baseFields(), ...(attribution ? { attribution: attribution.slice(0, 120) } : {}) });
}

onCLS((m: any) => {
  const src = (m.attribution?.sources || [])[0]?.node as Element | undefined;
  sendMetric('cls', m.value, m.rating, src ? describeEl(src) : undefined);
});
onFCP((m) => sendMetric('fcp', m.value, m.rating));
onLCP((m: any) => {
  const entry = m.attribution?.largestContentfulPaint?.entry as PerformanceEntry & { url?: string; element?: Element } | undefined;
  sendMetric('lcp', m.value, m.rating, entry?.url || (entry?.element ? describeEl(entry.element) : undefined));
});
onINP((m) => {
  const target = m.attribution?.interactionTarget as Element | undefined;
  sendMetric('inp', m.value, m.rating, target ? describeEl(target) : undefined);
});
onTTFB((m) => sendMetric('ttfb', m.value, m.rating));

function describeEl(el: Element): string {
  const tag = el.tagName.toLowerCase();
  const cls = typeof el.className === 'string' ? el.className.split(/\s+/).filter(Boolean).slice(0, 2).join('.') : '';
  return cls ? `${tag}.${cls}` : tag;
}

// LoAF: track the top offending script; beacon long frames directly.
try {
  if (
    'PerformanceObserver' in window &&
    PerformanceObserver.supportedEntryTypes.includes('long-animation-frame')
  ) {
    new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        const sources = (entry as unknown as { sources?: Array<{ scriptURL?: string }> }).sources || [];
        const top = sources[0]?.scriptURL || '';
        if (entry.duration > topLoafDuration && top) {
          topLoafDuration = entry.duration;
          topLoafScript = top;
        }
        const now = performance.now();
        if (entry.duration >= 100 && now - lastLoafSent > 10000) {
          lastLoafSent = now;
          sendMetric('loaf', entry.duration, entry.duration > 200 ? 'poor' : 'needs-improvement', top || undefined);
        }
      });
    }).observe({ type: 'long-animation-frame', buffered: true });
  }
} catch {}
