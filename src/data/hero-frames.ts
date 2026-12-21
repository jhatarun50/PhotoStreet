// Hero contact-sheet frames (Part 12; Fix 7 media model). Each frame
// is tied to the sub-service it represents: `service` is a sub id from
// services.ts and the component derives its href from that data.
// Mix: 5 photo placeholders (1/5/7/8/9), 2 reels (2/6, storyboard
// placeholders or real reel-02/reel-06 files), 1 site mock (3, CSS UI),
// 1 chart mock (4, CSS/SVG UI). Real files named hero-0N.* in
// src/assets/real/ swap in automatically via Media.astro.

export type HeroFrameType = 'photo' | 'reel' | 'site' | 'chart';

export interface HeroFrame {
  type: HeroFrameType;
  /** Sub-service id (see SubService.id in services.ts). */
  service: string;
  /** Chip label shown as "{NN} {LABEL}". */
  label: string;
  /** Neutral placeholder title (no client names or claims). */
  title: string;
  /** Reel duration chip text (reel frames only). */
  duration?: string;
}

export const HERO_FRAMES: HeroFrame[] = [
  { type: 'photo', service: 'product-photography', label: 'PRODUCT', title: 'Product photography' },
  { type: 'reel', service: 'product-videography', label: 'REEL', title: 'Product film', duration: '0:12' },
  { type: 'site', service: 'website-development', label: 'SITE', title: 'Website design' },
  { type: 'chart', service: 'seo', label: 'SEO', title: 'Search growth' },
  { type: 'photo', service: 'fashion-photography', label: 'FASHION', title: 'Fashion photography' },
  { type: 'reel', service: 'product-videography', label: 'REEL', title: 'Behind the scenes', duration: '0:08' },
  { type: 'photo', service: 'marketplace-photography', label: 'MARKETPLACE', title: 'Marketplace photography' },
  { type: 'photo', service: 'cosmetic-beauty-photography', label: 'COSMETIC', title: 'Cosmetic photography' },
  { type: 'photo', service: 'lifestyle-photography', label: 'LIFESTYLE', title: 'Lifestyle photography' },
];

/** Per-frame resting rotation/vertical offset (index order 1-9).
 *  Fix 7: clamped to ±1.2deg / ±4px so frames never cover a neighbour. */
export const FRAME_ROTATIONS = [-1.2, 1.2, -1, 1.2, -1.2, 1.2, -1.2, 1, -1.2];
export const FRAME_OFFSETS_Y = [0, 4, -4, 4, -4, 4, -4, 4, 0];
