// Selected-work grid + filmstrip frames (Part 15; Fix 4 removed the
// /work/[slug] detail pages — cards link to a case study when
// `caseSlug` is set, otherwise they open the lightbox, and the old
// URLs redirect to /work/). Placeholder work is intentional — swap in
// real items here later. Case copy is generic placeholder text with no
// invented metrics or clients: `metrics` only ever carries entries the
// owner marks isReal, and `client` stays unset until a real client
// can be named.

import { SERVICE_CATEGORIES } from './services';

export interface WorkMetric {
  label: string;
  value: string;
  isReal: boolean;
}

export interface WorkItem {
  slug: string;
  /** Category slug (see ServiceCategory.slug) — drives filters/tags. */
  categoryId: string;
  /** Sub-service id this item relates to (see SubService.id). */
  subId: string;
  /** Industry id (see industries.ts) — drives the /work industry filter. */
  industryId: string;
  title: string;
  tag: string;
  size: 'tall' | 'wide' | 'standard';
  /** Masonry aspect ratio. */
  aspect: '4:5' | '1:1' | '16:10' | '9:16';
  /** Featured card on home + /work (21:9). */
  featured?: boolean;
  /** Published case-study slug (see case-studies.ts). When set, the card
   *  links to /case-studies/{caseSlug}/; otherwise it opens the lightbox. */
  caseSlug?: string;
  /** Optional real client name (brand id) — renders in the summary row when set. */
  client?: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  year: string;
  region: string;
  metrics: WorkMetric[];
}

