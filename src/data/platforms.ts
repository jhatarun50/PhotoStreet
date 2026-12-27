// Platforms shown in the homepage hero grid (3 columns x 3 rows, in this
// order). Logos live in src/assets/platforms/ and are inlined at build time.
import meta from '../assets/platforms/meta.svg';
import googleAds from '../assets/platforms/google-ads.svg';
import chatgpt from '../assets/platforms/chatgpt.svg';
import shopify from '../assets/platforms/shopify.svg';
import amazon from '../assets/platforms/amazon.svg';
import flipkart from '../assets/platforms/flipkart.svg';
import blinkit from '../assets/platforms/blinkit.svg';
import walmart from '../assets/platforms/walmart.svg';
import tiktok from '../assets/platforms/tiktok.svg';

export const HERO_PLATFORMS = [
  { name: 'Meta', logo: meta },
  { name: 'Google Ads', logo: googleAds },
  { name: 'ChatGPT Ads', logo: chatgpt },
  { name: 'Shopify', logo: shopify },
  // The Blinkit logo is a wordmark, so its name is not repeated on the card.
  { name: 'Blinkit', logo: blinkit, wordmark: true },
  { name: 'Amazon', logo: amazon },
  { name: 'Flipkart', logo: flipkart },
  { name: 'Walmart', logo: walmart },
  { name: 'TikTok', logo: tiktok },
];
