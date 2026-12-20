// Homepage services: the six editorial tabs / cinematic scenes, plus the
// three hero photography frames. Placeholder imagery is intentional
// (see AGENTS.md) — swap URLs here later.

import { cldImg, type CloudAssetKey } from '../lib/media';

export interface ServiceTheme {
  accent: string;
  fill: string;
  deep: string;
  hi: string;
  glow: string;
  onFill: string;
}

export interface ProcessStep {
  title: string;
  desc: string;
}

export interface Service {
  id: string;
  slug: string;
  code: string;
  title: string;
  eyebrow: string;
  desc: string;
  image: string;
  imgKey: CloudAssetKey;
  focal: string;
  cta: string;
  subServices: string[];
  process: ProcessStep[];
  theme: ServiceTheme;
}

/** Single-accent theme (Part 6a): every service scene grades to the
 *  brand lime (token --accent #C8FF2E) instead of per-service colors. */
export const UNIFIED_THEME: ServiceTheme = {
  accent: '#C8FF2E',
  fill: '#C8FF2E',
  deep: '#0A1403',
  hi: '#EAFFC2',
  glow: '#9BE800',
  onFill: '#0A1200',
};

export const SERVICES: Service[] = [
  {
    id: 'web',
    slug: 'web-development',
    code: 'WEB',
    title: 'Web Development',
    eyebrow: 'Build',
    desc: 'Fast, conversion-ready websites and online stores, built to grow with your brand.',
    image: cldImg('webDesk', { width: 1200 }),
    imgKey: 'webDesk',
    focal: '70% 35%',
    cta: 'Explore web development',
    subServices: ['Business Websites', 'E-commerce Stores', 'Landing Pages', 'Website Redesign', 'CMS & Maintenance', 'Speed & Performance'],
    process: [
      { title: 'Discover & plan', desc: 'Goals, audience, pages and must-haves mapped into a clear scope.' },
      { title: 'Design & build', desc: 'A fast, mobile-first site designed around your brand and built to convert.' },
      { title: 'Launch & support', desc: 'Testing, go-live, training and ongoing care so the site keeps performing.' },
    ],
    theme: UNIFIED_THEME,
  },
  {
    id: 'seo',
    slug: 'seo',
    code: 'SEO',
    title: 'SEO',
    eyebrow: 'Get Found',
    desc: 'Get found on Google and turn search into steady, compounding traffic and enquiries.',
    image: cldImg('seoDash', { width: 1200 }),
    imgKey: 'seoDash',
    focal: '65% 40%',
    cta: 'Explore SEO',
    subServices: ['Technical SEO Audits', 'Keyword Research', 'On-Page SEO', 'Local SEO', 'Content Strategy', 'Rank & Traffic Reporting'],
    process: [
      { title: 'Audit & strategy', desc: 'A technical and content audit that shows exactly what is holding you back.' },
      { title: 'Fix & optimise', desc: 'Technical fixes, on-page improvements and content built around real search demand.' },
      { title: 'Track & grow', desc: 'Rank and traffic reporting, month on month, so growth is measurable.' },
    ],
    theme: UNIFIED_THEME,
  },
  {
    id: 'brand',
    slug: 'brand-management',
    code: 'BRAND',
    title: 'Brand Management',
    eyebrow: 'Identity',
    desc: 'A clear identity and consistent voice that make your brand easy to remember and trust.',
    image: cldImg('brandDesk', { width: 1200 }),
    imgKey: 'brandDesk',
    focal: '60% 45%',
    cta: 'Explore brand management',
    subServices: ['Brand Strategy', 'Logo & Identity', 'Brand Guidelines', 'Naming & Messaging', 'Rebranding', 'Campaign Creatives'],
    process: [
      { title: 'Strategy & identity', desc: 'Positioning, audience and voice distilled into a clear identity direction.' },
      { title: 'Guidelines & assets', desc: 'Logo, colour, type and messaging packaged into practical brand guidelines.' },
      { title: 'Launch & consistency', desc: 'Roll-out across web, social and print so every touchpoint sounds like you.' },
    ],
    theme: UNIFIED_THEME,
  },
  {
    id: 'photo',
    slug: 'brand-photography',
    code: 'PHOTO',
    title: 'Brand Photography',
    eyebrow: 'Visuals',
    desc: 'Scroll-stopping product, lifestyle and campaign photography for every channel.',
    image: cldImg('watch', { width: 1200 }),
    imgKey: 'watch',
    focal: '65% 40%',
    cta: 'Explore brand photography',
    subServices: ['Product Photography', 'Lifestyle Shoots', 'Fashion & Model Shoots', 'Corporate Photography', 'Creative Direction', 'Retouching & Delivery'],
    process: [
      { title: 'Brief & shot plan', desc: 'Products, references and locations turned into a shot list and schedule.' },
      { title: 'Shoot & direction', desc: 'A relaxed production day with direction on set for frames that sell.' },
      { title: 'Retouch & delivery', desc: 'Edited, organised and marketplace-ready assets delivered in your workspace.' },
    ],
    theme: UNIFIED_THEME,
  },
  {
    id: 'social',
    slug: 'social-media-management',
    code: 'SOCIAL',
    title: 'Social Media Management',
    eyebrow: 'Engage',
    desc: 'Always-on content and community management that keeps your audience engaged and growing.',
    image: cldImg('socialPhone', { width: 1200 }),
    imgKey: 'socialPhone',
    focal: '60% 40%',
    cta: 'Explore social media',
    subServices: ['Content Calendars', 'Reels & Short Video', 'Post & Story Design', 'Community Management', 'Influencer Collabs', 'Monthly Reporting'],
    process: [
      { title: 'Content plan', desc: 'A monthly calendar of posts, reels and stories tied to your goals.' },
      { title: 'Create & publish', desc: 'Scroll-stopping content designed, written and posted for you.' },
      { title: 'Engage & report', desc: 'Community management plus a plain-English monthly performance report.' },
    ],
    theme: UNIFIED_THEME,
  },
  {
    id: 'ads',
    slug: 'ads-performance',
    code: 'ADS',
    title: 'Ads & Performance',
    eyebrow: 'Convert',
    desc: 'Targeted Meta and Google campaigns engineered for leads, sales and measurable ROI.',
    image: cldImg('adsDesk', { width: 1200 }),
    imgKey: 'adsDesk',
    focal: '60% 40%',
    cta: 'Explore ads & performance',
    subServices: ['Meta (FB/IG) Ads', 'Google Search Ads', 'YouTube Ads', 'Remarketing', 'Offer & Funnel Strategy', 'Analytics & ROAS Reporting'],
    process: [
      { title: 'Strategy & setup', desc: 'Audiences, budgets and tracking set up before a rupee is spent.' },
      { title: 'Launch & optimise', desc: 'Campaigns live, tested and fine-tuned weekly against the numbers.' },
      { title: 'Scale & report', desc: 'Winners scaled, losers cut, with transparent ROAS reporting throughout.' },
    ],
    theme: UNIFIED_THEME,
  },
];

// Hero photos: three brand photography frames shown as a static layered
// stack (front photo straight, the ones behind tilted about the shared
// bottom-left corner — see .hero-photo-* rules in application.css).
export interface HeroPhoto {
  imgKey: CloudAssetKey;
  src: string;
  alt: string;
}

export const HERO_PHOTOS: HeroPhoto[] = [
  { imgKey: 'watch', src: SERVICES[3].image, alt: 'Minimal watch photographed for a brand photography campaign' },
  { imgKey: 'sneaker', src: cldImg('sneaker', { width: 1200 }), alt: 'Red sneaker photographed for an editorial brand campaign' },
  { imgKey: 'lifestyle', src: cldImg('lifestyle', { width: 1200 }), alt: 'Lifestyle shopping photography for a fashion brand campaign' },
];
