// Industries served (Part 11B; Fix 7). Titles are the owner's list; tiles
// are designed gradient+icon placeholders until real photos land in
// src/assets/real/ (industry-NN.jpg). `brandIds` is
// intentionally empty — do not map brands to industries here; the owner
// fills it in when ready. Work items reference industries by id.

export interface Industry {
  id: string;
  title: string;
  brandIds: string[];
}

export const INDUSTRIES: Industry[] = [
  { id: 'fashion-apparel', title: 'Fashion & Apparel', brandIds: [] },
  { id: 'footwear-accessories', title: 'Footwear & Accessories', brandIds: [] },
  { id: 'beauty-skincare', title: 'Beauty & Skincare', brandIds: [] },
  { id: 'food-beverage', title: 'Food & Beverage', brandIds: [] },
  { id: 'ayurveda-wellness', title: 'Ayurveda & Wellness', brandIds: [] },
  { id: 'home-lifestyle', title: 'Home & Lifestyle', brandIds: [] },
  { id: 'jewellery', title: 'Jewellery', brandIds: [] },
  { id: 'electronics-gadgets', title: 'Electronics & Gadgets', brandIds: [] },
];

export function getIndustry(id: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.id === id);
}
