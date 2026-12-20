// Uploads the site's own photography (currently served from Unsplash
// fallbacks in src/lib/media.js) to Cloudinary under the public_ids the
// frontend expects: photostreets/site/<key>.
//
// Run locally (never in the browser / never committed with secrets):
//   cd "Cloudinary Migration"
//   npm install
//   set CLOUDINARY_URL=cloudinary://<API_KEY>:<API_SECRET>@<CLOUD_NAME>   (Windows PowerShell: $env:CLOUDINARY_URL="...")
//   node upload-site-media.mjs
//
// Requires network access to Unsplash + Cloudinary. Re-running is safe:
// existing assets are skipped (overwrite: false).

import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

if (!process.env.CLOUDINARY_URL) {
  console.error("Missing CLOUDINARY_URL env var (cloudinary://KEY:SECRET@CLOUD_NAME).");
  process.exit(1);
}

const SRC = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fm=webp&fit=crop&w=1600&q=85`;

const ASSETS = [
  { key: "watch", src: SRC("photo-1523275335684-37898b6baf30") },
  { key: "sneaker", src: SRC("photo-1542291026-7eec264c27ff") },
  { key: "lifestyle", src: SRC("photo-1483985988355-763728e1935b") },
  { key: "webDesk", src: SRC("photo-1499951360447-b19be8fe80f5") },
  { key: "seoDash", src: SRC("photo-1460925895917-afdab827c52f") },
  { key: "brandDesk", src: SRC("photo-1561070791-2526d30994b5") },
  { key: "socialPhone", src: SRC("photo-1611926653458-09294b3142bf") },
  { key: "adsDesk", src: SRC("photo-1553877522-43269d4ea984") },
  { key: "checkout", src: SRC("photo-1556742049-0cfed4f6a45d") },
];

const PUBLIC_ID = {
  watch: "photostreets/site/watch",
  sneaker: "photostreets/site/sneaker",
  lifestyle: "photostreets/site/lifestyle",
  webDesk: "photostreets/site/web-desk",
  seoDash: "photostreets/site/seo-dashboard",
  brandDesk: "photostreets/site/brand-desk",
  socialPhone: "photostreets/site/social-phone",
  adsDesk: "photostreets/site/ads-desk",
  checkout: "photostreets/site/checkout",
};

const results = [];

for (const asset of ASSETS) {
  const publicId = PUBLIC_ID[asset.key];
  try {
    const res = await cloudinary.uploader.upload(asset.src, {
      resource_type: "image",
      public_id: publicId,
      unique_filename: false,
      overwrite: false,
      timeout: 120000,
    });
    results.push({ key: asset.key, public_id: res.public_id, secure_url: res.secure_url, existed: Boolean(res.existing) });
    console.log(`${res.existing ? "SKIP (exists)" : "OK  "} ${asset.key} -> ${res.secure_url}`);
  } catch (e) {
    console.error(`FAIL ${asset.key}: ${e.message || JSON.stringify(e)}`);
    results.push({ key: asset.key, public_id: publicId, error: e.message || String(e) });
  }
}

// Local site assets (already optimized WebP files in the repo).
const LOCAL_ASSETS = [
  { key: "logo", file: path.join(ROOT, "public/logo/photostreets.webp"), publicId: "photostreets/site/logo" },
  { key: "favicon", file: path.join(ROOT, "public/favicon.webp"), publicId: "photostreets/site/favicon" },
  { key: "hero-local", file: path.join(ROOT, "src/assets/hero.webp"), publicId: "photostreets/site/hero-local" },
];

for (const asset of LOCAL_ASSETS) {
  if (!fs.existsSync(asset.file)) {
    console.error(`MISSING ${asset.file}`);
    results.push({ key: asset.key, public_id: asset.publicId, error: "local file not found" });
    continue;
  }
  try {
    const res = await cloudinary.uploader.upload(asset.file, {
      resource_type: "image",
      public_id: asset.publicId,
      unique_filename: false,
      overwrite: false,
      timeout: 120000,
    });
    results.push({ key: asset.key, public_id: res.public_id, secure_url: res.secure_url, existed: Boolean(res.existing) });
    console.log(`${res.existing ? "SKIP (exists)" : "OK  "} ${asset.key} -> ${res.secure_url}`);
  } catch (e) {
    console.error(`FAIL ${asset.key}: ${e.message || JSON.stringify(e)}`);
    results.push({ key: asset.key, public_id: asset.publicId, error: e.message || String(e) });
  }
}

fs.writeFileSync("site-media-manifest.json", JSON.stringify(results, null, 2));
const failed = results.filter((r) => r.error);
console.log(`Done. ${results.length - failed.length} ready, ${failed.length} failed. See site-media-manifest.json`);
if (failed.length) process.exit(1);
