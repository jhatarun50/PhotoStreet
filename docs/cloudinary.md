# Cloudinary setup (frontend-only, no backend)

All site photos and videos are served from the Cloudinary CDN
(`https://res.cloudinary.com/<cloud>/...`) with on-the-fly transforms
(`f_auto`, `q_auto`, width/srcset, video poster frames). There is **no
server component**: uploads happen either from a local machine with the
signed API credentials, or directly from the browser with an *unsigned*
preset. The API secret never enters frontend code.

## 1. Configure the cloud name (required)

Your cloud name is in the Cloudinary Dashboard (top-left, "Cloud name")
and in every delivery URL. Set it as a build-time env var:

```
VITE_CLOUDINARY_CLOUD_NAME=<your cloud name>
```

- Local: copy `.env.example` to `.env.local` and fill it in.
- Host (e.g. Cloudflare Pages): Project → Settings → Environment
  variables → add `VITE_CLOUDINARY_CLOUD_NAME`, then redeploy.

The cloud name is a public identifier — it appears in every image URL,
so exposing it via `VITE_` is safe. The production cloud (`ggxrmtqr`)
is also the built-in default in `src/lib/media.js` and `index.html`,
so the site serves from Cloudinary even without the env var (the env
var overrides it for other environments). If the cloud name were
removed entirely, the site would fall back to the previous Unsplash
URLs (`src/lib/media.js`), so nothing breaks.

## 2. Put the site's own photos on Cloudinary (one-time)

`src/lib/media.js` maps logical keys (`watch`, `sneaker`, `webDesk`, …)
to public IDs `photostreets/site/<key>`. Upload those 9 images once:

```bash
cd "Cloudinary Migration"
npm install
# PowerShell:  $env:CLOUDINARY_URL="cloudinary://KEY:SECRET@CLOUD_NAME"
#              node upload-site-media.mjs
# macOS/Linux: CLOUDINARY_URL=cloudinary://KEY:SECRET@CLOUD_NAME node upload-site-media.mjs
```

`CLOUDINARY_URL` (with the API secret) stays in your shell only — never
commit it and never prefix it with `VITE_`. The script is idempotent
(`overwrite: false`) and writes `site-media-manifest.json` with the
resulting `secure_url`s.

## 3. Bulk uploads from Google Drive (already scripted)

`Cloudinary Migration/migrate.mjs` walks a Drive folder tree, uploads
images/videos to Cloudinary preserving folder structure
(`<drive folder>/<file name without extension>` as the public ID),
converts oversized images to WebP under the free-plan 10MB limit with
`sharp`, skips already-converted files via `converted.txt`, and now
also writes `migration-manifest.json` (`source → public_id/secure_url`)
mapping every Drive file to its Cloudinary asset.

Run it with `GDRIVE_API_KEY` + `CLOUDINARY_URL` in the environment and
the Drive folder ID as the first argument. See the script header.

## 4. Frontend usage

```js
import { cldImg, cldSrcSet, cldAssetUrl, cldVideo } from "../lib/media";

// Site photography by logical key (with fallback until cloud is set)
<img src={cldImg("watch", { width: 1000 })}
     srcSet={cldSrcSet("watch")} sizes="(max-width: 760px) 86vw, 510px"
     fetchPriority="high" alt="…" />

// Any uploaded asset by public_id (e.g. a migrated shoot photo)
const url = cldAssetUrl("leather jacket/176A9900", { width: 900 });

// Videos (poster auto-generated from the video)
const v = cldVideo("photostreets/site/hero-reel");
<video src={v.src} poster={v.poster} preload="none" loading="lazy" muted playsInline />
```

Transforms to know: `f_auto` (WebP/AVIF negotiation), `q_auto`,
`w_<px>`, plus any raw Cloudinary transformation via
`cldAssetUrl(id, { extra: "c_fill,ar_16:9" })`.

## 5. Uploading from the browser (optional, no backend)

1. Cloudinary Dashboard → Settings → Upload → **Upload presets** →
   Add preset, set **Signing mode: Unsigned**.
2. Optionally restrict it: folder, allowed formats, max file size.
3. Set `VITE_CLOUDINARY_UPLOAD_PRESET=<preset name>` and redeploy.
4. Use the helper:

```js
import { uploadToCloudinary } from "../lib/cloudinaryUpload";
const res = await uploadToCloudinary(file, { folder: "photostreets/uploads" });
// res.secure_url / res.public_id
```

Unsigned uploads are unauthenticated by design — keep the preset scoped
(folder + format/size limits) and rotate it if abused. For anything
sensitive, prefer the signed local scripts above.

## 6. Adding a new asset

1. Upload it (dashboard drag-and-drop, `upload-site-media.mjs` pattern,
   or the Drive migration).
2. Add an entry to `CLOUD_ASSETS` (+ fallback) in `src/lib/media.js`,
   or reference its public_id directly with `cldAssetUrl` /
   `cldVideo`.
3. Set descriptive `alt` text at the usage site. Done — no deploy of
   any backend required, only a normal frontend redeploy for env/code
   changes.

## Notes

- The header/footer logo is served from Cloudinary
  (`photostreets/site/logo`, via `LOGO_URL` in `src/lib/media.js`) with
  the same-origin `/logo/photostreets.webp` as a fallback if the cloud
  name is ever removed.
- `public/photo.png` (5.5MB) was removed: the favicon now uses the
  optimized Cloudinary square-mark asset instead.
