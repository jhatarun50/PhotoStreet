// migrate.mjs  -  Google Drive folder -> Cloudinary (as WebP)
//
// Every file goes: download (your machine, in memory) -> convert/compress to WebP -> upload,
// one file at a time per worker, while folder scanning keeps running in parallel.
// Nothing is written to disk except small progress files. Safe to stop (Ctrl+C) and re-run.
//
// Usage:  node migrate.mjs FOLDER_ID [--rescan]

import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import fs from "fs";
import path from "path";
import { Readable } from "stream";

/* ───────────────────────── config ───────────────────────── */
const args = process.argv.slice(2);
const RESCAN = args.includes("--rescan");
const ROOT_ID = args.find((a) => !a.startsWith("--"));

const KEY = process.env.GDRIVE_API_KEY || "";
const STATIC_TOKEN = process.env.GDRIVE_ACCESS_TOKEN || "";
const OAUTH = {
  id: process.env.GOOGLE_CLIENT_ID,
  secret: process.env.GOOGLE_CLIENT_SECRET,
  refresh: process.env.GOOGLE_REFRESH_TOKEN,
};
const USE_OAUTH = Boolean(OAUTH.id && OAUTH.secret && OAUTH.refresh);

const WORKERS = Number(process.env.WORKERS || 6); // parallel download+convert+upload workers
const LIST_WORKERS = 6; // parallel folder scanners
const MAX_DIM = Number(process.env.MAX_DIM || 0); // 0 = keep original dimensions (set e.g. 4000 to save storage)
const PAUSE_BASE = Number(process.env.PAUSE_BASE_SECS || 30); // first pause when Google throttles us
const API = process.env.DRIVE_API_BASE || "https://www.googleapis.com/drive/v3/files";

const IMAGE_LIMIT = 10485760; // Cloudinary free plan: 10 MB per image
const VIDEO_LIMIT = 104857600; // Cloudinary free plan: 100 MB per video
const TARGET = Math.floor(IMAGE_LIMIT * 0.95);
const MAX_INPUT = 300 * 1024 * 1024; // don't load images bigger than this into memory

const FOLDER_MIME = "application/vnd.google-apps.folder";
const LEDGER = "done.tsv";
const MANIFEST = "manifest.json";

const IMG_EXT = new Set(["jpg", "jpeg", "jfif", "png", "gif", "webp", "avif", "tif", "tiff", "bmp", "heic", "heif", "svg", "ico"]);
const VID_EXT = new Set(["mp4", "mov", "m4v", "webm", "mkv", "avi", "wmv", "flv", "mpg", "mpeg", "3gp", "mts", "m2ts", "ogv"]);
const RAW_EXT = new Set(["cr2", "cr3", "crw", "nef", "nrw", "arw", "srf", "sr2", "dng", "raf", "orf", "rw2", "pef", "srw", "x3f", "3fr", "erf", "mef", "mos", "raw"]);

if (!ROOT_ID || !process.env.CLOUDINARY_URL || !(KEY || STATIC_TOKEN || USE_OAUTH)) {
  console.error(
    "Usage: node migrate.mjs FOLDER_ID [--rescan]\n" +
      "Needs env CLOUDINARY_URL and GDRIVE_API_KEY (or GDRIVE_ACCESS_TOKEN, or GOOGLE_CLIENT_ID/SECRET/REFRESH_TOKEN)."
  );
  process.exit(1);
}

sharp.cache(false);

/* ───────────────────────── helpers ───────────────────────── */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const join = (a, b) => (a ? `${a}/${b}` : b);
const mb = (n) => (n / 1048576).toFixed(1);
const gb = (n) => (n / 1073741824).toFixed(2);
const fmtEta = (min) => (min >= 60 ? `${Math.floor(min / 60)}h ${Math.round(min % 60)}m` : `${Math.max(1, Math.round(min))}m`);

class Skip extends Error {
  constructor(msg, status = "unsupported") {
    super(msg);
    this.status = status; // "unsupported" | "toolarge"
  }
}

// Letters/digits (any language) + . _ -  ; everything else (spaces, ? & # % ( ) etc.) becomes "_"
const cleanSeg = (s) =>
  s
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}\p{N}._-]+/gu, "_")
    .replace(/_+/g, "_")
    .replace(/^[._-]+|[._-]+$/g, "")
    .slice(0, 100) || "item";

