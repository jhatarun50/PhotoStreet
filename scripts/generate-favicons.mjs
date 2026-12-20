// Generate PNG favicons from src/assets/favicon-source.webp (the 256px
// PhotoStreets "P" aperture mark, recovered from the original
// public/favicon.webp). Outputs are stable public/ URLs referenced by
// the web manifest and <link> tags. Re-run: node scripts/generate-favicons.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'src/assets/favicon-source.webp');
const outDir = join(root, 'public');

const targets = [
  ['favicon-32x32.png', 32],
  ['apple-touch-icon.png', 180],
  ['android-chrome-192x192.png', 192],
  ['android-chrome-512x512.png', 512],
];

for (const [name, size] of targets) {
  await sharp(source).resize(size, size).png({ compressionLevel: 9, palette: true }).toFile(join(outDir, name));
  console.log(name, size + 'px');
}
