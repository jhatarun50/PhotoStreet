// Services taxonomy (Part 11A): four categories, each with published
// sub-services. This file is the single source for service routes, the
// mega-menu, footer, enquiry options, schema and service pages — change
// copy here only. Draft copy is generic and factual (no prices, claims
// or figures); the owner edits it later.


export interface SubService {
  id: string;
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  faq: { q: string; a: string }[];
  regionNote?: string;
  related: string[];
  published: true;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  outcome: string;
  tint: string;
  subs: SubService[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'photography-videography',
    slug: 'photography-videography',
    title: 'Photography & Videography',
    outcome: 'Product & lifestyle visuals that sell.',
    tint: '#FFB347',
    subs: [
      {
        id: 'product-photography',
        slug: 'product-photography',
        title: 'Product Photography',
        summary: 'Clean, considered photographs of your products, shot for listings, campaigns and storefronts.',
        deliverables: [
          'Studio product photographs on clean backgrounds',
          'Styled product photographs for campaigns and listings',
          'Detail and texture photographs showing materials clearly',
          'Edited files organised for web and print use',
          'Consistent colour and background across a range',
          'Files named clearly for your catalogue',
          'Reels production',
        ],
        idealFor: 'Brands selling physical products online or in print',
        faq: [
          { q: 'What backgrounds can products be photographed on?', a: 'Plain, coloured or styled backgrounds, planned around where the images will appear.' },
          { q: 'Do you photograph products on models as well?', a: 'Yes — model and lifestyle photographs can be planned alongside standalone product frames.' },
        ],
        related: ['lifestyle-photography', 'product-videography'],
        published: true,
      },
      {
        id: 'fashion-photography',
        slug: 'fashion-photography',
        title: 'Fashion Photography',
        summary: 'Photographs of clothing and accessories worn, styled and lit to show fit and fabric.',
        deliverables: [
          'Worn looks photographed from considered angles',
          'Fabric, stitch and detail close-ups',
          'Styled combinations showing complete outfits',
          'Edited images with consistent skin and colour',
          'Frames prepared for lookbooks, listings and social',
          'A clear shot plan agreed before the shoot',
        ],
        idealFor: 'Fashion labels presenting new ranges and lookbooks',
        faq: [
          { q: 'Can garments be photographed without models?', a: 'Yes — flat and ghost-style presentations can be arranged alongside worn looks.' },
          { q: 'Can styling be included in the shoot?', a: 'Styling direction can cover garment choices, accessories and how pieces are combined.' },
        ],
        related: ['model-photography', 'lifestyle-photography'],
        published: true,
      },
      {
        id: 'model-photography',
        slug: 'model-photography',
        title: 'Model Photography',
        summary: 'Portraits and worn-product photographs with models cast and directed for your brand.',
        deliverables: [
          'Model casting planned around the brand look',
          'Directed poses that keep garments and products clear',
          'Portraits for campaigns, profiles and lookbooks',
          'Edited frames with natural, consistent retouching',
          'Usage-ready files organised by look and outfit',
          'Guidance on expressions and presentation throughout',
        ],
        idealFor: 'Brands that show products worn, held or carried',
        faq: [
          { q: 'Who arranges the models?', a: 'Casting is planned with you around age, look and the presentation the brand needs.' },
          { q: 'Can the same models appear across a range?', a: 'Yes — casting can stay consistent across looks within a shoot plan.' },
        ],
        related: ['fashion-photography', 'product-photography'],
        published: true,
      },
      {
        id: 'lifestyle-photography',
        slug: 'lifestyle-photography',
        title: 'Lifestyle Photography',
        summary: 'Products photographed in real settings, showing everyday use, scale and context naturally.',
        deliverables: [
          'Products in homes, workplaces and outdoor settings',
          'Candid-style frames showing natural everyday use',
          'Scenes planned around scale, light and props',
          'Edited images matched across a full set',
          'Frames sized for web, social and print',
          'Location and prop planning before the shoot',
        ],
        idealFor: 'Brands explaining use, scale or a way of living',
        faq: [
          { q: 'Where can lifestyle photographs be shot?', a: 'In homes, studios, workplaces or outdoor locations, planned around the scene needed.' },
          { q: 'Are props included in lifestyle shoots?', a: 'Props can be planned and sourced around the setting each photograph needs to show.' },
        ],
        related: ['product-photography', 'fashion-photography'],
        published: true,
      },
      {
        id: '360-photography',
        slug: '360-photography',
        title: '360° Photography',
        summary: 'Rotating product views that let shoppers turn an item around and inspect every side.',
        deliverables: [
          'Turntable views covering the front, sides and back',
          'Consistent lighting through the full rotation',
          'Detail frames for closures, seams and labels',
          'Clean presentation suitable for product listings',
          'Files organised in sequence for your store',
          'Guidance on where rotating views work best',
        ],
        idealFor: 'Online sellers whose products have detail on every side',
        faq: [
          { q: 'What does a rotating product view show?', a: 'The product from all around, so shoppers can inspect shape and detail before buying.' },
          { q: 'Which products suit rotating views?', a: 'Items with detail, features or labelling on several sides tend to benefit most.' },
        ],
        related: ['product-photography', 'product-videography'],
        published: true,
      },
      {
        id: 'product-videography',
        slug: 'product-videography',
        title: 'Product Videography',
        summary: 'Short moving pictures of products in use, showing texture, movement and detail in motion.',
        deliverables: [
          'Short product films for listings and campaigns',
          'Close-up movement showing texture and finish',
          'In-use demonstrations of how a product works',
          'Edited clips ready for web and social placement',
          'Captions-friendly framing kept clean and clear',
          'Shot planning around the features to show',
        ],
        idealFor: 'Brands presenting products that move, open or demonstrate',
        faq: [
          { q: 'Where can product films be used?', a: 'On product pages, marketplace listings, social posts and campaign screens.' },
          { q: 'Can still photographs and film be shot together?', a: 'Yes — a combined plan can cover photographs and moving frames in one session.' },
        ],
        related: ['product-photography', '360-photography'],
        published: true,
      },
      {
        id: 'food-photography',
        slug: 'food-photography',
        title: 'Food Photography',
        summary: 'Appetising photographs of dishes, packaged food and beverages, shot for menus, delivery listings and brands.',
        deliverables: [
          'Styled dish photographs showing texture and freshness',
          'Packaging photographs for retail and delivery listings',
          'Close-up frames of ingredients, portions and plating',
          'Consistent styling across a full menu or range',
          'Edited files sized for menus, apps and print',
          'Shoot planning around serving and presentation',
        ],
        idealFor: 'Restaurants, cloud kitchens and food brands selling products',
        faq: [
          { q: 'Can dishes be photographed as they are served?', a: 'Yes — dishes are styled and photographed as presented to customers, with close-ups where detail matters.' },
          { q: 'Are packaged food products photographed too?', a: 'Yes — packs, jars and prepared items can be photographed alone or in styled scenes.' },
        ],
        related: ['product-photography', 'lifestyle-photography'],
        published: true,
      },
      {
        id: 'cosmetic-beauty-photography',
        slug: 'cosmetic-beauty-photography',
        title: 'Cosmetic & Beauty Photography',
        summary: 'Clean photographs of cosmetics, skincare and beauty products, showing texture, shades and packaging clearly.',
        deliverables: [
          'Product photographs showing jars, tubes and applicators clearly',
          'Texture and shade close-ups of creams, liquids and colour products',
          'Styled compositions matched to brand packaging',
          'Consistent colour across shades and a full range',
          'Edited files for listings, e-commerce and social',
          'Careful handling planned for delicate and glass packaging',
        ],
        idealFor: 'Beauty labels presenting creams, colour and skincare ranges',
        faq: [
          { q: 'Can shades and textures be shown accurately?', a: 'Lighting and editing are planned so colours and textures read true across the range.' },
          { q: 'Are products photographed with models as well?', a: 'Yes — worn and applied looks can be planned alongside standalone product frames.' },
        ],
        related: ['product-photography', 'model-photography'],
        published: true,
      },
      {
        id: 'jewellery-photography',
        slug: 'jewellery-photography',
        title: 'Jewellery Photography',
        summary: 'Detailed photographs of jewellery pieces, showing stones, settings and finish with care and precision.',
        deliverables: [
          'Close-up photographs showing stones, settings and engraving',
          'Pieces photographed on stands, hands and styled surfaces',
          'Consistent sparkle and metal colour across a collection',
          'Detail frames capturing clasps, chains and textures',
          'Edited files organised by piece and design',
          'Gentle handling planned for delicate items',
        ],
        idealFor: 'Jewellers presenting pieces for listings and lookbooks',
        faq: [
          { q: 'Can very small pieces be photographed clearly?', a: 'Yes — close-up framing is planned around each piece so detail stays sharp and readable.' },
          { q: 'Are pieces photographed on people too?', a: 'Yes — worn photographs can show scale and fit alongside standalone piece photographs.' },
        ],
        related: ['product-photography', 'fashion-photography'],
        published: true,
      },
      {
        id: 'idol-religious-photography',
        slug: 'idol-religious-photography',
        title: 'Idol & Religious Product Photography',
        summary: 'Respectful photographs of idols and religious products for listings, catalogues and festive campaigns.',
        deliverables: [
          'Idol photographs on clean and festive backgrounds',
          'Detail frames showing carving, finish and adornments',
          'Styled scenes for festivals and home altars',
          'Consistent presentation across sizes and designs',
          'Edited files organised by idol and material',
          'Careful, respectful handling throughout the shoot',
        ],
        idealFor: 'Makers and sellers of idols and pooja products',
        faq: [
          { q: 'Can idols be photographed in festive settings?', a: 'Yes — scenes can be styled for festivals and home use while keeping the product clear.' },
          { q: 'Are different sizes and materials covered?', a: 'Yes — ranges across sizes, finishes and materials can be photographed in one plan.' },
        ],
        related: ['product-photography', '360-photography'],
        published: true,
      },
      {
        id: 'marketplace-photography',
        slug: 'marketplace-photography',
        title: 'Marketplace Photography',
        summary: 'Listing-ready photographs prepared for Amazon, Flipkart and Shopify storefronts from one shoot.',
        deliverables: [
          'Main images on clean backgrounds for product listings',
          'Alternate angles showing scale, details and contents',
          'Infographic-style frames highlighting key product features',
          'Consistent sets across a full catalogue and range',
          'Files prepared and named for your store uploads',
          'Guidance on image requirements for each marketplace',
        ],
        idealFor: 'Sellers keeping several storefronts looking consistent',
        faq: [
          { q: 'Can one shoot cover several marketplaces?', a: 'Yes — a single set can be prepared to suit Amazon, Flipkart and Shopify listings.' },
          { q: 'Are lifestyle images included for listings?', a: 'Yes — in-use and styled frames can sit alongside clean main listing images.' },
        ],
        regionNote: 'India & global storefronts',
        related: ['product-photography', 'lifestyle-photography'],
        published: true,
      },
    ],
  },
  {
    id: 'ecommerce-solutions',
    slug: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    outcome: 'Marketplaces managed to grow sales.',
    tint: '#FF6B4A',
    subs: [
      {
        id: 'amazon-management',
        slug: 'amazon-management',
        title: 'Amazon Management',
        summary: 'Day-to-day care of your marketplace store, from listings and pricing to seller health.',
        deliverables: [
          'Seller account upkeep and policy awareness',
          'Listing creation, editing and correction',
          'Pricing and offer updates as they change',
          'Order, returns and buyer-message handling',
          'Promotions prepared and scheduled in advance',
          'Regular reviews of listings and account health',
        ],
        idealFor: 'Sellers wanting their store watched and maintained',
        faq: [
          { q: 'What does daily store care cover?', a: 'Listings, offers, messages and account health are checked and handled as they arise.' },
          { q: 'Can listings be improved as well as maintained?', a: 'Yes — titles, images and details can be revised alongside routine upkeep.' },
        ],
        regionNote: 'India & global marketplaces',
        related: ['product-listing', 'catalog-management'],
        published: true,
      },
      {
        id: 'flipkart-management',
        slug: 'flipkart-management',
        title: 'Flipkart Management',
        summary: 'Care of your Flipkart seller store, covering listings, offers, orders and account health.',
        deliverables: [
          'Seller account upkeep and policy awareness',
          'Listings created, edited and corrected carefully',
          'Pricing and offers updated as they change',
          'Orders, returns and buyer messages handled',
          'Promotions prepared and scheduled in advance',
          'Listings and account health reviewed regularly',
        ],
        idealFor: 'Sellers presenting a full range on Flipkart',
        faq: [
          { q: 'Are Flipkart listings handled end to end?', a: 'Creation, corrections and routine updates are covered, subject to marketplace policy.' },
          { q: 'What happens when policies change?', a: 'Listings and practices are reviewed against current marketplace requirements.' },
        ],
        regionNote: 'Indian marketplaces',
        related: ['product-listing', 'marketplace-optimization'],
        published: true,
      },
      {
        id: 'meesho-management',
        slug: 'meesho-management',
        title: 'Meesho Management',
        summary: 'Care of your Meesho seller store, covering listings, pricing, orders and buyer messages.',
        deliverables: [
          'Seller account upkeep and policy awareness',
          'Listings created, edited and corrected carefully',
          'Pricing and offers updated as they change',
          'Orders, returns and buyer messages handled',
          'Promotions prepared and scheduled in advance',
          'Listings and account health reviewed regularly',
        ],
        idealFor: 'Brands selling through Meesho who need store care',
        faq: [
          { q: 'Are Meesho listings handled end to end?', a: 'Creation, corrections and routine updates are covered, subject to marketplace policy.' },
          { q: 'Can pricing be adjusted across a range?', a: 'Yes — pricing and offers can be updated across the range as needed.' },
        ],
        regionNote: 'Indian marketplaces',
        related: ['catalog-management', 'product-listing'],
        published: true,
      },
      {
        id: 'product-listing',
        slug: 'product-listing',
        title: 'Product Listing',
        summary: 'Complete, accurate listings that present each product clearly for shoppers comparing options.',
        deliverables: [
          'Titles written around what shoppers search for',
          'Bullet details covering features, materials and care',
          'Photographs and documents arranged per listing',
          'Pricing, variants and stock fields entered carefully',
          'Descriptions checked for accuracy and completeness',
          'Listings reviewed and corrected after publishing',
        ],
        idealFor: 'Catalogues to launch, expand or tidy up',
        faq: [
          { q: 'Can existing listings be improved?', a: 'Yes — titles, details and images can be revised without rebuilding everything.' },
          { q: 'What information is needed per product?', a: 'Photographs, specifications, pricing and variant details are enough to build a listing.' },
        ],
        related: ['catalog-management', 'amazon-management'],
        published: true,
      },
      {
        id: 'catalog-management',
        slug: 'catalog-management',
        title: 'Catalog Management',
        summary: 'Organisation of a full product range so every item is listed, accurate and easy to find.',
        deliverables: [
          'Range audited for gaps, errors and duplicates',
          'Categories and variants structured consistently',
          'Images and details matched to the correct items',
          'Pricing fields kept consistent across the range',
          'New products added in an organised way',
          'Healthy listings reviewed on a regular rhythm',
        ],
        idealFor: 'Large ranges spread across listings and catalogues',
        faq: [
          { q: 'Can a messy catalogue be reorganised?', a: 'Yes — items can be audited, corrected and structured into a cleaner range.' },
          { q: 'Does catalogue care cover new products?', a: 'New items can be added in the same structure as the existing range.' },
        ],
        related: ['product-listing', 'marketplace-optimization'],
        published: true,
      },
      {
        id: 'marketplace-optimization',
        slug: 'marketplace-optimization',
        title: 'Marketplace Optimization',
        summary: 'Review and refinement of marketplace presence so listings stay accurate, clear and competitive.',
        deliverables: [
          'Listing audits against marketplace requirements',
          'Titles and details refined for clarity',
          'Image and content gaps identified and filled',
          'Pricing presentation reviewed across the range',
          'Promotional opportunities prepared in advance',
          'Ongoing checks as marketplace policies evolve',
        ],
        idealFor: 'Established sellers refreshing an existing store presence',
        faq: [
          { q: 'How is a store reviewed?', a: 'Listings, images, pricing and account health are checked against current requirements.' },
          { q: 'Does optimisation cover advertising?', a: 'The focus here is listings and presentation; advertising sits under Digital Marketing.' },
        ],
        related: ['catalog-management', 'digital-marketing'],
        published: true,
      },
    ],
  },
  {
    id: 'creative-branding',
    slug: 'creative-branding',
    title: 'Creative & Branding',
    outcome: 'Creative that makes brands recognisable.',
    tint: '#A78BFA',
    subs: [
      {
        id: 'graphic-designing',
        slug: 'graphic-designing',
        title: 'Graphic Designing',
        summary: 'Designed artwork for print, screens and social, planned around a clear brand look.',
        deliverables: [
          'Artwork for social, web and print placements',
          'Layouts balanced for type, image and space',
          'Files prepared for screen and print use',
          'Brand colours and type applied consistently',
          'Revisions shaped around clear feedback rounds',
          'Organised source files handed over at the end',
        ],
        idealFor: 'Brands needing fresh artwork across many channels',
        faq: [
          { q: 'What sizes can artwork be prepared in?', a: 'Formats are prepared for the placements planned, from screens to print.' },
          { q: 'Are source files included?', a: 'Editable source files can be organised and handed over with final artwork.' },
        ],
        related: ['social-media-creatives', 'brand-identity'],
        published: true,
      },
      {
        id: 'brand-identity',
        slug: 'brand-identity',
        title: 'Brand Identity',
        summary: 'The visual foundations of a brand — presentation, colours, type and graphic character.',
        deliverables: [
          'Identity direction explored around the brand idea',
          'Logo forms refined for everyday use',
          'Colour and type palettes chosen with purpose',
          'Graphic elements that carry across materials',
          'Guidelines covering everyday brand presentation',
          'Identity files prepared for web and print',
        ],
        idealFor: 'New brands and businesses refreshing how they look',
        faq: [
          { q: 'Does identity work include naming?', a: 'Naming can be explored alongside the visual identity, or handled separately.' },
          { q: 'How is the identity presented?', a: 'Directions are presented for review before one route is refined and finalised.' },
        ],
        related: ['graphic-designing', 'product-infographics'],
        published: true,
      },
      {
        id: 'a-plus-content',
        slug: 'a-plus-content',
        title: 'A+ Content',
        summary: 'Enhanced product content blocks that present features, comparisons and stories more fully.',
        deliverables: [
          'Feature blocks presenting key product benefits',
          'Comparison presentations against alternatives',
          'Imagery planned to support each message',
          'Text written plainly around shopper questions',
          'Layouts matched to marketplace content spaces',
          'Content refreshed as ranges and offers change',
        ],
        idealFor: 'Marketplace sellers presenting products in more detail',
        faq: [
          { q: 'Where can enhanced content appear?', a: 'In enhanced content spaces on marketplace product pages, where available.' },
          { q: 'Does enhanced content replace standard listings?', a: 'No — it sits alongside the standard listing details and photographs.' },
        ],
        related: ['product-infographics', 'graphic-designing'],
        published: true,
      },
      {
        id: 'social-media-creatives',
        slug: 'social-media-creatives',
        title: 'Social Media Creatives',
        summary: 'Scroll-ready artwork for social posts, stories and campaigns, made to suit each platform.',
        deliverables: [
          'Post and story artwork in platform formats',
          'Campaign artwork tied to a clear theme',
          'Product-led frames using brand photography',
          'Type treatments that stay readable at small sizes',
          'Artwork refreshed as themes and offers change',
          'Files organised by campaign and placement',
        ],
        idealFor: 'Brands posting regularly who need a steady artwork supply',
        faq: [
          { q: 'Can artwork follow an existing brand style?', a: 'Yes — layouts can follow current brand colours, type and photography.' },
          { q: 'Are captions part of creative work?', a: 'Artwork focuses on visuals; Social Media Management covers words and posting.' },
        ],
        related: ['graphic-designing', 'social-media-management'],
        published: true,
      },
      {
        id: 'product-infographics',
        slug: 'product-infographics',
        title: 'Product Infographics',
        summary: 'Visual explanations of products covering dimensions, features and use in simple, clear panels.',
        deliverables: [
          'Feature panels explaining how a product helps',
          'Dimension diagrams for size and fit guidance',
          'Step panels showing simple use instructions',
          'Materials and care explained visually',
          'Consistent layout across a product range',
          'Panels prepared for listings and packaging use',
        ],
        idealFor: 'Products needing explanation beyond a photograph',
        faq: [
          { q: 'What information suits infographic panels?', a: 'Sizes, features, materials and simple steps are presented clearly in panels.' },
          { q: 'Can panels match existing photography?', a: 'Yes — panels can use brand photographs alongside diagrams and labels.' },
        ],
        related: ['a-plus-content', 'product-photography'],
        published: true,
      },
    ],
  },
  {
    id: 'digital-solutions',
    slug: 'digital-solutions',
    title: 'Digital Solutions',
    outcome: 'Websites and growth that get found.',
    tint: '#5B8CFF',
    subs: [
      {
        id: 'website-development',
        slug: 'website-development',
        title: 'Website Development',
        summary: 'Business websites planned, designed and built to present a brand and invite enquiries.',
        deliverables: [
          'Page planning around services and enquiries',
          'Design matched to brand colours and voice',
          'Mobile-friendly layouts for phones and desktops',
          'Contact and enquiry paths kept simple',
          'Pages tested across browsers and screen sizes',
          'Handover guidance for everyday updates',
          'WCAG 2.2 AA builds',
          'Core Web Vitals',
          'GDPR-ready',
        ],
        idealFor: 'Businesses needing a credible presence online',
        faq: [
          { q: 'Can an existing website be rebuilt?', a: 'Yes — content and structure can be reviewed and rebuilt around current goals.' },
          { q: 'Can pages be updated after launch?', a: 'Handover guidance, or ongoing care arrangements, can cover everyday updates.' },
        ],
        related: ['ecommerce-website-development', 'seo'],
        published: true,
      },
      {
        id: 'ecommerce-website-development',
        slug: 'ecommerce-website-development',
        title: 'E-commerce Website Development',
        summary: 'Online stores structured around browsing, choosing and checking out with confidence.',
        deliverables: [
          'Store structure planned around the product range',
          'Product pages presenting images, details and variants',
          'Basket and checkout paths kept straightforward',
          'Delivery and returns information presented clearly',
          'Store tested across devices and browsers',
          'Handover guidance for day-to-day store care',
        ],
        idealFor: 'Brands opening a store or replacing an old one',
        faq: [
          { q: 'Can an existing store be rebuilt?', a: 'Yes — range, content and structure can be reviewed and rebuilt carefully.' },
          { q: 'Does store care continue after launch?', a: 'Day-to-day care can be arranged, or handed over with clear guidance.' },
        ],
        related: ['website-development', 'product-listing'],
        published: true,
      },
      {
        id: 'seo',
        slug: 'seo',
        title: 'SEO',
        summary: 'Search visibility work covering technical health, relevant content and local presence online.',
        deliverables: [
          'Technical review of how search engines read the site',
          'Page improvements around relevant search topics',
          'Content planned around questions customers ask',
          'Local presence checked for accuracy and completeness',
          'Search performance reviewed in plain language',
          'Ongoing fixes as the website and search evolve',
          'AI search (GEO/AEO)',
          'Schema & entity setup',
        ],
        idealFor: 'Websites that need to be found through search',
        faq: [
          { q: 'What does an SEO review cover?', a: 'Technical health, page content and local presence are reviewed together.' },
          { q: 'Does SEO include writing content?', a: 'Content planning is covered; broader writing can sit with content support.' },
        ],
        related: ['website-development', 'digital-marketing'],
        published: true,
      },
      {
        id: 'digital-marketing',
        slug: 'digital-marketing',
        title: 'Digital Marketing',
        summary: 'Paid and organic campaigns planned around audiences, offers and measurable enquiry paths.',
        deliverables: [
          'Audience and offer planning before campaigns launch',
          'Campaigns across search and social placements',
          'Budgets structured around stated priorities',
          'Landing pages matched to campaign messages',
          'Performance reviewed in plain-language summaries',
          'Campaigns adjusted as results come in',
        ],
        idealFor: 'Brands ready to promote offers to new audiences',
        faq: [
          { q: 'Which channels can campaigns run on?', a: 'Search and social placements are planned around where the audience is.' },
          { q: 'Is reporting included?', a: 'Performance summaries are shared in plain language so decisions stay clear.' },
        ],
        related: ['seo', 'social-media-management'],
        published: true,
      },
      {
        id: 'social-media-management',
        slug: 'social-media-management',
        title: 'Social Media Management',
        summary: 'Regular social presence managed for you — planning, posting, replies and steady presentation.',
        deliverables: [
          'Content planned around brand themes and offers',
          'Posts and stories prepared and published',
          'Replies and comments handled in brand voice',
          'Profile pages kept accurate and current',
          'Artwork coordinated with creative support',
          'Activity summarised in plain language regularly',
        ],
        idealFor: 'Brands wanting a steady presence without daily effort',
        faq: [
          { q: 'What does management cover day to day?', a: 'Planning, publishing and replies, shaped around agreed themes and offers.' },
          { q: 'Who creates the artwork and words?', a: 'Creative support can cover artwork; Social Media Creatives sits under Creative & Branding.' },
        ],
        related: ['social-media-creatives', 'digital-marketing'],
        published: true,
      },
    ],
  },
];

