import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import fs from "fs";

const KEY = process.env.GDRIVE_API_KEY;
const ROOT_ID = process.argv[2];
if (!KEY || !ROOT_ID || !process.env.CLOUDINARY_URL) {
  console.error("Missing GDRIVE_API_KEY, CLOUDINARY_URL, or folder ID argument.");
  process.exit(1);
}

const API = "https://www.googleapis.com/drive/v3/files";
const LIST_WORKERS = 5;
const UPLOAD_WORKERS = 4;                 // lower than before: conversions use RAM/CPU
const IMAGE_LIMIT = 10485760;             // Cloudinary free plan: 10 MB
const VIDEO_LIMIT = 104857600;            // Cloudinary free plan: 100 MB
const TARGET = 9.5 * 1024 * 1024;         // aim a bit under the limit
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const stats = { foldersScanned: 0, found: 0, uploaded: 0, converted: 0, skipped: 0, tooLarge: 0, failed: 0 };
const inFlight = new Set();
const failed = [];
const tooLarge = [];
const manifest = []; // {source, public_id, secure_url, format} for frontend wiring
const folderQueue = [{ id: ROOT_ID, path: "" }];
const fileQueue = [];
let listingActive = 0;
let listingDone = false;

// remembers converted files so re-runs don't redo the (slow) conversion
const DONE_FILE = "converted.txt";
const doneSet = new Set(fs.existsSync(DONE_FILE) ? fs.readFileSync(DONE_FILE, "utf8").split("\n").filter(Boolean) : []);

async function gfetch(url, tries = 3, timeoutMs = 30000) {
  for (let a = 1; a <= tries; a++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (res.ok) return res;
      const body = await res.text();
      if (res.status !== 429 && res.status < 500) {
        const err = new Error(`HTTP ${res.status}: ${body.slice(0, 200)}`);
        err.fatal = true;
        throw err;
      }
      await sleep(1000 * a);
    } catch (e) {
      if (e.fatal || a === tries) throw e;
      await sleep(1000 * a);
    }
  }
}

async function listWorker() {
  while (true) {
    const job = folderQueue.shift();
    if (!job) {
      if (listingActive === 0) return;
      await sleep(200);
      continue;
    }
    listingActive++;
    try {
      let pageToken = "";
      do {
        const q = encodeURIComponent(`'${job.id}' in parents and trashed=false`);
        const url = `${API}?q=${q}&fields=nextPageToken,files(id,name,mimeType,size)&pageSize=1000&key=${KEY}&pageToken=${pageToken}`;
        const data = await (await gfetch(url)).json();
        for (const f of data.files) {
          if (f.mimeType === "application/vnd.google-apps.folder") {
            folderQueue.push({ id: f.id, path: job.path ? `${job.path}/${f.name}` : f.name });
          } else if (/^(image|video)\//.test(f.mimeType)) {
            fileQueue.push({ ...f, folder: job.path });
            stats.found++;
          }
        }
        pageToken = data.nextPageToken || "";
      } while (pageToken);
    } catch (e) {
      console.error(`\nSCAN FAILED for folder "${job.path || "root"}": ${e.message}`);
    } finally {
      stats.foldersScanned++;
      listingActive--;
    }
  }
}

function uploadBuffer(buf, opts) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(opts, (err, res) => (err ? reject(err) : resolve(res))).end(buf);
  });
}

