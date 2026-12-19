// Frontend-only Cloudinary media layer.
//
// All site photography is served from the Cloudinary CDN
// (https://res.cloudinary.com/<cloud>/...) with on-the-fly transforms
// (f_auto/q_auto/widths) — no backend involved. Set
// VITE_CLOUDINARY_CLOUD_NAME in .env.local (or your host's env vars) to
// switch serving from the built-in fallback URLs to Cloudinary.
// The cloud name is a public identifier and safe to expose; NEVER put
// CLOUDINARY_URL / the API secret in any VITE_ variable.
//
// Uploads happen outside the frontend:
//  - bulk/signed: "Cloudinary Migration/upload-site-media.mjs" and
//    "Cloudinary Migration/migrate.mjs" (run locally with CLOUDINARY_URL)
//  - from the browser: unsigned upload preset via cloudinaryUpload.js
// See docs/cloudinary.md for the full setup.

// Cloud name is a public identifier (it appears in every delivery URL).
// Env var overrides the default so other environments can point elsewhere.
const DEFAULT_CLOUD_NAME = "ggxrmtqr";
const CLOUD_NAME = (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "").trim() || DEFAULT_CLOUD_NAME;
export const cloudinaryConfigured = Boolean(CLOUD_NAME);
const CDN = cloudinaryConfigured ? `https://res.cloudinary.com/${CLOUD_NAME}` : null;

// Logical asset key -> Cloudinary public_id (uploaded by the seed script).
export const CLOUD_ASSETS = {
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

// Fallback URLs used until Cloudinary is configured (and if a public_id
// is missing), so the site never renders broken images.
const FALLBACKS = {
  watch: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fm=webp&fit=crop&w=1200&q=82",
  sneaker: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fm=webp&fit=crop&w=1200&q=82",
  lifestyle: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fm=webp&fit=crop&w=1200&q=82",
  webDesk: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fm=webp&fit=crop&w=1200&q=82",
  seoDash: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fm=webp&fit=crop&w=1200&q=82",
  brandDesk: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fm=webp&fit=crop&w=1200&q=82",
  socialPhone: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fm=webp&fit=crop&w=1200&q=82",
  adsDesk: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fm=webp&fit=crop&w=1200&q=82",
  checkout: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fm=webp&fit=crop&w=1200&q=82",
};

function encodePublicId(publicId) {
  return publicId.split("/").map(encodeURIComponent).join("/");
}

/**
 * Build a Cloudinary delivery URL for an arbitrary public_id
 * (e.g. a Drive-migrated shoot photo "leather jacket/176A9900").
 */
export function cldAssetUrl(publicId, { type = "image", width, quality = "auto", format = "webp", extra = "" } = {}) {
  if (!CDN || !publicId) return null;
  const transforms = ["f_auto", `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (extra) transforms.push(extra);
  return `${CDN}/${type}/upload/${transforms.join(",")}/${encodePublicId(publicId)}.${format}`;
}

/** Header/footer/auth logo, served from Cloudinary (same-origin file as fallback). */
export const LOGO_URL =
  cldAssetUrl("photostreets/site/logo", { width: 600 }) || "/logo/photostreets.webp";

/**
 * Site image by logical key, with width transform on Cloudinary and a
 * guaranteed fallback URL when Cloudinary is not configured.
 */
export function cldImg(key, { width = 900 } = {}) {
  const publicId = CLOUD_ASSETS[key];
  const url = publicId ? cldAssetUrl(publicId, { width }) : null;
  return url || FALLBACKS[key];
}

/** Responsive srcset for a site image key (undefined in fallback mode). */
export function cldSrcSet(key, widths = [480, 800, 1200]) {
  if (!cloudinaryConfigured || !CLOUD_ASSETS[key]) return undefined;
  return widths.map((w) => `${cldImg(key, { width: w })} ${w}w`).join(", ");
}

/**
 * Video delivery (mp4 with format negotiation) + poster image generated
 * from the video by Cloudinary. Returns nulls when unconfigured so
 * callers can fall back to their own <video> sources.
 *
 * Usage:
 *   const v = cldVideo("photostreets/site/hero-reel");
 *   <video src={v.src} poster={v.poster} preload="none" loading="lazy" />
 */
export function cldVideo(publicId, { width = 1280, posterWidth = 900 } = {}) {
  if (!CDN || !publicId) return { src: null, poster: null };
  return {
    src: `${CDN}/video/upload/f_auto,q_auto,w_${width}/${encodePublicId(publicId)}.mp4`,
    poster: `${CDN}/image/upload/f_auto,q_auto,w_${posterWidth}/${encodePublicId(publicId)}.jpg`,
  };
}
