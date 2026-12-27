// Brand marquee rows, shown as text wordmarks for now. Each entry can be
// replaced by the brand's official logo later (set `logo` to an imported image).

export interface BrandWordmark {
  name: string;
  style: string;
  logo: string | null;
}

export const BRAND_MARQUEE_ROWS: BrandWordmark[][] = [
  [
    { name: 'Wiselife', style: 'brand-type-clean', logo: null },
    { name: 'Inweave', style: 'brand-type-wide', logo: null },
    { name: 'V-Mart', style: 'brand-type-heavy', logo: null },
    { name: 'Vittore', style: 'brand-type-serif', logo: null },
    { name: 'Silverstreets', style: 'brand-type-condensed', logo: null },
    { name: 'Art of Pooja', style: 'brand-type-serif', logo: null },
    { name: 'Art of Vedas', style: 'brand-type-clean', logo: null },
    { name: 'Gesto', style: 'brand-type-heavy', logo: null },
    { name: 'Aume Organics', style: 'brand-type-wide', logo: null },
    { name: 'Ayni Ayurveda', style: 'brand-type-serif', logo: null },
    { name: 'Bezome', style: 'brand-type-spaced', logo: null },
    { name: 'Earthraga', style: 'brand-type-condensed', logo: null },
    { name: 'Froza', style: 'brand-type-heavy', logo: null },
    { name: 'Nibora (Zakaraya)', style: 'brand-type-clean', logo: null },
    { name: 'Hero MotoCorp', style: 'brand-type-heavy', logo: null },
  ],
  [
    { name: 'HSG', style: 'brand-type-heavy', logo: null },
    { name: 'Homegrown', style: 'brand-type-serif', logo: null },
    { name: 'Janam Datari', style: 'brand-type-clean', logo: null },
    { name: 'Lubrion', style: 'brand-type-wide', logo: null },
    { name: 'Havewells', style: 'brand-type-heavy', logo: null },
    { name: 'Skin Ritual', style: 'brand-type-serif', logo: null },
    { name: 'Sillima', style: 'brand-type-spaced', logo: null },
    { name: 'Smylo', style: 'brand-type-heavy', logo: null },
    { name: 'Stablius', style: 'brand-type-condensed', logo: null },
    { name: 'Stikage', style: 'brand-type-wide', logo: null },
    { name: 'Vansaar', style: 'brand-type-serif', logo: null },
    { name: 'Amen Shoes', style: 'brand-type-clean', logo: null },
    { name: 'Northwest Territory', style: 'brand-type-condensed', logo: null },
    { name: 'Catesby England', style: 'brand-type-serif', logo: null },
    { name: 'HunyHuny', style: 'brand-type-heavy', logo: null },
  ],
];