async function toWebpUnderLimit(input) {
  const attempts = [[6000, 85], [6000, 75], [5000, 65], [4000, 60], [3000, 50], [2000, 45]];
  let out;
  for (const [dim, quality] of attempts) {
    out = await sharp(input, { animated: true, failOn: "none" })
      .rotate() // respect camera orientation
      .resize({ width: dim, height: dim, fit: "inside", withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();
    if (out.length <= TARGET) return out;
  }
  if (out.length > IMAGE_LIMIT) throw new Error(`Still ${(out.length / 1048576).toFixed(1)} MB after max compression`);
  return out;
}

async function convertAndUpload(f, baseOpts, label) {
  const res = await gfetch(`${API}/${f.id}?alt=media&key=${KEY}`, 3, 180000);
  const input = Buffer.from(await res.arrayBuffer());
  const out = await toWebpUnderLimit(input);
  const upRes = await uploadBuffer(out, baseOpts);
  manifest.push({ source: label, public_id: upRes.public_id, secure_url: upRes.secure_url, format: upRes.format });
  fs.appendFileSync(DONE_FILE, label + "\n");
  doneSet.add(label);
  stats.converted++;
  console.log(`WEBP ${label} (${(input.length / 1048576).toFixed(1)} MB -> ${(out.length / 1048576).toFixed(1)} MB)`);
}

async function processFile(f) {
  const label = f.folder ? `${f.folder}/${f.name}` : f.name;
  const isImage = f.mimeType.startsWith("image/");
  const size = Number(f.size || 0);

  if (!isImage && size > VIDEO_LIMIT) {
    tooLarge.push(label);
    stats.tooLarge++;
    console.log(`BIG  ${label} (video ${(size / 1048576).toFixed(0)} MB > limit, listed in too_large.txt)`);
    return;
  }
  if (doneSet.has(label)) {
    stats.skipped++;
    console.log(`SKIP ${label}`);
    return;
  }

  const baseOpts = {
    resource_type: "auto",
    folder: f.folder || undefined,
    public_id: f.name.replace(/\.[^.]+$/, "").replace(/[?&#%<>\\]/g, "_"),
    unique_filename: false,
    overwrite: false,
  };

  // known oversized image -> convert straight away
  if (isImage && size > IMAGE_LIMIT) return convertAndUpload(f, baseOpts, label);

  try {
    const res = await cloudinary.uploader.upload(`${API}/${f.id}?alt=media&key=${KEY}`, { ...baseOpts, timeout: 180000 });
    manifest.push({ source: label, public_id: res.public_id, secure_url: res.secure_url, format: res.format });
    if (res.existing) stats.skipped++;
    else stats.uploaded++;
    console.log(`${res.existing ? "SKIP" : "OK  "} ${label}`);
  } catch (e) {
    // safety net: size unknown or Cloudinary still says too large
    if (isImage && /too large/i.test(e.message || "")) return convertAndUpload(f, baseOpts, label);
    throw e;
  }
}

async function uploadWorker() {
  while (true) {
    const f = fileQueue.shift();
    if (!f) {
      if (listingDone) return;
      await sleep(200);
      continue;
    }
    const label = f.folder ? `${f.folder}/${f.name}` : f.name;
    inFlight.add(label);
    try {
      await processFile(f);
    } catch (e) {
      stats.failed++;
      failed.push(label);
      console.error(`FAIL ${label}: ${e.message || JSON.stringify(e)}`);
    } finally {
      inFlight.delete(label);
    }
  }
}

const started = Date.now();
const timer = setInterval(() => {
  const s = Math.round((Date.now() - started) / 1000);
  console.log(
    `--- ${s}s | folders: ${stats.foldersScanned} (queued ${folderQueue.length}) | found: ${stats.found} | uploaded: ${stats.uploaded} | webp-converted: ${stats.converted} | skipped: ${stats.skipped} | too big: ${stats.tooLarge} | failed: ${stats.failed} | working now: ${inFlight.size}`
  );
}, 5000);

console.log("Starting... scanning and uploading in parallel");

const listing = Promise.all(Array.from({ length: LIST_WORKERS }, listWorker)).then(() => {
  listingDone = true;
  console.log(`Scan complete: ${stats.found} files in ${stats.foldersScanned} folders`);
});
const uploading = Promise.all(Array.from({ length: UPLOAD_WORKERS }, uploadWorker));

await Promise.all([listing, uploading]);
clearInterval(timer);

manifest.sort((a, b) => a.source.localeCompare(b.source));
fs.writeFileSync("migration-manifest.json", JSON.stringify(manifest, null, 2));
if (failed.length) fs.writeFileSync("failed.txt", failed.join("\n"));
if (tooLarge.length) fs.writeFileSync("too_large.txt", tooLarge.join("\n"));
console.log(
  `Done. uploaded: ${stats.uploaded}, webp-converted: ${stats.converted}, skipped: ${stats.skipped}, too big: ${stats.tooLarge}, failed: ${stats.failed}`
);