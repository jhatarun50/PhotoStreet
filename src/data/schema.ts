// JSON-LD structured data builders (rendered via components/JsonLd.astro).
// Organization is the shared @id anchor referenced by WebSite/Service.

import { EMAIL, SITE_NAME, SITE_URL, SOCIAL_LINKS } from './site';
import type { Service } from './services';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const organizationJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  email: EMAIL,
  sameAs: SOCIAL_LINKS.map((link) => link.href),
};

export const websiteJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en',
  publisher: { '@id': ORGANIZATION_ID },
};

export function serviceJsonLd(service: Service): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.desc,
    serviceType: service.title,
    url: `${SITE_URL}/services/${service.slug}/`,
    provider: { '@id': ORGANIZATION_ID },
  };
}

export function serviceBreadcrumbJsonLd(service: Service): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: service.title,
        item: `${SITE_URL}/services/${service.slug}/`,
      },
    ],
  };
}
