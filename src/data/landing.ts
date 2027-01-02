// Local landing pages (Part 24): unique city/service copy with FAQ
// and related work. Factual copy only — no invented reviews, ratings,
// prices or hours; turnaround is always confirmed per project.

export interface LandingSection {
  heading: string;
  paragraphs: string[];
}

export interface LandingPage {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  imageAlt: string;
  sections: LandingSection[];
  faqs: { q: string; a: string }[];
  relatedSubIds: string[];
}

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: 'product-photography-gurugram',
    path: '/product-photography-gurugram/',
    title: 'Product Photography in Gurugram | PhotoStreets',
    description:
      'Product photography in Gurugram for e-commerce listings and campaigns. Ship your products to our studio and receive listing-ready files.',
    h1: 'Product Photography in Gurugram',
    intro: ["We photograph products for online stores, marketplace listings and campaigns.","Drop off samples in Gurugram or ship them from anywhere in India."],
    imageAlt: 'Minimal watch product photograph shot in our Gurugram studio, showing the dial and strap in detail',
    sections: [
    {
        "heading": "Product angles",
        "paragraphs": [
            "Start with a clear front view, then show scale, texture, closures and what comes in the box."
        ]
    },
    {
        "heading": "Styling and editing",
        "paragraphs": [
            "Choose plain backgrounds, styled sets or in-use shots. We retouch dust and reflections, match colours across the range and export files for web or print."
        ]
    },
    {
        "heading": "Delivery",
        "paragraphs": [
            "Send your shot list before dispatch. Review watermarked previews online and receive the final files by secure link after approval and payment."
        ]
    }
],
    faqs: [
      {
        q: 'Where is your product photography studio?',
        a: 'Our studio is in Sector 34, Gurugram, Haryana. Brands in Delhi NCR can visit or drop products in, and brands anywhere in India can ship products to us for the same shoot workflow.',
      },
      {
        q: 'Can you match backgrounds across my whole catalogue?',
        a: 'Yes. Background colour, lighting and editing are kept consistent across a range, so every product in the catalogue presents with the same look and colour accuracy.',
      },
      {
        q: 'How do I approve the photographs before finals?',
        a: 'We share watermarked previews first. You review angles, styling and colour, request changes if needed, and only then are final edited files prepared and delivered by secure link.',
      },
    ],
    relatedSubIds: ['product-photography', 'product-videography'],
  },
  {
    slug: 'ecommerce-photography-delhi-ncr',
    path: '/ecommerce-photography-delhi-ncr/',
    title: 'E-commerce Photography Delhi NCR | PhotoStreets',
    description:
      'E-commerce photography for Delhi NCR sellers: listing-ready product photos, catalogue sets and marketplace images shot in Gurugram.',
    h1: 'E-commerce Photography for Delhi NCR Sellers',
    intro: ["We shoot individual products and full catalogues for Delhi NCR retailers.","Share your SKU list, colour variants and selling channels for a quote."],
    imageAlt: 'E-commerce product and checkout photography prepared for a Delhi NCR seller catalogue',
    sections: [
    {
        "heading": "Listing images",
        "paragraphs": [
            "Pair a clean main image with detail shots of materials, labels and packaging."
        ]
    },
    {
        "heading": "Catalogue consistency",
        "paragraphs": [
            "We match camera angles, lighting and crops across variants and name each file by SKU so it is easy to upload."
        ]
    },
    {
        "heading": "Studio handoff",
        "paragraphs": [
            "Drop off or courier samples to Gurugram. We share previews online before sending approved files by secure link."
        ]
    }
],
    faqs: [
      {
        q: 'Which marketplaces do you prepare images for?',
        a: 'We prepare listing sets for Amazon, Flipkart, Meesho and Shopify stores, with clean main images and supporting angles sized and named for upload.',
      },
      {
        q: 'Can you reshoot an existing catalogue for consistency?',
        a: 'Yes. A full reshoot under one lighting and editing standard is the fastest way to make an existing storefront look consistent across every product.',
      },
      {
        q: 'Do I need to visit the Gurugram studio?',
        a: 'No. Most Delhi NCR sellers ship products to the studio, review watermarked previews online, and receive finished files by secure link without visiting.',
      },
    ],
    relatedSubIds: ['marketplace-photography', 'product-photography'],
  },
  {
    slug: 'fashion-photographer-gurgaon',
    path: '/fashion-photographer-gurgaon/',
    title: 'Fashion Photographer in Gurgaon | PhotoStreets',
    description:
      'Fashion photographer in Gurugram for lookbooks, e-commerce and campaigns: garments, footwear and accessories shot in our studio.',
    h1: 'Fashion Photographer in Gurgaon',
    intro: ["We photograph apparel and accessories for product pages, lookbooks and launches.","Choose flat lays, model photography or both."],
    imageAlt: 'Fashion editorial photograph of styled sneakers shot in our Gurugram studio',
    sections: [
    {
        "heading": "Fit and fabric",
        "paragraphs": [
            "Front, side and back views show the fit. Close-ups capture weave, stitching and finishing."
        ]
    },
    {
        "heading": "Campaign images",
        "paragraphs": [
            "We plan looks, casting and styling around your collection. Add short clips to show how garments move."
        ]
    },
    {
        "heading": "Planning the shoot",
        "paragraphs": [
            "Send the number of looks, sample sizes, references and launch date. We confirm the schedule before you ship or deliver the collection."
        ]
    }
],
    faqs: [
      {
        q: 'Can garments be photographed without models?',
        a: 'Yes. Flat, hanging and ghost-style presentations can be planned alongside worn looks, depending on how your store presents clothing.',
      },
      {
        q: 'Do you help with casting and styling?',
        a: 'Casting and styling direction are planned with you around the brand look: who models the range, how pieces combine and how each look should feel.',
      },
      {
        q: 'Can one shoot cover listings, lookbook and social?',
        a: 'Yes. We plan one session to cover clean listing frames, complete looks and campaign-ready images so the whole launch looks consistent.',
      },
    ],
    relatedSubIds: ['fashion-photography', 'model-photography'],
  },
  {
    slug: 'idol-religious-product-photography-gurugram',
    path: '/idol-religious-product-photography-gurugram/',
    title: 'Idol & Religious Product Photography | Gurugram',
    description:
      'Idol and religious product photography in Gurugram for listings and catalogues: respectful studio shots of idols, pooja items and festive ranges.',
    h1: 'Idol & Religious Product Photography in Gurugram',
    intro: ["Our Gurugram studio photographs idols, devotional gifts and pooja accessories.","Tell us about any handling or display requirements before the shoot."],
    imageAlt: 'Styled religious product photograph prepared for a catalogue shoot in Gurugram',
    sections: [
    {
        "heading": "Details and proportions",
        "paragraphs": [
            "Front and angled views show the form. Close-ups capture carving, paint, metalwork and surface finish."
        ]
    },
    {
        "heading": "Presentation",
        "paragraphs": [
            "Choose a plain background or a styled setting. We agree on positioning and props before arranging each piece."
        ]
    },
    {
        "heading": "Fragile items",
        "paragraphs": [
            "Confirm packing and return arrangements before dispatch. You can also deliver delicate pieces to the studio in person."
        ]
    }
],
    faqs: [
      {
        q: 'Can idols be photographed for festive campaigns?',
        a: 'Yes. Festive and home-altar styled scenes can be planned around your products, with clean standalone listing images included in the same set.',
      },
      {
        q: 'Which sizes and materials do you photograph?',
        a: 'Ranges across sizes, finishes and materials — metal, resin, wood and stone-look — can be photographed in one consistent plan.',
      },
      {
        q: 'How are delicate pieces handled?',
        a: 'Pieces are handled carefully, presented on clean surfaces and photographed with the handling instructions from your brief followed exactly.',
      },
    ],
    relatedSubIds: ['idol-religious-photography', 'product-photography'],
  },
  {
    slug: 'marketplace-photography-delhi-ncr',
    path: '/marketplace-photography-delhi-ncr/',
    title: 'Marketplace Photography Amazon Flipkart | Delhi NCR',
    description:
      'Marketplace photography for Amazon, Flipkart and Shopify sellers in Delhi NCR and across India — listing-ready sets shot in Gurugram.',
    h1: 'Marketplace Photography for Amazon, Flipkart & Shopify Sellers',
    intro: ["Get product images for Amazon, Flipkart and Shopify from one shoot.","Share the target marketplaces and category for each SKU."],
    imageAlt: 'Marketplace listing photographs being prepared for Amazon, Flipkart and Shopify sellers',
    sections: [
    {
        "heading": "Main and supporting images",
        "paragraphs": [
            "We plan the main image for each listing, then add angles, size references and close-ups to answer buying questions."
        ]
    },
    {
        "heading": "Platform variations",
        "paragraphs": [
            "We adapt crops, backgrounds and export sizes for each destination and organise files by product and channel."
        ]
    },
    {
        "heading": "Remote approval",
        "paragraphs": [
            "Courier samples to our Gurugram studio. Review previews online before we prepare the final listing files."
        ]
    }
],
    faqs: [
      {
        q: 'Can one set of photographs be used on Amazon, Flipkart and Shopify?',
        a: 'Yes. We prepare a master set from one shoot and export the sizes and crops each storefront needs, so the product looks consistent everywhere.',
      },
      {
        q: 'Do you include infographic-style feature images?',
        a: 'Yes. Feature callouts, size comparisons and detail frames can be prepared from the same shoot to support your listing copy.',
      },
      {
        q: 'Where do I ship products for a marketplace shoot?',
        a: 'To our studio in Sector 34, Gurugram. We confirm receipt, shoot to your brief, share watermarked previews for approval, then deliver finals by secure link.',
      },
    ],
    relatedSubIds: ['marketplace-photography', 'product-listing'],
  },
];

/** The three primary landing pages linked from every service page. */
export const PRIMARY_LANDING_SLUGS = [
  'product-photography-gurugram',
  'ecommerce-photography-delhi-ncr',
  'fashion-photographer-gurgaon',
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((page) => page.slug === slug);
}

export function landingHref(slug: string): string {
  return getLandingPage(slug)?.path ?? `/${slug}/`;
}
