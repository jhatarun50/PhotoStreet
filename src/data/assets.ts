// Part 27/Fix7 media model: every media slot is an Asset. Media.astro
// renders a real file from src/assets/real/<id>.<ext> when one exists,
// otherwise a designed PlaceholderCard — swapping in real files needs
// zero code changes (see docs/assets.md for expected filenames).

export type AssetVariant =
  | 'amber'
  | 'coral'
  | 'violet'
  | 'blue'
  | 'mint'
  | 'lime'
  | 'ink'
  | 'paper';

export interface Asset {
  id: string;
  kind: 'photo' | 'video';
  ratio: string;
  alt: string;
  title?: string;
  label: string;
  variant: AssetVariant;
  /** Hero-sheet style "01 / 36" counter text. */
  frameNumber?: string;
  /** Storyboard scene captions for video placeholders. */
  scenes?: string[];
  /** Display duration "0:12" for video placeholders. */
  duration?: string;
  /** Section key for `npm run assets:report`. */
  section: string;
}

/** Palette rotation — neighbours never share a variant. */
export const PALETTE_ORDER: AssetVariant[] = [
  'amber',
  'coral',
  'violet',
  'blue',
  'mint',
  'lime',
  'ink',
  'paper',
];

export const paletteAt = (index: number): AssetVariant =>
  PALETTE_ORDER[Math.abs(index) % PALETTE_ORDER.length];

const pad2 = (n: number) => String(n).padStart(2, '0');

/** Hero contact-sheet frames (hero-01..09, all 4:5). */
export const heroAsset = (index: number, label: string, title: string): Asset => ({
  id: `hero-${pad2(index + 1)}`,
  kind: 'photo',
  ratio: '4/5',
  alt: title,
  title,
  label,
  variant: paletteAt(index),
  frameNumber: `${pad2(index + 1)} / 36`,
  section: 'hero',
});

/** Reel placeholders (reel-01..06, 9:16 storyboard cards). */
export const reelAsset = (index: number, title: string, duration: string): Asset => ({
  id: `reel-${pad2(index + 1)}`,
  kind: 'video',
  ratio: '9/16',
  alt: title,
  title,
  label: 'Reel',
  variant: paletteAt(index + 2),
  scenes: ['Hook', 'Detail', 'Reveal'],
  duration,
  section: 'reels',
});

/** Filmstrip frames (filmstrip-01..12, 4:5). */
export const filmstripAsset = (index: number, label: string, title: string): Asset => ({
  id: `filmstrip-${pad2(index + 1)}`,
  kind: 'photo',
  ratio: '4/5',
  alt: title,
  title,
  label,
  variant: paletteAt(index + 4),
  frameNumber: `${pad2(index + 1)} / 36`,
  section: 'filmstrip',
});

/** Work slots: featured is 21:9, grid cards follow their slot ratio. */
export const workAsset = (slug: string, title: string, label: string, featured = false): Asset => ({
  id: featured ? 'work-featured' : `work-${slug}`,
  kind: 'photo',
  ratio: featured ? '21/9' : '4/5',
  alt: title,
  title,
  label,
  variant: paletteAt(slug.length),
  section: 'work',
});

/** Case-study cover/gallery slots (16:10 covers, 4:3 gallery). */
export const caseAsset = (
  slug: string,
  label: string,
  title: string,
  galleryIndex?: number,
): Asset => ({
  id: galleryIndex == null ? `case-${slug}` : `case-${slug}-g${galleryIndex + 1}`,
  kind: 'photo',
  ratio: galleryIndex == null ? '16/10' : '4/3',
  alt: title,
  title,
  label,
  variant: paletteAt(slug.length + (galleryIndex ?? 0)),
  section: 'cases',
});

/** Industry tiles (industry-01..08, 4:3). */
export const industryAsset = (index: number, title: string): Asset => ({
  id: `industry-${pad2(index + 1)}`,
  kind: 'photo',
  ratio: '4/3',
  alt: title,
  title,
  label: title,
  variant: paletteAt(index + 1),
  section: 'industries',
});

/** Service category/sub hero slots. */
export const serviceAsset = (categorySlug: string, title: string, label: string): Asset => ({
  id: `service-${categorySlug}-hero`,
  kind: 'photo',
  ratio: '16/10',
  alt: title,
  title,
  label,
  variant: paletteAt(categorySlug.length),
  section: 'services',
});

/** Landing-page hero slots. */
export const landingAsset = (slug: string, title: string, label: string, variant: AssetVariant): Asset => ({
  id: `landing-${slug}-hero`,
  kind: 'photo',
  ratio: '16/10',
  alt: title,
  title,
  label,
  variant,
  section: 'landings',
});

// --- Real-file detection (basenames in src/assets/real/) ---
const realImageKeys = Object.keys(
  import.meta.glob('/src/assets/real/**/*.{jpg,jpeg,png,webp,avif}'),
);
const realVideoKeys = Object.keys(import.meta.glob('/src/assets/real/**/*.{mp4,webm}'));

const basename = (path: string) =>
  (path.split('/').pop() || '').replace(/\.[a-z0-9]+$/i, '');

export const realImageBasenames = new Set(realImageKeys.map(basename));
export const realVideoBasenames = new Set(realVideoKeys.map(basename));

export const hasRealImage = (id: string) => realImageBasenames.has(id);
export const hasRealVideo = (id: string) => realVideoBasenames.has(id);

const realImageUrls = import.meta.glob('/src/assets/real/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

/** URL of a real image file for an asset id, or undefined. */
export function realImageUrl(id: string): string | undefined {
  const key = Object.keys(realImageUrls).find((k) => basename(k) === id);
  return key ? realImageUrls[key] : undefined;
}

/** URL of a real video file for an asset id (mp4 preferred), or undefined. */
export function realVideoUrl(id: string): string | undefined {
  const byBasename = (keys: string[]) => keys.find((k) => basename(k) === id);
  const key = byBasename(realVideoKeys.filter((k) => k.endsWith('.mp4'))) ?? byBasename(realVideoKeys);
  if (!key) return undefined;
  const mod = (import.meta.glob('/src/assets/real/**/*.{mp4,webm}', {
    eager: true,
    query: '?url',
    import: 'default',
  }) as Record<string, string>)[key];
  return mod;
}
