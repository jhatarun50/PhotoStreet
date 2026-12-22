// Reels rail (Part 13, Fix 3; Fix 7 media model). Each reel is a
// designed storyboard placeholder until a real file exists at
// src/assets/real/reel-0N.mp4 (+ reel-0N.jpg poster), which swaps in
// automatically with no code change. `tag` is a sub-service id;
// `tagShort` is the short chip label; `description` is the one line
// shown under the reel title (and used in VideoObject JSON-LD for
// real files only).

export interface Reel {
  /** ≤4 words. */
  title: string;
  /** Sub-service id (see SubService.id). */
  tag: string;
  /** Short chip label, e.g. "Product film". */
  tagShort: string;
  /** Hex tint for the tag dot (category tint). */
  tint: string;
  /** Display duration, e.g. "0:12". */
  duration: string;
  /** One-line description shown under the title (video SEO). */
  description: string;
  /** ISO publish date for VideoObject (placeholder until real files land). */
  uploadDate: string;
}

/** Placeholder date until real reel files/dates are supplied by the owner. */
const UPLOAD_DATE_PLACEHOLDER = '2025-01-01';

const reel = (
  title: string,
  tag: string,
  tagShort: string,
  tint: string,
  duration: string,
  description: string,
): Reel => ({
  title,
  tag,
  tagShort,
  tint,
  duration,
  description,
  uploadDate: UPLOAD_DATE_PLACEHOLDER,
});

export const REELS: Reel[] = [
  reel('Sneaker drop film', 'product-videography', 'Product film', '#FFB347', '0:12', 'A short product film showing the shoe in motion, texture and colour in close-up.'),
  reel('Watch detail reel', 'product-photography', 'Product', '#FFB347', '0:14', 'A close-up watch reel showing the dial, strap texture and finish.'),
  reel('Studio day diary', 'lifestyle-photography', 'Lifestyle', '#FFB347', '0:15', 'A studio day diary showing products being styled and photographed.'),
  reel('Checkout in motion', 'ecommerce-website-development', 'E-com site', '#5B8CFF', '0:13', 'A short film of the checkout journey from product page to payment.'),
  reel('Phone in hand', 'social-media-management', 'Social', '#5B8CFF', '0:12', 'A phone-in-hand social clip showing a product post being created.'),
  reel('Campaign behind scenes', 'brand-identity', 'Brand film', '#A78BFA', '0:15', 'Behind the scenes of a brand campaign shoot, from setup to final frames.'),
];
