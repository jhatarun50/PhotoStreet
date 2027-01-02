// Brands strip (Part 11A): the client list rendered as text wordmarks
// in Brands.astro. `logo` (imported image URL) is optional — when set,
// the strip renders it monochrome. Rows of 15 for the two marquee rows.

export interface Brand {
  id: string;
  name: string;
  logo?: string;
  note?: string;
}

export const BRANDS: Brand[] = [
  { id: 'wiselife', name: 'Wiselife' },
  { id: 'inweave', name: 'Inweave' },
  { id: 'vmart', name: 'Vmart' },
  { id: 'vittore', name: 'Vittore' },
  { id: 'silverstreets', name: 'Silverstreets' },
  { id: 'amen-shoes', name: 'Amen Shoes' },
  { id: 'northwest-territory', name: 'Northwest Territory' },
  { id: 'catesby-england', name: 'Catesby England' },
  { id: 'hunyhuny', name: 'Hunyhuny' },
  { id: 'art-of-pooja', name: 'Art of Pooja' },
  { id: 'art-of-vedas', name: 'Art of Vedas' },
  { id: 'gesto', name: 'Gesto' },
  { id: 'aume-organics', name: 'Aume Organics' },
  { id: 'ayni-ayurvedha', name: 'Ayni Ayurvedha' },
  { id: 'bezome', name: 'Bezome' },
  { id: 'earthraga', name: 'Earthraga' },
  { id: 'froza', name: 'Froza' },
  { id: 'nibora', name: 'Nibora', note: 'Zakaraya' },
  { id: 'hero-motocorp', name: 'Hero MotoCorp' },
  { id: 'hsg', name: 'HSG' },
  { id: 'homegrown', name: 'Homegrown' },
  { id: 'janam-datari', name: 'Janam Datari' },
  { id: 'lubrion', name: 'Lubrion' },
  { id: 'havewells', name: 'Havewells' },
  { id: 'skin-ritual', name: 'Skin Ritual' },
  { id: 'sillima', name: 'Sillima' },
  { id: 'smylo', name: 'Smylo' },
  { id: 'stablius', name: 'Stablius' },
  { id: 'stikage', name: 'Stikage' },
  { id: 'vansaar', name: 'Vansaar' },
];

/** Two marquee rows of 15, in list order. */
export const BRAND_ROWS: Brand[][] = [BRANDS.slice(0, 15), BRANDS.slice(15)];