const usedIds = new Set();
function assignPublicId(folder, name) {
  const base = cleanSeg(path.parse(name).name);
  const ext = path.extname(name).slice(1).toLowerCase() || "file";
  let id = base;
  let n = 1;
  if (usedIds.has(`${folder}/${id}`)) id = `${base}_${ext}`;
  while (usedIds.has(`${folder}/${id}`)) id = `${base}_${ext}_${++n}`;
  usedIds.add(`${folder}/${id}`);
  return id;
}

function kindOf(f) {
  const ext = path.extname(f.name).slice(1).toLowerCase();
  if (RAW_EXT.has(ext)) return "raw";
  if (f.mimeType.startsWith("video/") || VID_EXT.has(ext)) return "video";
  if (f.mimeType.startsWith("image/") || IMG_EXT.has(ext)) return "image";
  return null;
}

/* ───────────────────────── state ───────────────────────── */
const stats = {
  folders: 0, found: 0, srcBytes: 0, ignored: 0, resumed: 0,
  uploaded: 0, webp: 0, existing: 0, unsupported: 0, tooLarge: 0, failed: 0, bytesOut: 0,
};
let active = 0;
let listingDone = false;
let listingActive = 0;

const folderQueue = [{ id: ROOT_ID, path: "", label: "" }];
let fq = 0;
const fileQueue = [];
let qi = 0;

const allFiles = [];
const rawList = [];
const scanErrors = [];
const failed = []; // { file, error }
const skipped = [];

const done = new Set();
if (fs.existsSync(LEDGER)) {
  for (const line of fs.readFileSync(LEDGER, "utf8").split("\n")) if (line) done.add(line.split("\t")[0]);
  if (done.size) console.log(`Resuming: ${done.size} files already finished in earlier runs (${LEDGER}).`);
}
const mark = (f, status) => {
  fs.appendFileSync(LEDGER, `${f.id}\t${status}\t${f.label}\n`);
  done.add(f.id);
};

/* ───────────────────────── Google auth + throttle handling ───────────────────────── */
let token = STATIC_TOKEN;
let tokenExpiry = 0;
let refreshing = null;
async function getToken() {
  if (!USE_OAUTH) return token;
  if (Date.now() < tokenExpiry - 60000) return token;
  refreshing ??= (async () => {
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: OAUTH.id,
        client_secret: OAUTH.secret,
        refresh_token: OAUTH.refresh,
        grant_type: "refresh_token",
      }),
    });
    const j = await res.json();
    if (!res.ok) throw new Error(`OAuth refresh failed: ${JSON.stringify(j)}`);
    token = j.access_token;
    tokenExpiry = Date.now() + j.expires_in * 1000;
  })().finally(() => {
    refreshing = null;
  });
  await refreshing;
  return token;
}

let pausedUntil = 0;
let level = 0;
let okStreak = 0;
function triggerPause(why) {
  okStreak = 0;
  const now = Date.now();
  if (now < pausedUntil) return; // another worker already paused everyone
  level = Math.min(level + 1, 6);
  const secs = Math.min(PAUSE_BASE * 2 ** (level - 1), 600);
  pausedUntil = now + secs * 1000;
  console.log(`\n!!! Google is throttling us (${why}). Pausing ALL downloads for ${secs}s, then retrying...\n`);
}
function noteSuccess() {
  if (++okStreak >= 30 && level > 0) {
    level--;
    okStreak = 0;
  }
}
async function waitIfPaused() {
  while (Date.now() < pausedUntil) await sleep(Math.min(1000, pausedUntil - Date.now()));
}

function classify(status, body) {
  if (status === 401) return "auth";
  if (status === 404) return "permanent";
  if (status === 429) return "throttle";
  if (status >= 500) return "retry";
  if (status === 403) {
    if (/downloadQuotaExceeded/i.test(body)) return "permanent"; // that single file is over its download quota
    if (/^\s*<(!doctype|html)/i.test(body) || /unusual traffic/i.test(body)) return "throttle"; // Google's "Sorry..." block page
    if (/rateLimitExceeded|userRateLimitExceeded|dailyLimitExceeded|quotaExceeded/i.test(body)) return "throttle";
    return "permanent"; // cannotDownloadFile, not shared, etc.
  }
  return "permanent";
}

function httpError(status, body) {
  let msg = body.slice(0, 160).replace(/\s+/g, " ");
  try {
    msg = JSON.parse(body).error?.message || msg;
  } catch {}
  const e = new Error(`Drive HTTP ${status}: ${msg}`);
  e.permanent = true;
  return e;
}

