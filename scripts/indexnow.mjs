// Part 24: submit all sitemap URLs to IndexNow.
// Usage: npm run build && npm run indexnow [-- --dry-run]
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const siteTs = readFileSync(join(root, 'src/data/site.ts'), 'utf8');
const key = siteTs.match(/INDEXNOW_KEY = '([^']+)'/)?.[1];
const host = new URL(siteTs.match(/SITE_URL = '([^']+)'/)?.[1] || 'https://photostreets.com').hostname;
if (!key) {
  console.error('indexnow: INDEXNOW_KEY not found in src/data/site.ts');
  process.exit(1);
}

const dist = join(root, 'dist');
const urls = new Set();
const readSitemap = (file) => {
  if (!existsSync(file)) return;
  const xml = readFileSync(file, 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(m[1].trim());
};
readSitemap(join(dist, 'sitemap-0.xml'));
if (!urls.size) readSitemap(join(dist, 'sitemap-index.xml'));

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: [...urls],
};

if (process.argv.includes('--dry-run')) {
  console.log(JSON.stringify({ ...payload, urlList: payload.urlList.slice(0, 5), totalUrls: payload.urlList.length }, null, 2));
  console.log('dry-run: no request sent');
  process.exit(0);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`IndexNow submit: HTTP ${response.status} for ${payload.urlList.length} URLs`);
if (!response.ok) process.exit(1);
