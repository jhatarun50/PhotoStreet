// Case studies (Part 11B). Real content only: this list is empty in
// production until the owner adds real cases. Dev-only layout samples
// live in case-studies.sample.ts and are imported ONLY when
// import.meta.env.DEV (they carry `sample: true` and a SAMPLE badge,
// and must never appear in the production build).

import { SAMPLE_CASE_STUDIES } from './case-studies.sample';

export interface CaseMetric {
  label: string;
  value: string;
  /** Only real, verifiable metrics may set this true (rendered as chips/rows). */
  isReal: boolean;
}

export interface CaseStudy {
  slug: string;
  /** Brand id from brands.ts. */
  brandId: string;
  /** ≤6 words. */
  title: string;
  /** Service category slugs (see services.ts). */
  categoryIds: string[];
  industryId: string;
  /** ≤25 words. */
  summary: string;
  metrics: CaseMetric[];
  /** ≤40 words each. */
  challenge: string;
  approach: string;
  result: string;
  deliverables: string[];
  /** Number of gallery slots (case-<slug>-gN real files when supplied). */
  galleryCount: number;
  year: string;
  region: string;
  published: boolean;
  /** Dev samples only (see case-studies.sample.ts). */
  sample?: boolean;
}

// In production builds import.meta.env.DEV is statically false and the
// sample import is tree-shaken away (verified: no SAMPLE text in dist).
const DEV_SAMPLES = import.meta.env.DEV ? SAMPLE_CASE_STUDIES : [];

export const CASE_STUDIES: CaseStudy[] = DEV_SAMPLES.filter((study) => study.published);

/** Published cases in list order (home grid + next-case links). */
export function publishedCases(): CaseStudy[] {
  return CASE_STUDIES.filter((study) => study.published);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug && study.published);
}

/** Next published case after `slug`, wrapping around. */
export function nextCase(slug: string): CaseStudy | undefined {
  const list = publishedCases();
  if (list.length < 2) return undefined;
  const index = list.findIndex((study) => study.slug === slug);
  return list[(index + 1) % list.length];
}

/** Cases related to a service category slug (service pages). */
export function casesByCategory(categorySlug: string): CaseStudy[] {
  return publishedCases().filter((study) => study.categoryIds.includes(categorySlug));
}