async function driveFetch(url, timeoutMs) {
  const headers = {};
  const t = await getToken();
  let u = url;
  if (t) headers.Authorization = `Bearer ${t}`;
  else u += `${u.includes("?") ? "&" : "?"}key=${KEY}`;
  return fetch(u, { headers, signal: AbortSignal.timeout(timeoutMs) });
}

async function driveRequest(url, { timeoutMs = 30000, tries = 8 } = {}) {
  let last;
  for (let a = 1; a <= tries; a++) {
    try {
      await waitIfPaused();
      const res = await driveFetch(url, timeoutMs);
      if (res.ok) {
        noteSuccess();
        return res;
      }
      const body = await res.text().catch(() => "");
      const kind = classify(res.status, body);
      last = httpError(res.status, body);
      if (kind === "permanent") throw last;
      if (kind === "throttle") triggerPause(`HTTP ${res.status}`);
      else if (kind === "auth") tokenExpiry = 0;
      else await sleep(1000 * a);
    } catch (e) {
      if (e.permanent) throw e;
      last = e;
      await sleep(1000 * a);
    }
  }
  throw last || new Error("Drive request failed");
}

/* ───────────────────────── scanning ───────────────────────── */
async function listFolder(job) {
  let pageToken = "";
  do {
    const q = encodeURIComponent(`'${job.id}' in parents and trashed=false`);
    const fields = encodeURIComponent("nextPageToken,files(id,name,mimeType,size)");
    const url =
      `${API}?q=${q}&fields=${fields}&pageSize=1000&supportsAllDrives=true&includeItemsFromAllDrives=true` +
      (pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : "");
    const data = await (await driveRequest(url)).json();
    for (const f of data.files || []) {
      if (f.mimeType === FOLDER_MIME) {
        folderQueue.push({ id: f.id, path: join(job.path, cleanSeg(f.name)), label: join(job.label, f.name) });
        continue;
      }
      const kind = kindOf(f);
      const label = join(job.label, f.name);
      if (!kind) {
        stats.ignored++;
        continue;
      }
      if (kind === "raw") {
        rawList.push(label);
        continue;
      }
      const entry = {
        id: f.id, name: f.name, kind, size: Number(f.size || 0),
        folder: job.path, label, publicId: assignPublicId(job.path, f.name),
      };
      allFiles.push(entry);
      stats.found++;
      stats.srcBytes += entry.size;
      if (done.has(entry.id)) stats.resumed++;
      else fileQueue.push(entry); // upload workers can start on this immediately
    }
    pageToken = data.nextPageToken || "";
  } while (pageToken);
}

async function listWorker() {
  while (true) {
    const job = fq < folderQueue.length ? folderQueue[fq++] : null;
    if (!job) {
      if (listingActive === 0) return;
      await sleep(100);
      continue;
    }
    listingActive++;
    try {
      await listFolder(job);
    } catch (e) {
      scanErrors.push(`${job.label || "(root)"}\t${e.message}`);
      console.error(`SCAN FAILED for folder "${job.label || "root"}": ${e.message}`);
    } finally {
      stats.folders++;
      listingActive--;
    }
  }
}

/* ───────────────────────── converting + uploading ───────────────────────── */
async function toWebp(input) {
  const meta = await sharp(input, { failOn: "none", limitInputPixels: false }).metadata();
  const animated = (meta.pages || 1) > 1 && ["gif", "webp"].includes(meta.format);
  const cap = MAX_DIM || 16383; // WebP max side is 16383
  const steps = [
    [cap, 82], [cap, 72], [Math.min(cap, 5000), 65], [Math.min(cap, 4000), 58],
    [Math.min(cap, 3000), 50], [2000, 45], [1400, 40],
  ];
  let out;
  for (const [dim, quality] of steps) {
    let p = sharp(input, { animated, failOn: "none", limitInputPixels: false });
    if (!animated) p = p.rotate(); // honour camera orientation
    out = await p
      .resize({ width: dim, height: dim, fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 3 })
      .toBuffer();
    if (out.length <= TARGET) return out;
  }
  if (out.length > IMAGE_LIMIT) throw new Skip(`still ${mb(out.length)} MB after maximum compression`, "toolarge");
  return out;
}

function uploadBuffer(buf, opts) {
  return new Promise((resolve, reject) => {
    const up = cloudinary.uploader.upload_stream(opts, (err, res) => (err ? reject(err) : resolve(res)));
    up.on("error", reject);
    up.end(buf);
  });
}

