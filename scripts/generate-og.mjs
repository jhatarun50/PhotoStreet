// Generate the default 1200x630 OG image (src/assets/og-default.jpg)
// from brand tokens: near-black background (#070707), lime accent
// (#d9ff45 legacy accent / #C8FF2E canonical), the PhotoStreets logo
// lockup, and the home tagline. Per-service OG images are generated at
// build time instead (astro:assets getImage crops in [slug].astro).
// Re-run: node scripts/generate-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'src/assets/og-default.jpg');

const W = 1200;
const H = 630;

const background = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="78%" cy="8%" r="75%">
      <stop offset="0%" stop-color="#d9ff45" stop-opacity="0.20"/>
      <stop offset="55%" stop-color="#d9ff45" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#d9ff45" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#efff9a"/>
      <stop offset="55%" stop-color="#d9ff45"/>
      <stop offset="100%" stop-color="#b9e62c"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#070707"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="0" y="${H - 10}" width="${W}" height="10" fill="url(#bar)"/>
</svg>`);

const text = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <style>
    .tag { font-family: Arial, Helvetica, sans-serif; font-size: 37px; font-weight: 600; fill: #F4F1EA; letter-spacing: 0.5px; }
    .sub { font-family: Arial, Helvetica, sans-serif; font-size: 23px; font-weight: 400; fill: #9A9A94; letter-spacing: 2.5px; }
  </style>
  <text class="tag" x="50%" y="452" text-anchor="middle">Brand Photography, Websites &amp; SEO Agency</text>
  <text class="sub" x="50%" y="505" text-anchor="middle">WEBSITES · SEO · BRANDING · PHOTOGRAPHY · SOCIAL · ADS</text>
</svg>`);

const logo = await sharp(join(root, 'src/assets/logo.webp'))
  .resize({ width: 560 })
  .png()
  .toBuffer();
const logoMeta = await sharp(logo).metadata();

await sharp(background)
  .composite([
    { input: logo, left: Math.round((W - logoMeta.width) / 2), top: 150 },
    { input: text, left: 0, top: 0 },
  ])
  .jpeg({ quality: 85 })
  .toFile(out);

console.log('wrote', out);
