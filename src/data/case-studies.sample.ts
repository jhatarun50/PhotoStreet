// DEV-ONLY layout samples for case studies (Part 11B). Imported only
// when import.meta.env.DEV (see case-studies.ts) — never in production.
// Every entry is fake placeholder content marked `sample: true` and
// rendered with a SAMPLE badge. Delete this file (and the conditional
// import) once real cases replace the empty production list.

import type { CaseStudy } from './case-studies';

export type SampleCaseStudy = CaseStudy & { sample: true };

export const SAMPLE_CASE_STUDIES: SampleCaseStudy[] = [
  {
    slug: 'sample-product-photography',
    brandId: 'wiselife',
    title: 'Sample product photography refresh',
    categoryIds: ['photography-videography'],
    industryId: 'home-lifestyle',
    summary: 'Sample summary — a placeholder case study showing layout only, not a real client story or result.',
    metrics: [
      { label: 'Sample metric', value: 'Sample value', isReal: true },
      { label: 'Unverified sample metric', value: 'Sample value', isReal: false },
    ],
    challenge: 'Sample challenge text — placeholder copy describing a starting point, replaced by real content later.',
    approach: 'Sample approach text — placeholder copy describing the work shape, replaced by real content later.',
    result: 'Sample result text — placeholder copy only, with no real outcome implied or claimed anywhere here.',
    deliverables: ['Product photographs', 'Styled lifestyle frames', 'Listing-ready edited files'],
    galleryCount: 2,
    year: 'Sample year',
    region: 'Sample region',
    published: true,
    sample: true,
  },
  {
    slug: 'sample-marketplace-store-care',
    brandId: 'vansaar',
    title: 'Sample marketplace store care',
    categoryIds: ['ecommerce-solutions', 'creative-branding'],
    industryId: 'ayurveda-wellness',
    summary: 'Sample summary — placeholder copy for a marketplace care layout, not a real client story or result.',
    metrics: [],
    challenge: 'Sample challenge text — placeholder copy describing a starting point, replaced by real content later.',
    approach: 'Sample approach text — placeholder copy describing the work shape, replaced by real content later.',
    result: 'Sample result text — placeholder copy only, with no real outcome implied or claimed anywhere here.',
    deliverables: ['Listing updates', 'Catalogue organisation', 'Product infographics'],
    galleryCount: 1,
    year: 'Sample year',
    region: 'Sample region',
    published: true,
    sample: true,
  },
  {
    slug: 'sample-website-and-search',
    brandId: 'nibora',
    title: 'Sample website and search rebuild',
    categoryIds: ['digital-solutions'],
    industryId: 'fashion-apparel',
    summary: 'Sample summary — placeholder copy for a website rebuild layout, not a real client story or result.',
    metrics: [{ label: 'Sample metric', value: 'Sample value', isReal: true }],
    challenge: 'Sample challenge text — placeholder copy describing a starting point, replaced by real content later.',
    approach: 'Sample approach text — placeholder copy describing the work shape, replaced by real content later.',
    result: 'Sample result text — placeholder copy only, with no real outcome implied or claimed anywhere here.',
    deliverables: ['Website rebuild', 'Search-ready pages', 'Enquiry path improvements'],
    galleryCount: 2,
    year: 'Sample year',
    region: 'Sample region',
    published: true,
    sample: true,
  },
];
