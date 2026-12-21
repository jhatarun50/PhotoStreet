// Part 29 size budgets (also declared in .size-limit.cjs):
//   inline JS (capability script in dist HTML) <= 4KB
//   tier-2 lazy chunk (largest of gsap/ScrollTrigger/Flip/SplitText/lenis) <= 60KB gz
//   critical CSS (all inline <style> content on the homepage) <= 14KB gz
// Exits non-zero if any budget is exceeded.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = join(process.cwd(), 'dist');
const html = readFileSync(join(dist, 'index.html'), 'utf8');

let failed = false;
const report = (name, bytes, budget, pass) => {
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}: ${(bytes / 1024).toFixed(1)}KB / ${(budget / 1024).toFixed(0)}KB`);
  if (!pass) failed = true;
};

// Inline JS: the capability script block (identified by the ps-tier key).
const scriptBlocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const capability = scriptBlocks.find((s) => s.includes('ps-tier')) || '';
report('inline JS (capability)', Buffer.byteLength(capability), 4 * 1024, Buffer.byteLength(capability) <= 4 * 1024);

// Tier-2 chunk: largest gz among the lazy animation chunks.
const chunkFiles = readdirSync(join(dist, '_astro')).filter((f) =>
  /^(gsap|ScrollTrigger|Flip|SplitText|lenis)/.test(f),
);
let largest = { name: '', bytes: 0 };
for (const f of chunkFiles) {
  const bytes = gzipSync(readFileSync(join(dist, '_astro', f))).length;
  if (bytes > largest.bytes) largest = { name: f, bytes };
}
report(`tier-2 chunk (${largest.name})`, largest.bytes, 60 * 1024, largest.bytes <= 60 * 1024);

// Critical CSS: gzip of all inline <style> content on the homepage.
const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
const cssBytes = gzipSync(Buffer.from(styles.join('\n'))).length;
report('critical CSS (inline styles, gz)', cssBytes, 14 * 1024, cssBytes <= 14 * 1024);

process.exit(failed ? 1 : 0);
