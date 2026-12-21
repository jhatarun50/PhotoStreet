// Packages (Part 16), reused on the homepage paper band and /pricing.
// Prices are null (rendered as "Custom quote") until the owner sets
// amounts; the currency toggle converts with the draft rates below —
// edit both when real prices land.

export interface PackageItem {
  name: string;
  /** Amount in the base currency (INR below), or null for "Custom quote". */
  price: number | null;
  turnaround: string;
  bullets: string[];
  badge?: string;
}

export const PACKAGES: PackageItem[] = [
  {
    name: 'Launch Shoot',
    price: null,
    turnaround: 'On request',
    bullets: [
      'Product photography session',
      'Styled and lifestyle frames',
      'Edited files for listings',
      'Delivery organised by product',
    ],
    badge: 'Start here',
  },
  {
    name: 'Brand Site Sprint',
    price: null,
    turnaround: 'On request',
    bullets: [
      'Strategy and page planning',
      'Design and build',
      'WCAG 2.2 AA and Core Web Vitals',
      'Training and handover',
    ],
  },
  {
    name: 'Growth Retainer',
    price: null,
    turnaround: 'On request',
    bullets: [
      'Monthly content and marketing rhythm',
      'Marketplace and site upkeep',
      'Plain-language reporting',
      'Regular reviews and next steps',
    ],
  },
];

export interface Currency {
  code: string;
  symbol: string;
  /** Draft conversion rate from INR — owner to confirm with real prices. */
  rate: number;
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rate: 0.012 },
  { code: 'EUR', symbol: '€', rate: 0.011 },
  { code: 'GBP', symbol: '£', rate: 0.0094 },
  { code: 'INR', symbol: '₹', rate: 1 },
];

/** Server-rendered fallback; the client script defaults from the
 *  visitor's Intl locale currency (USD when unsupported/unlisted). */
export const DEFAULT_CURRENCY = 'USD';

const PRICE_LOCALES: Record<string, string> = {
  INR: 'en-IN',
  USD: 'en-US',
  EUR: 'en-IE',
  GBP: 'en-GB',
};

export function formatPackagePrice(amount: number, currency: Currency): string {
  const converted = Math.round(amount * currency.rate);
  const formatted = converted.toLocaleString(PRICE_LOCALES[currency.code] ?? 'en-US');
  return `From ${currency.symbol}${formatted}`;
}
