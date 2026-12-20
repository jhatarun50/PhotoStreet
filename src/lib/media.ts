// Cloudinary media layer (TypeScript port of the former src/lib/media.js).
//
// Site photography is served from the Cloudinary CDN with on-the-fly
// transforms (f_auto/q_auto/widths) — no backend involved. Set
// PUBLIC_CLOUDINARY_CLOUD_NAME in .env.local (or your host's env vars) to
// point elsewhere; the cloud name is a public identifier. NEVER put
// CLOUDINARY_URL / the API secret in a PUBLIC_ variable.

const DEFAULT_CLOUD_NAME = 'ggxrmtqr';
const CLOUD_NAME =
  (import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME as string | undefined)?.trim() ||
  DEFAULT_CLOUD_NAME;
export const cloudinaryConfigured = Boolean(CLOUD_NAME);
const CDN = cloudinaryConfigured ? `https://res.cloudinary.com/${CLOUD_NAME}` : null;

/** Logical asset key -> Cloudinary public_id. */
export const CLOUD_ASSETS = {
  watch: 'photostreets/site/watch',
  sneaker: 'photostreets/site/sneaker',
  lifestyle: 'photostreets/site/lifestyle',
  webDesk: 'photostreets/site/web-desk',
  seoDash: 'photostreets/site/seo-dashboard',
  brandDesk: 'photostreets/site/brand-desk',
  socialPhone: 'photostreets/site/social-phone',
  adsDesk: 'photostreets/site/ads-desk',
  checkout: 'photostreets/site/checkout',
} as const;

export type CloudAssetKey = keyof typeof CLOUD_ASSETS;

// Fallback URLs used if Cloudinary is not configured, so the site never
// renders broken images.
const FALLBACKS: Record<CloudAssetKey, string> = {
  watch: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fm=webp&fit=crop&w=1200&q=82',
  sneaker: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fm=webp&fit=crop&w=1200&q=82',
  lifestyle: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fm=webp&fit=crop&w=1200&q=82',
  webDesk: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fm=webp&fit=crop&w=1200&q=82',
  seoDash: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fm=webp&fit=crop&w=1200&q=82',
  brandDesk: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fm=webp&fit=crop&w=1200&q=82',
  socialPhone: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fm=webp&fit=crop&w=1200&q=82',
  adsDesk: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fm=webp&fit=crop&w=1200&q=82',
  checkout: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fm=webp&fit=crop&w=1200&q=82',
};

function encodePublicId(publicId: string): string {
  return publicId.split('/').map(encodeURIComponent).join('/');
}

export interface CldOptions {
  type?: string;
  width?: number;
  quality?: string | number;
  format?: string;
  extra?: string;
}

/** Build a Cloudinary delivery URL for an arbitrary public_id. */
export function cldAssetUrl(
  publicId: string,
  { type = 'image', width, quality = 'auto', format = 'webp', extra = '' }: CldOptions = {},
): string | null {
  if (!CDN || !publicId) return null;
  const transforms = ['f_auto', `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (extra) transforms.push(extra);
  return `${CDN}/${type}/upload/${transforms.join(',')}/${encodePublicId(publicId)}.${format}`;
}

/** Site image by logical key, with width transform on Cloudinary. */
export function cldImg(key: CloudAssetKey, { width = 900 }: { width?: number } = {}): string {
  const publicId = CLOUD_ASSETS[key];
  const url = publicId ? cldAssetUrl(publicId, { width }) : null;
  return url || FALLBACKS[key];
}

/** Responsive srcset for a site image key (undefined in fallback mode). */
export function cldSrcSet(
  key: CloudAssetKey,
  widths: number[] = [480, 800, 1200],
): string | undefined {
  if (!cloudinaryConfigured || !CLOUD_ASSETS[key]) return undefined;
  return widths.map((w) => `${cldImg(key, { width: w })} ${w}w`).join(', ');
}
