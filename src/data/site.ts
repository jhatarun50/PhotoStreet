// Site-wide constants — the single place to change them (see AGENTS.md).

export const SITE_URL = 'https://photostreets.com';

/** Brand facts (Part 22) — the single source schema/legal/footer read.
 *  `displayName` is the on-site casing; `gbpName` matches the Google
 *  Business Profile and is used as the schema Organization `name`. */
export const brand = {
  displayName: 'PhotoStreets',
  gbpName: 'Photostreets',
} as const;
export const SITE_NAME = brand.displayName;

export const ADDRESS = {
  street: 'Infocity 1, Block B, Sector 34',
  locality: 'Gurugram',
  region: 'Haryana',
  postalCode: '122004',
  country: 'IN',
  countryName: 'India',
} as const;
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`;
export const ADDRESS_LINE_LONG = `${ADDRESS_LINE}, ${ADDRESS.countryName}`;

export const PHONE_DISPLAY = '+91 98715 42800';
export const PHONE_E164 = '+919871542800';
export const PHONE_TEL = `tel:${PHONE_E164}`;

export const EMAIL = 'hello@photostreets.com';
export const INSTAGRAM = '@photostreets_photography';
export const INSTAGRAM_URL = 'https://www.instagram.com/photostreets_photography/';

/** Years of experience, shown in the hero proof line. */
export const YEARS_EXPERIENCE = '10+';

/** Areas served (schema `areaServed` + footer/service copy). */
export const SERVICE_AREA: string[] = [
  'Gurugram',
  'Delhi NCR',
  'United States', 'United Kingdom', 'Germany', 'India',
  'International (remote services: web, SEO, content)',
];

/** Opening hours as listed on the Google Business Profile ("Open 24h").
 *  TODO(owner): confirm the 24h listing is correct before relying on it. */
export const OPENING_HOURS_SPECIFICATION = [
  {
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
];

/** Geo coordinates for LocalBusiness schema. TODO(owner): supply the
 *  exact lat/lng from the Google Business Profile; geo is emitted in
 *  JSON-LD only when set (never invented). */
export const geo: { lat: number; lng: number } | undefined = undefined;

/** Google Business Profile URL for schema sameAs. TODO(owner): paste
 *  the GBP profile URL here; included in sameAs only when set. */
export const gbpUrl: string | undefined = undefined;

/** "Open in Google Maps" link (footer, contact, schema hasMap),
 *  derived from the address above — no embed loads until clicked. */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE_LONG)}`;

/** Typical turnaround wording for the homepage "At a glance" block.
 *  TODO(owner): supply the real turnaround text; the row renders
 *  only when set (never invented). */
export const turnaround: string | undefined = undefined;

/** IndexNow key (public/<key>.txt must contain exactly this). */
export const INDEXNOW_KEY = '643914e90274e3f73268aaad837fa845';

/** Client portal links (footer + enquiry contact row) - flip to true when live. */
export const showClientPortal = false;

/** Availability pill/badge text. Unset by default: the pill and badge
 *  render only when a string is set here. */
export const availability: string | undefined = undefined;

/** Note shown in the founders strip below the founder cards. */
export const overlapNote = 'Two leads, one studio in Gurugram — say hello on a call.';

/** Hero copy (Part 12, Part 22 location facts). `altH1` keeps an earlier headline for reference. */
export const hero = {
  locationChip: 'GURUGRAM STUDIO · DELHI NCR · SHIP-IN PAN INDIA',
  h1Lead: 'Product photography in Gurugram that',
  h1Accent: 'sells.',
  sub: 'E-commerce product photography, fashion shoots, videography, marketplace listings and websites from one studio.',
  primaryCta: 'Book a 15-min call',
  secondaryCta: 'See the work',
  secondaryHref: '/work/',
  proofLine: `${YEARS_EXPERIENCE} YEARS · SHOT IN-HOUSE · SHIP YOUR PRODUCTS`,
  servingNote: 'Serving Delhi NCR, India & worldwide',
  benefits: [`${YEARS_EXPERIENCE} years`, 'Shot in-house', 'Ship-in Pan-India'],
  altH1: 'We build brands, websites & ads that sell more.',
};

/**
 * Booking link for the hero/nav call CTAs. Defaults to the enquiry
 * section until the owner sets a real booking URL here.
 */
export const bookingUrl = '/#contact';

export const WHATSAPP_NUMBER = '917488605560';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export interface SocialLink {
  label: string;
  href: string;
  icon: 'instagram' | 'linkedin' | 'facebook';
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'PhotoStreets on Instagram',
    href: 'https://www.instagram.com/photostreets_photography/',
    icon: 'instagram',
  },
  {
    label: 'PhotoStreets on LinkedIn',
    href: 'https://www.linkedin.com/company/photostreets-photography/posts/',
    icon: 'linkedin',
  },
  {
    label: 'PhotoStreets on Facebook',
    href: 'https://www.facebook.com/photostreets.gurgaon',
    icon: 'facebook',
  },
];
