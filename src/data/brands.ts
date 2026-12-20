// Brand wordmark marquee rows. Fictional sample wordmarks; each entry can
// be replaced by a logo asset later (set `logo` to an imported image URL).

export interface BrandWordmark {
  name: string;
  style: string;
  logo: string | null;
}

export const BRAND_MARQUEE_ROWS: BrandWordmark[][] = [
  [
    { name: 'AUREL STUDIO', style: 'brand-type-wide', logo: null },
    { name: 'Morrow & Muse', style: 'brand-type-serif', logo: null },
    { name: 'NOVA BOTANICS', style: 'brand-type-condensed', logo: null },
    { name: 'FORME', style: 'brand-type-heavy', logo: null },
    { name: 'OAT & OLIVE', style: 'brand-type-serif', logo: null },
    { name: 'NORTHLINE', style: 'brand-type-spaced', logo: null },
    { name: 'SORA SKIN', style: 'brand-type-clean', logo: null },
    { name: 'TERRA / TIDE', style: 'brand-type-wide', logo: null },
  ],
  [
    { name: 'VAYU ACTIVE', style: 'brand-type-heavy', logo: null },
    { name: 'Luma Home', style: 'brand-type-serif', logo: null },
    { name: 'SOLACE', style: 'brand-type-spaced', logo: null },
    { name: 'KINFIELD', style: 'brand-type-condensed', logo: null },
    { name: 'SOMA LIVING', style: 'brand-type-clean', logo: null },
    { name: 'ARDA', style: 'brand-type-serif', logo: null },
    { name: 'MIRRA', style: 'brand-type-heavy', logo: null },
    { name: 'AER & ALBA', style: 'brand-type-wide', logo: null },
  ],
];
