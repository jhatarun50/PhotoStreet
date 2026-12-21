// Homepage "At a glance" content (Fix 8). Fed by site.ts, services.ts
// and legal.ts only — every sentence is the existing copy, unchanged.

import {
  ADDRESS,
  ADDRESS_LINE_LONG,
  PHONE_TEL,
  SERVICE_AREA,
  YEARS_EXPERIENCE,
  brand,
  mapsUrl,
  turnaround,
} from './site';
import { LEGAL_ENTITY } from './legal';
import { SERVICE_CATEGORIES, categoryHref } from './services';
import { PROCESS_TABS } from './process';
import { landingHref } from './landing';

export interface GlanceSegment {
  text: string;
  href?: string;
}

const photoSteps = PROCESS_TABS.find((tab) => tab.id === 'photography')?.steps ?? [];

export const GLANCE = {
  brandName: brand.displayName,
  years: YEARS_EXPERIENCE,
  yearsCount: Number.parseInt(YEARS_EXPERIENCE, 10) || 0,
  whoText: `${brand.displayName} is a photography and digital studio with ${YEARS_EXPERIENCE} years of experience, shooting and building for brands that sell online.`,
  addressLines: [
    ADDRESS.street,
    `${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`,
    ADDRESS.countryName,
  ],
  // Legal entity address is the same single-sourced string.
  whereText: `${LEGAL_ENTITY.address ?? ADDRESS_LINE_LONG}. We serve ${SERVICE_AREA.join(', ')}.`,
  phoneDisplay: LEGAL_ENTITY.phone ?? '',
  phoneHref: PHONE_TEL,
  mapsUrl,
  serviceAreaChips: [...SERVICE_AREA],
  whatSegments: [
    { text: 'Photography & videography', href: categoryHref('photography-videography') },
    { text: ', e-commerce solutions, creative branding and digital solutions — from ' },
    { text: 'product photography in Gurugram', href: landingHref('product-photography-gurugram') },
    { text: ' to websites and SEO.' },
  ] as GlanceSegment[],
  categoryPills: SERVICE_CATEGORIES.map((category) => ({
    title: category.title,
    tint: category.tint,
    href: categoryHref(category.slug),
  })),
  deliveryText: 'Edited high-resolution files by secure link (Drive or WeTransfer), organised by product.',
  deliveryChips: ['High-resolution', 'Edited', 'Organised by product', 'Secure link (Drive or WeTransfer)'],
  steps: photoSteps.map((step) => step.line),
  shipText:
    'Brands anywhere in India ship products to our Gurugram studio; previews are approved online before finals.',
  pricingText: 'Every project is quoted on its scope before booking — no hidden extras after approval.',
  turnaround: turnaround ?? undefined,
};
