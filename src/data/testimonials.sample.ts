// DEV-ONLY layout samples for testimonials (Part 11B). Imported only
// when import.meta.env.DEV (see testimonials.ts) — never in production.
// Every entry is fake placeholder content marked `sample: true` and
// rendered with a SAMPLE badge. Delete once real, permissioned
// testimonials replace the empty production list.

import type { Testimonial } from './testimonials';

export type SampleTestimonial = Testimonial & { sample: true };

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    quote: 'Sample quote — placeholder text showing the quote layout only, replaced by a real client quote later.',
    name: 'Sample Person',
    role: 'Sample Role',
    brandId: 'gesto',
    source: 'google',
    date: 'Sample date',
    verified: true,
    permission: true,
    sample: true,
  },
  {
    id: 'sample-2',
    quote: 'Sample quote — placeholder text showing the quote layout only, replaced by a real client quote later.',
    name: 'Sample Person',
    role: 'Sample Role',
    brandId: 'nibora',
    source: 'email',
    date: 'Sample date',
    verified: false,
    permission: true,
    sample: true,
  },
  {
    id: 'sample-3',
    quote: 'Sample quote — placeholder text showing the quote layout only, replaced by a real client quote later.',
    name: 'Sample Person',
    role: 'Sample Role',
    brandId: 'froza',
    source: 'whatsapp',
    date: 'Sample date',
    verified: true,
    permission: true,
    sample: true,
  },
];
