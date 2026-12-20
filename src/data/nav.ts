// Navigation content: the "Our Services" dropdown / footer service links
// and the deep links from each homepage service scene to its dedicated
// service page. Both are derived from the services data (single source).

import { SERVICES } from './services';

export interface NavServiceLink {
  name: string;
  href: string;
  desc: string;
}

/** Short panel sub-lines for the header dropdown, keyed by service id. */
const PANEL_DESCS: Record<string, string> = {
  web: 'Websites that convert',
  seo: 'Get found, compound growth',
  brand: 'One voice, every channel',
  photo: 'Made to be remembered',
  social: 'Always-on content',
  ads: 'Paid media that converts',
};

export const NAV_SERVICE_LINKS: NavServiceLink[] = SERVICES.map((service) => ({
  name: service.title,
  href: `/services/${service.slug}/`,
  desc: PANEL_DESCS[service.id] ?? service.eyebrow,
}));

/** Homepage service id -> dedicated service page (linked from the stage). */
export const SERVICE_PAGE_LINKS: Record<string, string> = Object.fromEntries(
  SERVICES.map((service) => [service.id, `/services/${service.slug}/`]),
);
