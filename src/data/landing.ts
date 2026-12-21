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
    intro: [
      'PhotoStreets is a product photography studio in Gurugram shooting for brands that sell online and in print. We photograph watches, footwear, apparel accessories, home goods and packaged products on clean backgrounds, in styled scenes and in close-up detail, so your listings show exactly what a customer receives. Every shoot is planned around where the images will work: marketplace main images, product pages, campaign creative, lookbooks or packaging.',
      'You do not need to be in Gurugram to work with us. Brands across India ship their products to our Gurugram studio, we shoot to an agreed brief, and you review watermarked previews before approving finals. Edited high-resolution files are then delivered by secure link, organised by product and ready to upload. That ship-in workflow means a seller in any city gets the same studio lighting, colour consistency and retouching standard across a whole catalogue.',
    ],
    imageAlt: 'Minimal watch product photograph shot in our Gurugram studio, showing the dial and strap in detail',
    sections: [
      {
        heading: 'E-commerce product photography in Gurugram',
        paragraphs: [
          'Marketplace and web store listings live or die on the first image. We plan each product photography session around the main listing frame first — clean background, true colour, the product large in frame — and then cover the supporting angles shoppers expect: sides, back, scale cues, textures and what is inside the pack. Sellers relaunching a catalogue get one consistent look across every SKU, which makes a storefront feel established rather than assembled.',
          'Because the studio is in Gurugram, Delhi NCR brands can also drop products in person and attend a shoot when that suits them. Remote brands simply ship products in, approve previews online and receive files without travelling. Both routes end with the same edited set: consistent backgrounds, matched colour across the range and file names that slot straight into a catalogue or listing manager.',
        ],
      },
      {
        heading: 'What a product shoot includes',
        paragraphs: [
          'A typical shoot covers straight-to-camera product photographs on plain or coloured backgrounds, styled photographs for campaigns and social, and close-up detail frames for materials, closures and labels. Where products are used rather than just displayed — worn, held, opened or switched on — we plan in-use and lifestyle frames alongside the clean set. Short product films and reels can be shot in the same session so stills and moving images share lighting and styling.',
          'Editing is part of the service, not an afterthought. Backgrounds are cleaned, dust and reflections removed, colour matched across the range and skin or metal tones kept natural. Files are delivered sized for web listings as well as in high resolution for print and campaigns, with watermarked previews first so you approve the look before finals are prepared.',
        ],
      },
      {
        heading: 'Shipping products to our Gurugram studio',
        paragraphs: [
          'Most product photography clients work with us by post. Pack the products securely, tell us the shot list and styling direction, and send them to our studio address in Sector 34, Gurugram. We confirm receipt, shoot to the brief and share watermarked previews for your review. Payment and approval happen before finals, and finished files are sent back by secure link — there is no need to return the products unless you want them back.',
          'If anything about a product needs explaining — how it opens, what pairs with it, which side must lead — a short note with the shipment covers it. Fragile, delicate or high-value items are handled carefully throughout, and awkward shapes are planned into the shot list before the camera starts rather than discovered mid-shoot.',
        ],
      },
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
    intro: [
      'Sellers across Delhi NCR — Delhi, Noida, Gurugram, Faridabad and Ghaziabad — need photographs that work as hard as their ads. PhotoStreets shoots e-commerce photography in Gurugram for marketplaces, brand websites and quick-commerce listings: clean main images, supporting angles, scale and detail frames, and lifestyle shots that show products in use. One shoot can cover a full catalogue, so every listing shares the same background, colour and finish.',
      'If your store already has images but they are inconsistent — mixed lighting, phone snapshots beside studio shots, colours that differ from the product — a reshoot with one standard fixes the whole storefront at once. Tell us which marketplaces you sell on and we will plan frame sizes, backgrounds and file naming around those listings, then deliver a set your catalogue manager can upload without renaming or resizing surprises.',
    ],
    imageAlt: 'E-commerce product and checkout photography prepared for a Delhi NCR seller catalogue',
    sections: [
      {
        heading: 'Listing photography for Delhi NCR stores',
        paragraphs: [
          'Online shoppers decide from the first image, then verify with the rest. Our e-commerce photography pairs a clean, bright main image with honest supporting frames: the product from every side, close-ups of materials and labels, size comparison, and what arrives in the box. That sequence answers the questions shoppers would otherwise ask in messages, and it keeps returns down because the product looks exactly as delivered.',
          'For Delhi NCR stores we can shoot in the studio in Gurugram or plan around products shipped from anywhere in the region. Shoot planning starts from your catalogue: which SKUs lead, which need detail work, and which benefit from lifestyle context. The result is a set that can be dropped into Amazon, Flipkart, Meesho or your own Shopify store without further editing.',
        ],
      },
      {
        heading: 'Catalogue consistency across a whole range',
        paragraphs: [
          'The biggest gain from a studio e-commerce shoot is consistency. One lighting setup, one background treatment and one editing standard across every product means a shopper scrolling your store sees one brand, not twenty different photographs. Colours stay true between similar products, shadows fall the same way, and white backgrounds stay the same shade of white from the first listing to the last.',
          'We organise final files by product and angle, with web-sized versions for immediate upload and high-resolution masters kept for campaigns and print. If you add new products later, the same setup can be repeated so new listings match the ones already live.',
        ],
      },
      {
        heading: 'Shipping products in from across Delhi NCR',
        paragraphs: [
          'Noida, Delhi, Faridabad and Ghaziabad sellers ship products to our Gurugram studio by courier, or drop them in person if that is easier. We confirm receipt, shoot to the agreed brief and send watermarked previews for approval. Payment follows approval, and finished files arrive by secure link, ready for your listings — the products themselves only travel back if you ask us to return them.',
        ],
      },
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
    intro: [
      'PhotoStreets works as a fashion photographer in Gurugram (Gurgaon) for labels launching ranges, refreshing lookbooks and rebuilding e-commerce catalogues. We photograph clothing, footwear and accessories worn, styled and lit to show fit, drape, fabric and detail — flat frames for listings, worn looks for campaigns and editorial sets for lookbooks and social. Styling direction, casting and shot planning are agreed before the shoot so every frame has a job.',
      'Fashion images have to sell the garment and the feeling at once. That means directing models so clothes hang naturally, catching fabric texture in close-up, and keeping colour consistent between the product page, the lookbook and the campaign. Whether the range is shipped to our Gurugram studio or delivered in person by a Delhi NCR label, the workflow is the same: brief, shoot, watermarked previews, approval, then final edited files by secure link.',
    ],
    imageAlt: 'Fashion editorial photograph of styled sneakers shot in our Gurugram studio',
    sections: [
      {
        heading: 'Fashion photography in Gurugram for labels and stores',
        paragraphs: [
          'A fashion photograph needs to answer fit questions before fabric questions. We shoot garments from angles that show how they fall, where they sit and how pieces combine as complete outfits, then add close-ups of stitching, prints and hardware. Footwear and accessories get the same treatment: worn, carried and detail frames that make a listing feel real rather than rendered.',
          'Delhi NCR labels can attend shoots at our Gurugram studio or ship ranges in from Delhi, Noida or anywhere in India for the same workflow. Lookbook, e-commerce and campaign frames can be planned into one session so a new range launches with a complete, consistent image set instead of three different-looking ones.',
        ],
      },
      {
        heading: 'Lookbooks, e-commerce and campaign sets',
        paragraphs: [
          'Different channels need different frames, and we plan for all of them in one shoot plan. E-commerce sets lead with clean full-length and detail images. Lookbooks sequence complete looks with consistent casting and styling. Campaign and social frames leave room for text and carry the mood of the collection. Editing keeps skin tones natural and garment colour true across every channel.',
          'Model casting is planned around the brand look — age, presentation and styling — and direction on set keeps poses natural so clothes stay the subject. Preview galleries are shared watermarked first, so fits, crops and styling can be corrected before final files are prepared.',
        ],
      },
      {
        heading: 'Working with our Gurugram fashion studio',
        paragraphs: [
          'Send the range with a shot list — or work with us to build one — and we will confirm receipt, plan styling and shoot to the brief. Garments arrive pressed or ready to steam in most cases, and we handle steaming and presentation on set where needed. After approval of previews, final edited files are delivered by secure link, organised by look and outfit, ready for your store, lookbook or campaign.',
        ],
      },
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
    intro: [
      'Makers and sellers of idols and religious products need photographs that are both clear for listings and respectful in presentation. PhotoStreets photographs idols, statues, framed deities, pooja items and festive products in our Gurugram studio — on clean backgrounds for e-commerce and in styled festive scenes for campaigns and catalogues. Carving, finish, adornments and size are shown honestly, with careful handling throughout.',
      'Ranges arrive by courier from across India or in person from Delhi NCR sellers and artisans. We plan the set around materials and sizes — metal, resin, wood, stone-look finishes — confirm receipt, shoot to the brief and share watermarked previews for approval. Final files are delivered by secure link, organised by idol and design, ready for marketplace listings, wholesale catalogues and festive campaigns.',
    ],
    imageAlt: 'Styled religious product photograph prepared for a catalogue shoot in Gurugram',
    sections: [
      {
        heading: 'Idol photography for listings and catalogues in Gurugram',
        paragraphs: [
          'An idol listing has to show the carving, the face, the finish and the scale — without losing the reverence buyers expect. We photograph each piece straight-on and from supporting angles, add close-ups of detail work and adornments, and keep lighting even so gold, copper and painted finishes read true. Clean backgrounds keep the focus on the product for marketplace main images.',
          'For festive seasons, styled scenes place idols in home-altar contexts with flowers, lamps and fabrics, planned so the product stays the subject. Consistent presentation across sizes and designs helps buyers compare a range and helps your catalogue feel like one collection rather than separate photographs.',
        ],
      },
      {
        heading: 'Respectful handling and presentation',
        paragraphs: [
          'Religious products are handled carefully and presented with respect throughout the shoot — clean hands and surfaces, no casual props against the piece, and styling chosen to suit the occasion rather than distract from it. If a piece should never be placed on the floor, never paired with certain items, or photographed only in specific settings, tell us in the brief and the shoot follows it exactly.',
          'Photographs are reviewed as previews before finals, so framing, backdrop and styling can be adjusted to your satisfaction. That review step matters for this category: the same idol can look like a catalogue photograph or a devotional image depending on presentation, and the preview stage is where that choice is confirmed.',
        ],
      },
      {
        heading: 'Shipping idols and pooja products to the studio',
        paragraphs: [
          'Pack idols and products securely and ship them to our Gurugram studio with a note covering sizes, materials, any handling instructions and the shot list you need. We confirm receipt, shoot to the brief, and share watermarked previews. After approval and payment, final edited files arrive by secure link. Products are returned only if you ask us to send them back; many sellers keep stock with the flow of orders instead.',
        ],
      },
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
    intro: [
      'Marketplace photography is its own discipline: the main image must convince in a search result, and the supporting images must answer every doubt before checkout. PhotoStreets prepares listing-ready sets for Amazon, Flipkart and Shopify sellers from our Gurugram studio — clean main images, alternate angles, detail and scale frames, infographic-style feature images and lifestyle shots, all from one consistent shoot.',
      'Sellers in Delhi NCR can drop products at the studio or ship them in, and sellers anywhere in India use the same ship-in workflow: send the catalogue, we shoot to the brief, you approve watermarked previews, and final files arrive by secure link named and sized for your uploads. One set can serve several storefronts, so the same product looks identical on every marketplace you sell on.',
    ],
    imageAlt: 'Marketplace listing photographs being prepared for Amazon, Flipkart and Shopify sellers',
    sections: [
      {
        heading: 'Amazon and Flipkart listing photography from Delhi NCR',
        paragraphs: [
          'Each marketplace reads differently, but the fundamentals are shared: a bright main image with the product large and unobstructed, honest supporting angles, and detail frames that match the copy in your bullets. We plan sets around how shoppers actually use the listing — front, back, size relative to everyday objects, materials in close-up, and the full contents of the pack.',
          'Feature callouts and infographic-style frames are prepared from the same shoot, so claims in your listing copy have matching visuals. Consistency matters when the same catalogue appears on Amazon and Flipkart: one photographic standard across both stores keeps reviews about the product, not about mismatched images.',
        ],
      },
      {
        heading: 'One shoot for Amazon, Flipkart and Shopify',
        paragraphs: [
          'A single session can produce the full set each storefront needs: clean main images for marketplaces, wider lifestyle frames for your own Shopify product pages, and campaign crops for ads and social. Files are delivered organised by product with web-sized versions for immediate upload and high-resolution masters for print and campaigns.',
          'When new SKUs join the range, the same lighting, background and naming setup can be repeated so new listings match the ones already live. That repeatability is what turns a one-off shoot into catalogue infrastructure for a growing seller.',
        ],
      },
      {
        heading: 'Ship-in workflow for marketplace sellers',
        paragraphs: [
          'Pack the catalogue, include the shot list and any marketplace notes, and ship to our Gurugram studio. We confirm receipt, shoot to the brief and share watermarked previews for approval before finals are prepared. Payment follows approval, and finished files are delivered by secure link — sized, named and ready to upload to your seller panel.',
        ],
      },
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