export const WORK_ITEMS: WorkItem[] = [
  {
    slug: 'product-first-visuals',
    categoryId: 'photography-videography',
    subId: 'product-photography',
    industryId: 'footwear-accessories',
    title: 'Product-first visuals',
    tag: 'STUDIO',
    size: 'tall',
    aspect: '4:5',
    featured: true,
    summary: 'A product photography refresh covering studio stills, detail frames and listing-ready edited files.',
    challenge: 'Existing product imagery was inconsistent across listings, with mixed backgrounds and colour between shots.',
    solution: 'A single studio setup with a consistent background, lighting and retouching standard across the full range.',
    result: 'A matched set of product photographs ready for listings, campaigns and print, organised by SKU.',
    year: '2025',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'storefront-that-converts',
    categoryId: 'ecommerce-solutions',
    subId: 'catalog-management',
    industryId: 'home-lifestyle',
    title: 'Storefront that converts',
    tag: 'WEBSITE',
    size: 'wide',
    aspect: '16:10',
    summary: 'A storefront refresh structuring the range, product pages and checkout path around how shoppers browse.',
    challenge: 'The existing store buried products in long category lists with no clear path from browse to checkout.',
    solution: 'Range restructured into clear categories, product pages rebuilt around imagery and key details, checkout simplified.',
    result: 'A cleaner storefront where the full range is organised and every product page presents the essentials clearly.',
    year: '2025',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'search-growth-measured',
    categoryId: 'digital-solutions',
    subId: 'seo',
    industryId: 'electronics-gadgets',
    title: 'Search growth, measured',
    tag: 'SEO',
    size: 'standard',
    aspect: '1:1',
    summary: 'Technical fixes and page improvements around the searches the business actually wants to be found for.',
    challenge: 'Technical issues were holding pages back in search, and key service pages had no presence for priority searches.',
    solution: 'Audit first, then technical fixes, page improvements and content planned around real search demand.',
    result: 'A healthier site with clearer priority pages, reviewed regularly in plain-language performance summaries.',
    year: '2024',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'identity-campaign-system',
    categoryId: 'creative-branding',
    subId: 'brand-identity',
    industryId: 'ayurveda-wellness',
    title: 'Identity & campaign system',
    tag: 'BRANDING',
    size: 'wide',
    aspect: '16:10',
    summary: 'A brand identity and campaign creative system covering logo, colour, type and everyday templates.',
    challenge: 'The brand looked different across every channel, with no shared colours, type or templates to work from.',
    solution: 'Identity direction refined into guidelines covering logo use, colour, type and campaign layouts.',
    result: 'One consistent identity rolled out across web, social and print so every touchpoint reads as the same brand.',
    year: '2025',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'always-on-social-content',
    categoryId: 'digital-solutions',
    subId: 'social-media-management',
    industryId: 'beauty-skincare',
    title: 'Always-on social content',
    tag: 'SOCIAL',
    size: 'tall',
    aspect: '9:16',
    summary: 'Ongoing social management covering planning, posting, replies and a steady stream of short-form content.',
    challenge: 'Posting was irregular and replies were handled ad hoc, so the profile felt inactive between campaigns.',
    solution: 'A content rhythm planned around themes and offers, produced steadily and published with replies handled in brand voice.',
    result: 'A consistent, active presence with content planned ahead rather than created under pressure.',
    year: '2024',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'launch-campaign-that-sells',
    categoryId: 'digital-solutions',
    subId: 'digital-marketing',
    industryId: 'food-beverage',
    title: 'Launch campaign that sells',
    tag: 'ADS',
    size: 'wide',
    aspect: '16:10',
    summary: 'A launch campaign across search and social, planned around audiences, offers and measurable enquiry paths.',
    challenge: 'A new range needed an audience quickly, with no tracking setup to learn what was working.',
    solution: 'Audiences and offers planned first, tracking in place before launch, then campaigns adjusted as results came in.',
    result: 'A measured launch with plain-language reporting so budget decisions stayed clear throughout.',
    year: '2025',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'lifestyle-product-stories',
    categoryId: 'photography-videography',
    subId: 'lifestyle-photography',
    industryId: 'fashion-apparel',
    title: 'Lifestyle product stories',
    tag: 'LIFESTYLE',
    size: 'standard',
    aspect: '4:5',
    summary: 'Lifestyle photographs in real settings showing everyday use, scale and context for the range.',
    challenge: 'Standalone product shots did not explain how the products are used or how large they are in daily life.',
    solution: 'Scenes planned around homes and everyday moments, with props and locations chosen to show scale naturally.',
    result: 'A matched set of lifestyle frames that sit alongside the studio stills across listings and social.',
    year: '2024',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'catalog-checkout-ready',
    categoryId: 'ecommerce-solutions',
    subId: 'product-listing',
    industryId: 'jewellery',
    title: 'Catalog & checkout-ready',
    tag: 'E-COMMERCE',
    size: 'standard',
    aspect: '1:1',
    summary: 'Complete, accurate listings for a full catalogue, from titles and bullets through variants and pricing.',
    challenge: 'Listings were incomplete and inconsistent, with missing details, mismatched variants and pricing errors.',
    solution: 'Every listing rebuilt to a single standard covering titles, bullets, imagery, variants and stock fields.',
    result: 'A tidy, accurate catalogue where each product page presents the same complete information.',
    year: '2025',
    region: 'India',
    metrics: [],
  },
  {
    slug: 'editorial-product-frames',
    categoryId: 'photography-videography',
    subId: 'fashion-photography',
    industryId: 'footwear-accessories',
    title: 'Editorial product frames',
    tag: 'EDITORIAL',
    size: 'wide',
    aspect: '9:16',
    summary: 'Editorial frames of the range worn and styled, covering fit, fabric detail and complete looks.',
    challenge: 'Flat product shots could not show fit or how pieces combine as complete outfits.',
    solution: 'Worn looks photographed with styling direction, fabric close-ups and a consistent retouching standard.',
    result: 'Editorial imagery ready for lookbooks, listings and campaign use across channels.',
    year: '2024',
    region: 'India',
    metrics: [],
  },
];

/** "All" + the four service category titles, in taxonomy order. */
export const WORK_FILTERS: string[] = [
  'All',
  ...SERVICE_CATEGORIES.map((category) => category.title),
];

/** Category title for a work item (filter buttons and card tags). */
export function workCategoryTitle(item: WorkItem): string {
  return SERVICE_CATEGORIES.find((category) => category.slug === item.categoryId)?.title ?? item.categoryId;
}

/** Category tint for a work item's tag dot. */
export function workCategoryTint(item: WorkItem): string {
  return SERVICE_CATEGORIES.find((category) => category.slug === item.categoryId)?.tint ?? '#C8FF2E';
}

/** The featured item (first flagged featured, else the first item). */
export function featuredWorkItem(): WorkItem | undefined {
  return WORK_ITEMS.find((item) => item.featured) ?? WORK_ITEMS[0];
}

/** Works related to a category slug (category pages' related work). */
export function workByCategory(categorySlug: string): WorkItem[] {
  return WORK_ITEMS.filter((item) => item.categoryId === categorySlug);
}

/**
 * Works related to a sub-service: exact sub matches first, then other
 * works from the same category so a block is never empty.
 */
export function workBySub(categorySlug: string, subId: string, limit = 3): WorkItem[] {
  const exact = WORK_ITEMS.filter((item) => item.subId === subId);
  const rest = WORK_ITEMS.filter((item) => item.subId !== subId && item.categoryId === categorySlug);
  return [...exact, ...rest].slice(0, limit);
}
