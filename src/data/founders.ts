// Founders (Part 16) — placeholders. Names, photos and links are
// filled in by the owner; until then the monogram fallback renders
// and no links show. Bios are ≤12 words of generic draft copy.

export interface FounderLink {
  label: string;
  href: string;
}

export interface Founder {
  name: string;
  role: string;
  /** ≤12 words. */
  bio: string;
  /** Photo URL when set; initials monogram otherwise. */
  photo?: string;
  links: FounderLink[];
}

export const FOUNDERS: Founder[] = [
  {
    name: 'Founder name',
    role: 'Founder — Photography',
    bio: 'Leads photography and brand creative for the studio.',
    links: [],
  },
  {
    name: 'Founder name',
    role: 'Founder — Digital',
    bio: 'Leads websites, search and marketplace growth.',
    links: [],
  },
];
