// Fix 7: report placeholder media remaining by section.
// Usage: npm run build && npm run assets:report
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const realDir = join(process.cwd(), 'src/assets/real');
const realFiles = existsSync(realDir) ? readdirSync(realDir) : [];

function listHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) listHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const bySection = new Map();
let placeholders = 0;
let realImages = 0;
let realVideos = 0;
for (const file of listHtml(dist)) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/data-ph-section="([^"]+)"/g)) {
    placeholders++;
    bySection.set(m[1], (bySection.get(m[1]) || 0) + 1);
  }
  realImages += [...html.matchAll(/<img\b[^>]*>/gi)].length;
  realVideos += [...html.matchAll(/<video\b[^>]*>/gi)].length;
}

console.log(`Real files in src/assets/real/: ${realFiles.length ? realFiles.join(', ') : '(none)'}`);
console.log(`Placeholder slots in dist: ${placeholders}`);
for (const [section, count] of [...bySection.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${section}: ${count}`);
}
console.log(`Real <img> tags in dist: ${realImages} (includes logo/favicon-adjacent inline SVGs excluded by tag match), <video> tags: ${realVideos}`);
