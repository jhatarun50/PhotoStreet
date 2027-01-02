// Part 29: RUM ingest endpoint for Cloudflare Pages Functions.
// POST /api/vitals (sendBeacon, cookieless, no PII — path only).
// Logs the sanitised payload; if an Analytics Engine dataset
// binding named VITALS is configured, also writes a data point.

interface AnalyticsEngineDataPoint {
  blobs: string[];
  doubles: number[];
  indexes: string[];
}

interface PagesContext {
  request: Request;
  waitUntil(promise: Promise<unknown>): void;
  env: Record<string, { writeDataPoint?: (point: AnalyticsEngineDataPoint) => void } | undefined>;
}

const FIELDS = [
  'metric',
  'value',
  'rating',
  'page',
  'tier',
  'effectiveType',
  'deviceMemory',
  'hardwareConcurrency',
  'viewport',
  'navigationType',
  'prerender',
  'bfcache',
  'topLoafScript',
  'attribution',
] as const;

export const onRequestPost = async (ctx: PagesContext): Promise<Response> => {
  let parsed: unknown;
  try {
    parsed = await ctx.request.json();
  } catch {
    return new Response('Bad Request', { status: 400 });
  }
  const source = (parsed || {}) as Record<string, unknown>;
  const clean: Record<string, unknown> = {};
  for (const field of FIELDS) {
    const value = source[field];
    if (typeof value === 'string') clean[field] = value.slice(0, 300);
    else if (typeof value === 'number' && Number.isFinite(value)) clean[field] = value;
    else if (typeof value === 'boolean') clean[field] = value;
    else if (value === null) clean[field] = null;
  }
  if (typeof clean.metric !== 'string' || typeof clean.value !== 'number') {
    return new Response('Bad Request', { status: 400 });
  }
  console.log(JSON.stringify({ vitals: clean }));
  const dataset = ctx.env?.VITALS;
  if (dataset?.writeDataPoint) {
    dataset.writeDataPoint({
      blobs: [String(clean.page || ''), String(clean.metric || ''), String(clean.tier || ''), String(clean.topLoafScript || '')],
      doubles: [clean.value],
      indexes: [String(clean.page || '')],
    });
  }
  return new Response(null, { status: 204 });
};