/* --- Route helpers (single source for every service URL) --- */

export function categoryHref(categorySlug: string): string {
  return `/services/${categorySlug}/`;
}

export function subHref(categorySlug: string, subSlug: string): string {
  return `/services/${categorySlug}/${subSlug}/`;
}

export function getCategory(categorySlug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((category) => category.slug === categorySlug);
}

export function getSub(
  categorySlug: string,
  subSlug: string,
): { category: ServiceCategory; sub: SubService; href: string } | undefined {
  const category = getCategory(categorySlug);
  const sub = category?.subs.find((item) => item.slug === subSlug && item.published);
  if (!category || !sub) return undefined;
  return { category, sub, href: subHref(category.slug, sub.slug) };
}

export interface PublishedSub {
  sub: SubService;
  category: ServiceCategory;
  href: string;
}

/** Every published sub-service with its category and canonical href. */
export const PUBLISHED_SUBS: PublishedSub[] = SERVICE_CATEGORIES.flatMap((category) =>
  category.subs
    .filter((sub) => sub.published)
    .map((sub) => ({ sub, category, href: subHref(category.slug, sub.slug) })),
);

export function getPublishedSubById(id: string): PublishedSub | undefined {
  return PUBLISHED_SUBS.find((item) => item.sub.id === id);
}