function uploadFromStream(readable, opts) {
  return new Promise((resolve, reject) => {
    const up = cloudinary.uploader.upload_stream(opts, (err, res) => (err ? reject(err) : resolve(res)));
    up.on("error", reject);
    readable.on("error", reject);
    readable.pipe(up);
  });
}

async function retry(fn, tries = 4) {
  for (let a = 1; ; a++) {
    try {
      return await fn();
    } catch (e) {
      const code = e?.http_code;
      const transient =
        !(e instanceof Skip) && !e?.permanent && (!code || code >= 500 || code === 420 || code === 429 || code === 499);
      if (!transient || a >= tries) throw e;
      await sleep(1500 * a);
    }
  }
}

const fileUrl = (id) => `${API}/${id}?alt=media&supportsAllDrives=true`;

async function processFile(f) {
  const opts = {
    resource_type: f.kind === "video" ? "video" : "image",
    folder: f.folder || undefined,
    public_id: f.publicId,
    unique_filename: false,
    overwrite: false,
    timeout: 180000,
  };
  const ext = path.extname(f.name).slice(1).toLowerCase();

  if (f.kind === "video") {
    if (f.size > VIDEO_LIMIT) throw new Skip(`video is ${mb(f.size)} MB (plan limit ${mb(VIDEO_LIMIT)} MB)`, "toolarge");
    const r = await retry(async () => {
      const res = await driveRequest(fileUrl(f.id), { timeoutMs: 900000 });
      return uploadFromStream(Readable.fromWeb(res.body), { ...opts, timeout: 900000 });
    });
    return { r, inBytes: f.size, outBytes: f.size, mode: "video" };
  }

  if (f.size > MAX_INPUT) throw new Skip(`image is ${mb(f.size)} MB, too big to process`, "toolarge");
  const res = await driveRequest(fileUrl(f.id), { timeoutMs: 180000 });
  const input = Buffer.from(await res.arrayBuffer());

  let out = input;
  let mode = "original";
  const asIs = ext === "svg" || (ext === "webp" && input.length <= IMAGE_LIMIT);
  if (!asIs) {
    try {
      out = await toWebp(input);
      mode = "webp";
    } catch (e) {
      if (e instanceof Skip) throw e;
      if (!/unsupported|input buffer|input file|corrupt|vips|invalid|bad seek|premature/i.test(e.message || "")) throw e;
      // sharp can't read it: try sending the original bytes to Cloudinary, if small enough
      out = input;
      mode = "original";
    }
  }
  if (out.length > IMAGE_LIMIT) throw new Skip(`${mb(out.length)} MB and can't be converted (format not readable)`, "unsupported");

  try {
    const r = await retry(() => uploadBuffer(out, opts));
    return { r, inBytes: input.length, outBytes: out.length, mode };
  } catch (e) {
    if (mode === "original" && e?.http_code === 400) throw new Skip(`Cloudinary rejected this format: ${e.message}`, "unsupported");
    throw e;
  }
}

async function worker() {
  while (true) {
    const f = qi < fileQueue.length ? fileQueue[qi++] : null;
    if (!f) {
      if (listingDone) return;
      await sleep(200);
      continue;
    }
    active++;
    try {
      const { r, inBytes, outBytes, mode } = await processFile(f);
      if (r?.existing) {
        stats.existing++;
        mark(f, "existing");
        console.log(`SKIP ${f.label} (already in Cloudinary)`);
      } else {
        stats.uploaded++;
        stats.bytesOut += outBytes;
        if (mode === "webp") stats.webp++;
        mark(f, "ok");
        const detail = mode === "webp" ? `webp ${mb(inBytes)} -> ${mb(outBytes)} MB` : mode === "video" ? `video ${mb(outBytes)} MB` : `as-is ${mb(outBytes)} MB`;
        console.log(`OK   ${f.label}  (${detail})`);
      }
    } catch (e) {
      if (e instanceof Skip) {
        if (e.status === "toolarge") stats.tooLarge++;
        else stats.unsupported++;
        skipped.push(`${f.label}\t${e.message}`);
        mark(f, e.status);
        console.log(`SKIP ${f.label}: ${e.message}`);
      } else {
        const msg = e?.message || JSON.stringify(e);
        stats.failed++;
        failed.push({ file: f, error: msg });
        console.error(`FAIL ${f.label}: ${msg}`);
      }
    } finally {
      active--;
    }
  }
}

