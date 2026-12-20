// Selected-work grid + gallery marquee items (fake placeholder work is
// intentional — see AGENTS.md).

import { cldImg, type CloudAssetKey } from '../lib/media';
import { SERVICES } from './services';

export interface WorkItem {
  category: string;
  title: string;
  tag: string;
  image: string;
  imgKey: CloudAssetKey;
  size: 'tall' | 'wide' | 'standard';
}

export const WORK_ITEMS: WorkItem[] = [
  {
    category: 'Brand Photography',
    title: 'Product-first visuals',
    tag: 'STUDIO',
    image: SERVICES[3].image,
    imgKey: 'watch',
    size: 'tall',
  },
  {
    category: 'Web Development',
    title: 'Storefront that converts',
    tag: 'WEBSITE',
    image: SERVICES[0].image,
    imgKey: 'webDesk',
    size: 'wide',
  },
  {
    category: 'SEO',
    title: 'Search growth, measured',
    tag: 'SEO',
    image: SERVICES[1].image,
    imgKey: 'seoDash',
    size: 'standard',
  },
  {
    category: 'Brand Management',
    title: 'Identity & campaign system',
    tag: 'BRANDING',
    image: SERVICES[2].image,
    imgKey: 'brandDesk',
    size: 'wide',
  },
  {
    category: 'Social Media Management',
    title: 'Always-on social content',
    tag: 'SOCIAL',
    image: SERVICES[4].image,
    imgKey: 'socialPhone',
    size: 'tall',
  },
  {
    category: 'Ads & Performance',
    title: 'Launch campaign that sells',
    tag: 'ADS',
    image: SERVICES[5].image,
    imgKey: 'adsDesk',
    size: 'wide',
  },
  {
    category: 'Brand Photography',
    title: 'Lifestyle product stories',
    tag: 'LIFESTYLE',
    image: cldImg('lifestyle', { width: 1200 }),
    imgKey: 'lifestyle',
    size: 'standard',
  },
  {
    category: 'Web Development',
    title: 'Catalog & checkout-ready',
    tag: 'E-COMMERCE',
    image: cldImg('checkout', { width: 1200 }),
    imgKey: 'checkout',
    size: 'standard',
  },
  {
    category: 'Brand Photography',
    title: 'Editorial product frames',
    tag: 'EDITORIAL',
    image: cldImg('sneaker', { width: 1200 }),
    imgKey: 'sneaker',
    size: 'wide',
  },
];

/** "All" + every distinct category, in first-seen order. */
export const WORK_FILTERS: string[] = [
  'All',
  ...Array.from(new Set(WORK_ITEMS.map((item) => item.category))),
];