/** Resolve a sub's `related` ids to published entries (unknown ids skipped). */
export function getRelatedSubs(sub: SubService): PublishedSub[] {
  return sub.related
    .map((id) => getPublishedSubById(id))
    .filter((item): item is PublishedSub => Boolean(item));
}

/* --- Homepage bento services (Parts 14 + Fix 3) ---
 * Four category tiles (the separate Reels tile was removed in Fix 3);
 * each links to its category page. `chips` are short sub-service
 * labels (max 4 shown, remainder collapsed to a "+N" chip). */

export type BentoIllustration = 'aperture' | 'bag' | 'brand' | 'web';

export interface BentoService {
  n: number;
  slug: string;
  categorySlug: string;
  title: string;
  chips: string[];
  tint: string;
  illustration: BentoIllustration;
}

export const BENTO_SERVICES: BentoService[] = [
  {
    n: 1,
    slug: 'photography-videography',
    categorySlug: 'photography-videography',
    title: 'Photography & Videography',
    chips: ['Product', 'Lifestyle', 'Fashion', '360°'],
    tint: '#FFB347',
    illustration: 'aperture',
  },
  {
    n: 2,
    slug: 'ecommerce-solutions',
    categorySlug: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    chips: ['Amazon', 'Flipkart', 'Meesho', 'Listings'],
    tint: '#FF6B4A',
    illustration: 'bag',
  },
  {
    n: 3,
    slug: 'creative-branding',
    categorySlug: 'creative-branding',
    title: 'Creative & Branding',
    chips: ['Design', 'Identity', 'A+ Content', 'Social'],
    tint: '#A78BFA',
    illustration: 'brand',
  },
  {
    n: 4,
    slug: 'digital-solutions',
    categorySlug: 'digital-solutions',
    title: 'Digital Solutions',
    chips: ['Websites', 'E-commerce', 'SEO', 'Marketing'],
    tint: '#5B8CFF',
    illustration: 'web',
  },
];

/** Canonical href for a bento tile (its category page). */
export function bentoHref(service: BentoService): string {
  return categoryHref(service.categorySlug);
}
