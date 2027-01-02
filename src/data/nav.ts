// Navigation content (Part 11A): the Services mega-menu structure and
// flat service links, both derived from the services taxonomy (single
// source in services.ts). The enquiry form options and footer reuse
// SERVICE_CATEGORIES directly.

import { SERVICE_CATEGORIES, categoryHref, subHref } from './services';

export interface NavSubLink {
  name: string;
  href: string;
}

export interface NavCategoryLink {
  slug: string;
  name: string;
  outcome: string;
  href: string;
  tint: string;
  subs: NavSubLink[];
}

/** Mega-menu: the four service sections, each with its full published sub list. */
export const NAV_CATEGORIES: NavCategoryLink[] = SERVICE_CATEGORIES.map((category) => ({
  slug: category.slug,
  name: category.title,
  outcome: category.outcome,
  href: categoryHref(category.slug),
  tint: category.tint,
  subs: category.subs
    .filter((sub) => sub.published)
    .map((sub) => ({ name: sub.title, href: subHref(category.slug, sub.slug) })),
}));

/** Flat category links with outcome sub-lines (404 page). */
export const NAV_CATEGORY_LINKS: (NavSubLink & { desc: string })[] = SERVICE_CATEGORIES.map(
  (category) => ({
    name: category.title,
    href: categoryHref(category.slug),
    desc: category.outcome,
  }),
);

/** Every published sub-service as a flat link list (404 page, sitemap-adjacent UI). */
export const NAV_SERVICE_LINKS: (NavSubLink & { desc: string })[] = SERVICE_CATEGORIES.flatMap(
  (category) =>
    category.subs
      .filter((sub) => sub.published)
      .map((sub) => ({
        name: sub.title,
        href: subHref(category.slug, sub.slug),
        desc: category.title,
      })),
);
