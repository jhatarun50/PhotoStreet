// JSON-LD structured data builders (rendered via components/JsonLd.astro).
// Organization is the shared @id anchor referenced by WebSite/Service.
// Part 11A: Service JSON-LD is per category with a hasOfferCatalog of
// its published sub-services; breadcrumbs and FAQ pages follow the new
// /services/{category}/{sub} routes.

import {
  ADDRESS,
  EMAIL,
  OPENING_HOURS_SPECIFICATION,
  PHONE_E164,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  brand,
  gbpUrl,
  geo,
  mapsUrl,
} from './site';
import ogDefault from '../assets/og-default.jpg';
import {
  SERVICE_CATEGORIES,
  categoryHref,
  subHref,
  type ServiceCategory,
  type SubService,
} from './services';

export const ORGANIZATION_ID = `${SITE_URL}/#localbusiness`;
export const LOCAL_BUSINESS_ID = ORGANIZATION_ID;

/** LocalBusiness node (Part 24): GBP name as `name`, both casings as
 *  alternateName, NAP from site.ts. geo is emitted only when the owner
 *  supplies site.geo; GBP URL joins sameAs only when set. */
export const localBusinessJsonLd: Record<string, unknown> = {
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': LOCAL_BUSINESS_ID,
  name: brand.gbpName,
  alternateName: [brand.displayName, brand.gbpName],
  url: SITE_URL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  image: `${SITE_URL}${ogDefault.src}`,
  telephone: PHONE_E164,
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.locality,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.country,
  },
  ...(geo ? { geo: { '@type': 'GeoCoordinates', latitude: geo.lat, longitude: geo.lng } } : {}),
  hasMap: mapsUrl,
  openingHoursSpecification: OPENING_HOURS_SPECIFICATION,
  areaServed: ['Gurugram', 'Delhi NCR', 'United States', 'United Kingdom', 'Germany', 'India'],
  sameAs: [...SOCIAL_LINKS.map((link) => link.href), ...(gbpUrl ? [gbpUrl] : [])],
  knowsAbout: SERVICE_CATEGORIES.flatMap((category) => [
    category.title,
    ...category.subs.filter((sub) => sub.published).map((sub) => sub.title),
  ]),
};

export const websiteJsonLd: Record<string, unknown> = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en',
  publisher: { '@id': ORGANIZATION_ID },
};

/** Homepage @graph: LocalBusiness + WebSite in one JSON-LD block. */
export const homeGraphJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [localBusinessJsonLd, websiteJsonLd],
};

/** Back-compat: the standalone Organization block (now LocalBusiness). */
export const organizationJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  ...localBusinessJsonLd,
};

/** Service (category) with an OfferCatalog of its published sub-services. */
export function categoryServiceJsonLd(category: ServiceCategory): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: category.title,
    description: category.outcome,
    serviceType: category.title,
    url: `${SITE_URL}${categoryHref(category.slug)}`,
    provider: { '@id': ORGANIZATION_ID },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${category.title} services`,
      itemListElement: category.subs
        .filter((sub) => sub.published)
        .map((sub) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: sub.title,
            description: sub.summary,
            url: `${SITE_URL}${subHref(category.slug, sub.slug)}`,
          },
        })),
    },
  };
}

/** Service (sub-service) JSON-LD for sub pages. */
export function subServiceJsonLd(category: ServiceCategory, sub: SubService): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: sub.title,
    description: sub.summary,
    serviceType: sub.title,
    url: `${SITE_URL}${subHref(category.slug, sub.slug)}`,
    provider: { '@id': ORGANIZATION_ID },
    isPartOf: { '@type': 'Service', name: category.title, url: `${SITE_URL}${categoryHref(category.slug)}` },
  };
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbEntry[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** FAQPage JSON-LD from a plain Q&A list (homepage FAQ, Part 18). */
export function faqListJsonLd(items: { q: string; a: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: { '@type': 'Answer', text: entry.a },
    })),
  };
}

export function faqPageJsonLd(sub: SubService): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: sub.faq.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: { '@type': 'Answer', text: entry.a },
    })),
  };
}

/** Service JSON-LD for a Part 24 landing page (provider = LocalBusiness). */
export function landingServiceJsonLd(landing: {
  title: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: landing.title,
    description: landing.description,
    url: `${SITE_URL}${landing.path}`,
    serviceType: landing.title,
    provider: { '@id': LOCAL_BUSINESS_ID },
    areaServed: ['Gurugram', 'Delhi NCR', 'United States', 'United Kingdom', 'Germany', 'India'],
  };
}

/** ImageObject (Part 24): creator/credit/copyright only — license and
 *  acquireLicensePage are added only if the owner confirms terms. */
export function imageObjectJsonLd(image: {
  src: string;
  alt: string;
  title?: string;
}): Record<string, unknown> {
  const contentUrl = image.src.startsWith('http') ? image.src : `${SITE_URL}${image.src.startsWith('/') ? image.src : `/${image.src}`}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl,
    name: image.title ?? image.alt,
    caption: image.alt,
    creator: { '@type': 'Organization', '@id': LOCAL_BUSINESS_ID, name: brand.displayName },
    creditText: brand.displayName,
    copyrightNotice: `© ${new Date().getFullYear()} ${brand.displayName}`,
  };
}

/** "0:12" -> "PT12S" ISO-8601 duration for VideoObject. */
export function reelDurationIso(duration: string): string {
  if (duration.startsWith('PT')) return duration;
  const parts = duration.split(':').map((part) => Number(part) || 0);
  const seconds = parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0] || 0;
  return `PT${seconds}S`;
}

/** VideoObject per reel (Part 24). uploadDate comes from the reel data
 *  (placeholder until real reel files/dates are supplied by the owner). */
export function videoObjectJsonLd(reel: {
  title: string;
  description: string;
  poster: string;
  mp4: string;
  duration: string;
  uploadDate: string;
}): Record<string, unknown> {
  return {
    '@type': 'VideoObject',
    name: reel.title,
    description: reel.description,
    thumbnailUrl: reel.poster.startsWith('http') ? reel.poster : `${SITE_URL}${reel.poster}`,
    uploadDate: reel.uploadDate,
    duration: reelDurationIso(reel.duration),
    contentUrl: reel.mp4,
    publisher: { '@type': 'Organization', '@id': LOCAL_BUSINESS_ID, name: brand.displayName },
  };
}
