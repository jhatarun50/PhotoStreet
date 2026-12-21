// Part 24: generate dist/sitemap-images.xml + dist/video-sitemap.xml
// from the built HTML (runs in `npm run build` between astro build
// and the service-worker generator).
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = join(process.cwd(), 'dist');
const SITE = 'https://photostreets.com';
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (u) => (u.startsWith('http') ? u : `${SITE}${u.startsWith('/') ? u : `/${u}`}`);

function listHtml(dir, base = dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) listHtml(full, base, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const pageUrl = (file) => {
  const rel = relative(dist, file).split('\\').join('/');
  if (rel === 'index.html') return `${SITE}/`;
  return `${SITE}/${rel.replace(/index\.html$/, '')}`;
};

// --- Image sitemap: every content <img> (skip logo/favicon-esque) ---
const imageEntries = [];
const seen = new Set();
for (const file of listHtml(dist)) {
  const rel = relative(dist, file).split('\\').join('/');
  if (rel === '404.html' || rel === 'offline/index.html') continue;
  const html = readFileSync(file, 'utf8');
  const loc = pageUrl(file);
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    const srcMatch = tag.match(/\ssrc="([^"]+)"/);
    if (!srcMatch) continue;
    const src = srcMatch[1];
    if (!src.startsWith('/_astro/') || src.includes('logo')) continue;
    const alt = (tag.match(/\salt="([^"]*)"/) || [])[1] || '';
    const key = loc + '|' + src;
    if (seen.has(key)) continue;
    seen.add(key);
    imageEntries.push({ loc, src: abs(src), title: alt });
  }
}

const imagesXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...imageEntries.map(
    (e) =>
      `  <url><loc>${esc(e.loc)}</loc><image:image><image:loc>${esc(e.src)}</image:loc>${
        e.title ? `<image:title>${esc(e.title)}</image:title>` : ''
      }</image:image></url>`,
  ),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(dist, 'sitemap-images.xml'), imagesXml);

// --- Video sitemap: reel cards parsed from the homepage HTML ---
const homeHtml = readFileSync(join(dist, 'index.html'), 'utf8');
const grab = (re) => [...homeHtml.matchAll(re)].map((m) => m[1].trim());
const posters = grab(/<video class="reel-video"[^>]*\sposter="([^"]+)"/g);
const mp4s = grab(/data-mp4="([^"]+)"/g);
const titles = grab(/class="reel-title">([^<]+)</g);
const descs = grab(/class="reel-desc">([^<]+)</g);
const durations = grab(/class="reel-duration">([^<]+)</g);
let uploadDate = '2025-01-01';
try {
  const reelsSrc = readFileSync(join(process.cwd(), 'src/data/reels.ts'), 'utf8');
  const m = reelsSrc.match(/UPLOAD_DATE_PLACEHOLDER = '([^']+)'/);
  if (m) uploadDate = m[1];
} catch {}

const secs = (d) => {
  const parts = d.split(':').map((n) => Number(n) || 0);
  return parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0] || 0;
};

const videoXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
  `  <url><loc>${SITE}/</loc>`,
  ...posters.map((poster, i) =>
    [
      '    <video:video>',
      `      <video:thumbnail_loc>${esc(abs(poster))}</video:thumbnail_loc>`,
      `      <video:title>${esc(titles[i] || 'Reel')}</video:title>`,
      `      <video:description>${esc(descs[i] || titles[i] || 'Reel')}</video:description>`,
      `      <video:content_loc>${esc(abs(mp4s[i] || ''))}</video:content_loc>`,
      `      <video:duration>${secs(durations[i] || '0:12')}</video:duration>`,
      `      <video:publication_date>${uploadDate}</video:publication_date>`,
      '    </video:video>',
    ].join('\n'),
  ),
  '  </url>',
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(dist, 'video-sitemap.xml'), videoXml);
console.log(`sitemaps generated: ${imageEntries.length} images, ${posters.length} videos`);
