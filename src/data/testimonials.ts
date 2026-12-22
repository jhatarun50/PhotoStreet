// Testimonials (Part 11B). Real content only: empty in production
// until the owner adds real, permissioned quotes. Dev-only layout
// samples live in testimonials.sample.ts and are imported ONLY when
// import.meta.env.DEV (marked `sample: true`, SAMPLE badge rendered).

import { SAMPLE_TESTIMONIALS } from './testimonials.sample';

export type TestimonialSource = 'google' | 'clutch' | 'linkedin' | 'email' | 'whatsapp';

export interface Testimonial {
  id: string;
  /** ≤40 words. */
  quote: string;
  name: string;
  role: string;
  /** Brand id from brands.ts. */
  brandId: string;
  avatar?: string;
  source: TestimonialSource;
  sourceUrl?: string;
  date: string;
  verified: boolean;
  /** Render only when true. */
  permission: boolean;
  /** Dev samples only (see testimonials.sample.ts). */
  sample?: boolean;
}

// In production builds import.meta.env.DEV is statically false and the
// sample import is tree-shaken away (verified: no SAMPLE text in dist).
const DEV_SAMPLES = import.meta.env.DEV ? SAMPLE_TESTIMONIALS : [];

/** Permissioned testimonials only, in list order. */
export const TESTIMONIALS: Testimonial[] = DEV_SAMPLES.filter((entry) => entry.permission);

export const SOURCE_LABELS: Record<TestimonialSource, string> = {
  google: 'Google',
  clutch: 'Clutch',
  linkedin: 'LinkedIn',
  email: 'Email',
  whatsapp: 'WhatsApp',
};