/* ───────────────────────── reports + progress ───────────────────────── */
function writeList(name, lines) {
  if (lines.length) fs.writeFileSync(name, lines.join("\n"));
  else fs.rmSync(name, { force: true });
}
function writeReports() {
  writeList("failed.txt", failed.map((x) => `${x.file.label}\t${x.error}`));
  writeList("skipped.txt", skipped);
  writeList("raw_skipped.txt", rawList);
  writeList("scan_errors.txt", scanErrors);
}

const started = Date.now();
const timer = setInterval(() => {
  const secs = Math.max(1, (Date.now() - started) / 1000);
  const finished = stats.uploaded + stats.existing + stats.unsupported + stats.tooLarge + stats.failed;
  const perMin = (finished / secs) * 60;
  const waiting = fileQueue.length - qi;
  let line =
    `--- ${Math.round(secs)}s | folders scanned ${stats.folders}${listingDone ? "" : " (scanning...)"} | media found ${stats.found}` +
    ` | uploaded ${stats.uploaded} (webp ${stats.webp}, ${gb(stats.bytesOut)} GB) | already there ${stats.existing}` +
    ` | skipped ${stats.unsupported + stats.tooLarge} | failed ${stats.failed} | working ${active} | waiting ${waiting} | ${perMin.toFixed(0)}/min`;
  if (listingDone && perMin > 0) line += ` | ETA ${fmtEta((waiting + active) / perMin)}`;
  if (Date.now() < pausedUntil) line += ` | PAUSED ${Math.ceil((pausedUntil - Date.now()) / 1000)}s (Google throttle)`;
  console.log(line);
}, 5000);

process.on("unhandledRejection", (e) => console.error("Unhandled:", e?.message || e));
process.on("SIGINT", () => {
  writeReports();
  console.log("\nStopped. Progress is saved - run the same command again to resume.");
  process.exit(0);
});

/* ───────────────────────── run ───────────────────────── */
let usedManifest = false;
if (!RESCAN && fs.existsSync(MANIFEST)) {
  try {
    const m = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
    if (m.root === ROOT_ID) {
      for (const e of m.files) {
        allFiles.push(e);
        stats.found++;
        stats.srcBytes += e.size;
        if (done.has(e.id)) stats.resumed++;
        else fileQueue.push(e);
      }
      rawList.push(...m.raw);
      stats.folders = m.folders;
      stats.ignored = m.ignored;
      usedManifest = true;
      console.log(`Loaded saved scan (${stats.found} media files). Use --rescan to scan Drive again.`);
    }
  } catch {}
}

console.log(`Starting with ${WORKERS} workers${usedManifest ? "" : " - scanning and uploading in parallel"}...`);

let listing;
if (usedManifest) {
  listingDone = true;
  listing = Promise.resolve();
} else {
  listing = Promise.all(Array.from({ length: LIST_WORKERS }, listWorker)).then(() => {
    listingDone = true;
    console.log(
      `\nScan complete: ${stats.found} media files (${gb(stats.srcBytes)} GB original size) in ${stats.folders} folders; ` +
        `${rawList.length} RAW files skipped, ${stats.ignored} non-media files ignored.\n` +
        `Check your Cloudinary storage quota against that size.\n`
    );
    if (scanErrors.length) {
      console.log(`WARNING: ${scanErrors.length} folder(s) could not be scanned (see scan_errors.txt). Re-run with --rescan later.`);
    } else {
      fs.writeFileSync(
        MANIFEST,
        JSON.stringify({ root: ROOT_ID, folders: stats.folders, ignored: stats.ignored, raw: rawList, files: allFiles })
      );
    }
  });
}

const uploading = Promise.all(Array.from({ length: WORKERS }, worker));
await Promise.all([listing, uploading]);

if (failed.length) {
  console.log(`\nRetrying ${failed.length} failed file(s) once more...`);
  const again = failed.splice(0);
  stats.failed -= again.length;
  for (const x of again) fileQueue.push(x.file);
  await Promise.all(Array.from({ length: WORKERS }, worker));
}

clearInterval(timer);
writeReports();
console.log(
  `\nDONE. uploaded ${stats.uploaded} (webp ${stats.webp}, ${gb(stats.bytesOut)} GB) | already there ${stats.existing} | ` +
    `skipped ${stats.unsupported + stats.tooLarge} (skipped.txt) | RAW skipped ${rawList.length} (raw_skipped.txt) | failed ${stats.failed}` +
    (stats.failed ? " (failed.txt - run the same command again to retry)" : "")
);