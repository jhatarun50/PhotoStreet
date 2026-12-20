import { cldImg, cldSrcSet } from "../../lib/media";

// Service landing page content — one entry per route slug used by
// /services/:slug. Copy is qualitative only: no invented statistics,
// certifications or testimonials. Portfolio frames reuse existing
// PhotoStreets portfolio imagery.

const IMG = {
  watch: cldImg('watch', { width: 900 }),
  sneaker: cldImg('sneaker', { width: 900 }),
  lifestyle: cldImg('lifestyle', { width: 900 }),
  webDesk: cldImg('webDesk', { width: 900 }),
  seoDash: cldImg('seoDash', { width: 900 }),
  brandDesk: cldImg('brandDesk', { width: 900 }),
  socialPhone: cldImg('socialPhone', { width: 900 }),
  adsDesk: cldImg('adsDesk', { width: 900 }),
  checkout: cldImg('checkout', { width: 900 }),
};

export const servicePages = {
  "performance-marketing": {
    slug: "performance-marketing",
    name: "Performance Marketing",
    eyebrow: "Paid media that converts",
    seoTitle: "Performance Marketing Services | PhotoStreets",
    metaDescription:
      "PhotoStreets runs Meta and Google performance marketing campaigns built around qualified leads, sales and measurable ROI — creative, targeting and reporting in one team.",
    h1Lead: "Performance marketing",
    h1Accent: "that sells.",
    heroIntro:
      "We plan, build and optimise Meta and Google campaigns around one goal — profitable enquiries and sales. Media, creative and landing pages are produced by the same team, so what people click is exactly what your brand promises.",
    heroImage: { src: IMG.adsDesk, imgKey: 'adsDesk', alt: "Marketing team reviewing campaign performance on a laptop" },
    accent: "#ff6a3d",
    intro: [
      "Most paid campaigns fail quietly: the ad says one thing, the landing page says another, and nobody owns the numbers in between. PhotoStreets removes that gap. Strategists, designers, photographers and media buyers sit in one team, so your ads, creatives and pages are built together and tested against real business outcomes — enquiries, bookings and purchases — not vanity metrics.",
      "We start with your margins and pipeline, work backwards to the audiences worth paying for, and put reporting in front of you in plain language. You always know what was spent, what it produced, and what we are changing next.",
    ],
    offerings: [
      { title: "Meta Ads (Facebook & Instagram)", desc: "Lead generation and sales campaigns across Meta placements, structured around your offer and audience." },
      { title: "Google Search Ads", desc: "High-intent search campaigns that capture people actively looking for what you sell." },
      { title: "Offer & Funnel Strategy", desc: "Lead magnets, consultation funnels and offer architecture designed before a rupee of media is spent." },
      { title: "Ad Creative Production", desc: "Scroll-stopping product photography, short-form video and design produced in-house for your campaigns." },
      { title: "Landing Pages That Convert", desc: "Fast, focused pages matched to each campaign so clicks turn into enquiries instead of bouncing." },
      { title: "Analytics & ROAS Reporting", desc: "Clear weekly reporting on spend, cost per lead and return on ad spend — with next actions, not screenshots." },
    ],
    benefits: [
      { title: "Creative and media under one roof", desc: "The people shooting your product also brief the ads, so creative quality and targeting reinforce each other." },
      { title: "Numbers you can act on", desc: "Reporting tied to leads and revenue, with honest readouts on what to scale, fix or stop." },
      { title: "Test, learn, scale", desc: "Structured creative and audience testing so budgets shift toward what demonstrably works." },
      { title: "No lock-ins", desc: "Campaigns and ad accounts stay in your name. You keep every asset, audience and insight we build." },
    ],
    process: [
      { title: "Discover", desc: "We map your offer, margins, audience and current funnel to find the campaigns worth funding." },
      { title: "Build", desc: "Creative, copy and landing pages are produced together, matched message-for-message." },
      { title: "Launch & learn", desc: "Campaigns go live in structured tests across audiences and creatives." },
      { title: "Optimise & report", desc: "Budgets move to winners weekly, with a plain-language report on results and next steps." },
    ],
    portfolio: [
      { title: "Launch campaign that sells", category: "Ads & Performance", tag: "ADS", image: IMG.adsDesk, imgKey: 'adsDesk', alt: "Performance marketing campaign review session" },
      { title: "Storefront that converts", category: "Web Development", tag: "WEBSITE", image: IMG.webDesk, imgKey: 'webDesk', alt: "E-commerce storefront workspace" },
      { title: "Editorial product frames", category: "Brand Photography", tag: "EDITORIAL", image: IMG.sneaker, imgKey: 'sneaker', alt: "Red sneaker photographed for an editorial brand campaign" },
    ],
    faqs: [
      { q: "How much ad spend do we need to start?", a: "It depends on your ticket size and goal — a lead-gen test and a full e-commerce launch need different budgets. In your first consultation we size a sensible starting spend from your margins and market, then scale only when the numbers justify it." },
      { q: "Which platforms do you run?", a: "Primarily Meta (Facebook and Instagram) and Google Search, chosen by where your buyers actually are. We will tell you honestly if a platform is not worth your budget." },
      { q: "Do you produce the ad creative?", a: "Yes. Product photography, short-form video and design are produced by our in-house studio team, so creative quality never becomes the bottleneck." },
      { q: "Who owns the ad account and data?", a: "You do. Campaigns run in accounts under your ownership, and every asset, audience list and report stays yours." },
    ],
    related: ["digital-marketing", "display-advertising", "ecommerce-management"],
  },

  "ecommerce-management": {
    slug: "ecommerce-management",
    name: "Ecommerce Management",
    eyebrow: "Stores run end to end",
    seoTitle: "Ecommerce Management Services | PhotoStreets",
    metaDescription:
      "PhotoStreets manages your online store end to end — product pages, catalog, content, marketplace readiness and growth — so listing, selling and scaling stay simple.",
    h1Lead: "Ecommerce management,",
    h1Accent: "handled.",
    heroIntro:
      "Your storefront is your shop floor. We manage the parts that make it sell: product photography and copy, catalog structure, marketplace-ready uploads, and the content rhythm that keeps listings fresh and findable.",
    heroImage: { src: IMG.checkout, imgKey: 'checkout', alt: "Customer completing a purchase at an online checkout" },
    accent: "#22d3ee",
    intro: [
      "Running an online store means a hundred small jobs — shoot the product, write the listing, fix the catalog, update the price, answer the question the photo should have answered. PhotoStreets takes ownership of that routine as one service, with the same team handling your imagery, pages and marketplace formats.",
      "The result is a catalog that looks consistent, loads fast and reads clearly on every channel you sell through — your own store, marketplaces, or both.",
    ],
    offerings: [
      { title: "Online Store Management", desc: "Day-to-day operation of your store: products, pricing, collections and content updates." },
      { title: "Product Photography & Retouching", desc: "Studio and lifestyle product images shot and finished to a consistent catalog standard." },
      { title: "Catalog & Listing Copy", desc: "Titles, bullets and descriptions written to answer buyer questions and support search." },
      { title: "Marketplace-Ready Uploads", desc: "Formatted, sized and exported assets for the marketplaces you sell on." },
      { title: "Storefront Content Updates", desc: "New launches, offers and seasonal sections kept current without chasing developers." },
      { title: "Performance Reviews", desc: "Regular reviews of what is selling, what is stalling, and what content to shoot next." },
    ],
    benefits: [
      { title: "One team for shoot to shelf", desc: "Photography, copy and uploads handled together — no hand-off delays between vendors." },
      { title: "Consistent catalog look", desc: "Every product framed, lit and described to the same standard across your store." },
      { title: "Marketplace compliance", desc: "Images and listings formatted to each platform's rules from the start." },
      { title: "You see everything", desc: "Approvals and deliveries run through one workspace, so nothing is published blind." },
    ],
    process: [
      { title: "Audit", desc: "We review your current store and listings to find gaps in imagery, copy and structure." },
      { title: "Plan", desc: "A rolling content plan covers launches, seasonal updates and catalog priorities." },
      { title: "Produce", desc: "Products are photographed, retouched and written up to one consistent standard." },
      { title: "Publish & improve", desc: "Listings go live, get reviewed, and get refreshed as sales data comes in." },
    ],
    portfolio: [
      { title: "Storefront that converts", category: "Web Development", tag: "WEBSITE", image: IMG.webDesk, imgKey: 'webDesk', alt: "E-commerce storefront workspace" },
      { title: "Catalog & checkout-ready", category: "Web Development", tag: "E-COMMERCE", image: IMG.checkout, imgKey: 'checkout', alt: "Online checkout and payment on a laptop" },
      { title: "Lifestyle product stories", category: "Brand Photography", tag: "LIFESTYLE", image: IMG.lifestyle, imgKey: 'lifestyle', alt: "Lifestyle shopping photography for a fashion brand campaign" },
    ],
    faqs: [
      { q: "Do you work with our existing store platform?", a: "Yes — we work with the store you already run and adapt formats to your platform and marketplaces. If your store needs rebuilding, our web team can handle that too." },
      { q: "Who shoots the product photos?", a: "Our in-house studio team. Products are photographed, retouched and exported in every size your channels need." },
      { q: "Can you manage marketplace listings too?", a: "Yes. Amazon and other marketplace formats — image specs, titles and copy — are part of the service." },
      { q: "How do approvals work?", a: "You review shoots, copy and listings in your client workspace before anything goes live." },
    ],
    related: ["performance-marketing", "digital-marketing", "creative-tech"],
  },

  "creative-communication": {
    slug: "creative-communication",
    name: "Creative Communication",
    eyebrow: "One voice, every channel",
    seoTitle: "Creative Communication Services | PhotoStreets",
    metaDescription:
      "PhotoStreets shapes creative communication that keeps your brand consistent across campaigns, content and channels — strategy, messaging systems and production in one team.",
    h1Lead: "Creative communication",
    h1Accent: "with one voice.",
    heroIntro:
      "Brands lose customers in the gaps between channels. We build one messaging system — story, voice, look and formats — then produce every campaign asset to fit it, so each touchpoint sounds unmistakably like you.",
    heroImage: { src: IMG.brandDesk, imgKey: 'brandDesk', alt: "Brand identity and campaign creative laid out on a studio desk" },
    accent: "#a78bfa",
    intro: [
      "Creative communication is where strategy becomes visible. PhotoStreets starts with what your brand needs to say and to whom, defines the voice and visual system, and then produces the campaigns, content and collateral that carry it — consistently, across web, social, ads and print-ready formats.",
      "Because the same team writes, designs and shoots, nothing gets lost between the brief and the finished piece. Approved work runs through one workspace from first concept to final delivery.",
    ],
    offerings: [
      { title: "Brand Messaging & Voice", desc: "Positioning, story and tone-of-voice that every channel can follow." },
      { title: "Campaign Concepts & Creatives", desc: "Big ideas carried through photography, design and copy into finished campaign assets." },
      { title: "Content Systems", desc: "Reusable formats and templates so weekly content stays fast and on-brand." },
      { title: "Brand Guidelines", desc: "A practical rulebook for logo, type, colour and imagery your whole team can use." },
      { title: "Launch & Seasonal Campaigns", desc: "Coordinated creative across web, social and ads for launches and key moments." },
      { title: "Art Direction & Photography", desc: "Studio and lifestyle shoots directed to the campaign system, not stock-photo generic." },
    ],
    benefits: [
      { title: "Consistency customers can feel", desc: "One voice and look across every channel builds recognition faster than any single campaign." },
      { title: "Strategy before decoration", desc: "Every creative choice traces back to an audience, a message and a job to do." },
      { title: "Faster production", desc: "Shared templates and shot libraries make new assets quicker to produce." },
      { title: "One accountable team", desc: "Concepts, shoots and delivery in one workflow — no hand-offs, no lost briefs." },
    ],
    process: [
      { title: "Listen", desc: "We learn your audience, competitors and what your current communication gets wrong." },
      { title: "Define", desc: "Messaging system: story, voice, visual rules and the formats you actually need." },
      { title: "Create", desc: "Campaigns and content produced to the system — written, designed and shot by one team." },
      { title: "Review & refine", desc: "You approve in one workspace; learnings feed the next round of creative." },
    ],
    portfolio: [
      { title: "Identity & campaign system", category: "Brand Management", tag: "BRANDING", image: IMG.brandDesk, imgKey: 'brandDesk', alt: "Brand identity materials arranged on a creative desk" },
      { title: "Editorial product frames", category: "Brand Photography", tag: "EDITORIAL", image: IMG.sneaker, imgKey: 'sneaker', alt: "Red sneaker photographed for an editorial brand campaign" },
      { title: "Lifestyle product stories", category: "Brand Photography", tag: "LIFESTYLE", image: IMG.lifestyle, imgKey: 'lifestyle', alt: "Lifestyle shopping photography for a fashion brand campaign" },
    ],
    faqs: [
      { q: "How is this different from hiring a design studio?", a: "Design is part of it, but creative communication covers the whole system — message, voice, campaigns and content production — with photography and media in the same team." },
      { q: "Can you work within our existing brand guidelines?", a: "Yes. We can build on your current identity or refresh it where it is holding communication back." },
      { q: "What do we receive at the end?", a: "Approved final assets in every format you need, organised and delivered through your workspace, plus the templates and guidelines behind them." },
      { q: "Do you handle printing too?", a: "We prepare print-ready files and coordinate with your printer; production estimates are confirmed before anything is sent." },
    ],
    related: ["digital-marketing", "white-label-marketing", "performance-marketing"],
  },

  "seo-services": {
    slug: "seo-services",
    name: "SEO Services",
    eyebrow: "Get found, compound growth",
    seoTitle: "SEO Services | PhotoStreets",
    metaDescription:
      "PhotoStreets SEO services: technical audits, keyword strategy, on-page optimisation and content that turns search into steady, compounding traffic and enquiries.",
    h1Lead: "SEO that compounds,",
    h1Accent: "not spikes.",
    heroIntro:
      "Search is the rare channel that keeps paying after you stop spending. We build it properly — technical foundations, search-led content and the product photography buyers actually search for — so rankings turn into steady enquiries.",
    heroImage: { src: IMG.seoDash, imgKey: 'seoDash', alt: "Search performance analytics dashboard on a laptop" },
    accent: "#a3e635",
    intro: [
      "Good SEO is unglamorous: fix what is broken, say what people are searching for, and make it fast and clear enough to rank. PhotoStreets combines technical SEO, content strategy and our own product photography and web development teams, so the fixes and the content actually ship — not just get recommended.",
      "You get a short, honest list of what matters for your market, executed in order, with reporting that connects rankings to enquiries and sales.",
    ],
    offerings: [
      { title: "Technical SEO Audits", desc: "Crawlability, indexation, speed and structure — the foundations rankings stand on." },
      { title: "Keyword Research", desc: "The searches your buyers use, mapped to pages worth building or fixing." },
      { title: "On-Page SEO", desc: "Titles, headings, copy and internal links tuned page by page." },
      { title: "Content Strategy", desc: "Articles and landing pages planned around real search demand, not filler." },
      { title: "Local SEO", desc: "Google Business Profile and local signals for brands that sell in a place." },
      { title: "Rank & Traffic Reporting", desc: "Monthly reporting in plain language: what moved, what it brought, what is next." },
    ],
    benefits: [
      { title: "Fixes that actually ship", desc: "Our web team implements recommendations instead of leaving a PDF of homework." },
      { title: "Content with visual proof", desc: "Product and lifestyle photography produced in-house for the pages we optimise." },
      { title: "Honest timelines", desc: "SEO compounds over months. We say what to expect and when, and report against it." },
      { title: "No penalty tricks", desc: "White-hat work only — techniques that survive every algorithm update." },
    ],
    process: [
      { title: "Audit", desc: "Technical crawl, search visibility and competitor review to find the real blockers." },
      { title: "Prioritise", desc: "A sequenced roadmap: foundations first, then the pages your buyers search for." },
      { title: "Execute", desc: "Fixes implemented and content published by our web and studio teams." },
      { title: "Measure", desc: "Rankings, traffic and enquiries reviewed monthly; priorities re-set from evidence." },
    ],
    portfolio: [
      { title: "Search growth, measured", category: "SEO", tag: "SEO", image: IMG.seoDash, imgKey: 'seoDash', alt: "Search growth analytics on a laptop screen" },
      { title: "Storefront that converts", category: "Web Development", tag: "WEBSITE", image: IMG.webDesk, imgKey: 'webDesk', alt: "E-commerce storefront workspace" },
      { title: "Catalog & checkout-ready", category: "Web Development", tag: "E-COMMERCE", image: IMG.checkout, imgKey: 'checkout', alt: "Online checkout and payment on a laptop" },
    ],
    faqs: [
      { q: "How long does SEO take?", a: "Technical fixes can help within weeks; meaningful ranking growth typically compounds over 3–6 months of consistent work. We will give you a realistic timeline for your market up front — anyone promising page one in 30 days is guessing." },
      { q: "Do you write the content?", a: "Yes — search-led articles, category copy and landing pages, written to your voice and illustrated with our own photography where it helps." },
      { q: "Do you guarantee rankings?", a: "No honest SEO provider can. We guarantee the work, the reporting and the process — and we will show you exactly what changed and what it produced." },
      { q: "Can you fix our site speed too?", a: "Yes. Our web team handles the technical fixes — including performance budgets — as part of the SEO programme." },
    ],
    related: ["digital-marketing", "ecommerce-management", "creative-tech"],
  },

  "display-advertising": {
    slug: "display-advertising",
    name: "Display Advertising",
    eyebrow: "Seen everywhere that matters",
    seoTitle: "Display Advertising Services | PhotoStreets",
    metaDescription:
      "PhotoStreets display advertising: banner, remarketing and programmatic campaigns with design and photography produced in-house, measured against real outcomes.",
    h1Lead: "Display advertising",
    h1Accent: "people notice.",
    heroIntro:
      "Display done badly is wallpaper. Done well, it keeps your brand in front of the right people with creative worth looking at. We design, shoot and run display and remarketing campaigns measured on the buyers they bring back — not impressions alone.",
    heroImage: { src: IMG.sneaker, imgKey: 'sneaker', alt: "Bold product image used in display advertising creative" },
    accent: "#fb7185",
    intro: [
      "Display and remarketing work when the creative earns attention and the audience is worth reaching. PhotoStreets produces the banners, motion formats and landing pages in-house, targets them precisely, and reports on assisted conversions and return — so spend follows evidence, not hope.",
      "Because our studio team shoots the product photography behind the creative, your display ads look like your brand on its best day, at every size and format the networks require.",
    ],
    offerings: [
      { title: "Display Campaign Management", desc: "Banner and rich-media campaigns across Google Display and partner networks." },
      { title: "Remarketing & Retargeting", desc: "Win back visitors who looked and left, with offers matched to what they viewed." },
      { title: "Programmatic Buying", desc: "Audience-led buying across publishers, managed against your cost targets." },
      { title: "Banner & Motion Creative", desc: "Static and animated formats designed and produced in-house, in every required size." },
      { title: "Product Photography for Ads", desc: "Hero product shots and lifestyle frames cut specifically for display formats." },
      { title: "Frequency & Brand Reporting", desc: "Reach, frequency and outcome reporting that shows what the spend actually bought." },
    ],
    benefits: [
      { title: "Creative that earns the click", desc: "Studio-grade imagery and design instead of stretched logos and template banners." },
      { title: "Remarketing that recovers sales", desc: "Visitors who left are brought back with the exact product they were considering." },
      { title: "Controlled spend", desc: "Frequency caps and placement controls keep budgets away from junk inventory." },
      { title: "Measured on outcomes", desc: "Reporting ties display exposure to visits, leads and sales — not just impressions." },
    ],
    process: [
      { title: "Define audiences", desc: "Who to reach: prospects by interest and intent, visitors by behaviour." },
      { title: "Produce creative", desc: "Banners and motion formats shot and designed in-house, in every required size." },
      { title: "Launch & control", desc: "Campaigns go live with placement controls and frequency caps in place." },
      { title: "Optimise & report", desc: "Spend shifts to placements and creatives that demonstrably convert." },
    ],
    portfolio: [
      { title: "Launch campaign that sells", category: "Ads & Performance", tag: "ADS", image: IMG.adsDesk, imgKey: 'adsDesk', alt: "Display campaign planning session" },
      { title: "Editorial product frames", category: "Brand Photography", tag: "EDITORIAL", image: IMG.sneaker, imgKey: 'sneaker', alt: "Red sneaker photographed for an editorial brand campaign" },
      { title: "Product-first visuals", category: "Brand Photography", tag: "STUDIO", image: IMG.watch, imgKey: 'watch', alt: "Minimal watch photographed for a brand photography campaign" },
    ],
    faqs: [
      { q: "Is display worth it if nobody clicks banners?", a: "Display earns its keep through remarketing and reach that assists later conversions. We measure assisted conversions and brand search lift, and we will tell you plainly if your budget is better spent on search or social instead." },
      { q: "Which networks do you buy on?", a: "Google Display and major programmatic partners, with brand-safety and placement controls switched on by default." },
      { q: "Do you design the banners?", a: "Yes — static and animated formats, produced in-house from our own photography and design team." },
      { q: "How do you stop wasting spend on bad placements?", a: "Curated placement lists, exclusion lists, frequency caps and weekly review of where ads actually appeared." },
    ],
    related: ["performance-marketing", "digital-marketing", "creative-communication"],
  },

  "creative-tech": {
    slug: "creative-tech",
    name: "Creative Tech",
    eyebrow: "Interactive brand experiences",
    seoTitle: "Creative Tech Services | PhotoStreets",
    metaDescription:
      "PhotoStreets creative tech: interactive campaign microsites, product configurators, immersive landing pages and marketing technology built by one creative + engineering team.",
    h1Lead: "Creative tech",
    h1Accent: "people play with.",
    heroIntro:
      "When a static page is not enough, we build the interactive thing — campaign microsites, configurators, immersive product stories — engineered to load fast and made to be shared, touched and remembered.",
    heroImage: { src: IMG.webDesk, imgKey: 'webDesk', alt: "Developer workspace building an interactive web experience" },
    accent: "#818cf8",
    intro: [
      "Creative technology sits where brand storytelling meets engineering. PhotoStreets' designers, photographers and developers build together, so interactive experiences launch looking as good as they run — and run as well as they look, on the phones your audience actually carries.",
      "Everything is performance-budgeted from day one: the showpiece still loads quickly, works without a gaming PC, and degrades gracefully everywhere else.",
    ],
    offerings: [
      { title: "Interactive Campaign Microsites", desc: "Self-contained campaign worlds that give a launch the room a product page cannot." },
      { title: "Product Configurators & Visualisers", desc: "Let customers build, rotate and personalise the product before they buy it." },
      { title: "Immersive Landing Pages", desc: "Scroll-driven product stories with motion, photography and interaction in balance." },
      { title: "Motion & WebGL Experiences", desc: "Purposeful animation and 3D touches, performance-budgeted for real devices." },
      { title: "Marketing Technology Integrations", desc: "Forms, feeds, CRM and analytics wired cleanly into creative experiences." },
      { title: "Performance Engineering", desc: "Budgets, lazy-loaded media and WebP assets so spectacle never costs speed." },
    ],
    benefits: [
      { title: "One team, no hand-off loss", desc: "Design, photography and code from the same people who briefed the experience." },
      { title: "Fast on real phones", desc: "Every experience ships with a performance budget and graceful fallbacks." },
      { title: "Made to be shared", desc: "Interactive moments people screenshot, send and revisit — earned media built in." },
      { title: "Measurable", desc: "Interactions instrumented from the start, so you know what people actually did." },
    ],
    process: [
      { title: "Prototype the moment", desc: "We find the one interaction worth building and prototype it fast." },
      { title: "Design & shoot", desc: "Interface, motion and product imagery designed as one system." },
      { title: "Build & budget", desc: "Engineered to a performance budget with fallbacks for older devices." },
      { title: "Launch & learn", desc: "Interaction analytics reviewed; friction points fixed and moments amplified." },
    ],
    portfolio: [
      { title: "Storefront that converts", category: "Web Development", tag: "WEBSITE", image: IMG.webDesk, imgKey: 'webDesk', alt: "Interactive storefront development workspace" },
      { title: "Catalog & checkout-ready", category: "Web Development", tag: "E-COMMERCE", image: IMG.checkout, imgKey: 'checkout', alt: "Online checkout and payment on a laptop" },
      { title: "Search growth, measured", category: "SEO", tag: "SEO", image: IMG.seoDash, imgKey: 'seoDash', alt: "Analytics dashboard on a laptop screen" },
    ],
    faqs: [
      { q: "Will an interactive page slow our site down?", a: "Not if it is built properly. We work to explicit performance budgets — compressed WebP media, lazy-loaded enhancement layers, and fallbacks that keep the core page fast on any device." },
      { q: "Do we need 3D or WebGL?", a: "Only when it serves the idea. Many of our best-performing experiences use photography, motion and interaction without heavy 3D." },
      { q: "Can it connect to our CRM or store?", a: "Yes — forms, feeds, product data and analytics integrations are part of the build, scoped before we start." },
      { q: "Who hosts and maintains it?", a: "We can host and maintain it for you, or hand over clean code your team can run. Either way, you own it." },
    ],
    related: ["ecommerce-management", "creative-communication", "digital-marketing"],
  },

  "white-label-marketing": {
    slug: "white-label-marketing",
    name: "White Label Digital Marketing",
    eyebrow: "Your brand, our engine room",
    seoTitle: "White Label Digital Marketing | PhotoStreets",
    metaDescription:
      "PhotoStreets white label digital marketing: agencies deliver web, SEO, photo, social and ads under their own brand — production quietly handled by our in-house team.",
    h1Lead: "White label marketing,",
    h1Accent: "invisibly yours.",
    heroIntro:
      "Agencies: sell the full service without hiring it. Our web, SEO, photography, social and ads teams execute under your brand — your clients see your work, your margins stay yours, and deadlines stop being a prayer.",
    heroImage: { src: IMG.brandDesk, imgKey: 'brandDesk', alt: "Creative production workspace behind white label delivery" },
    accent: "#fbbf24",
    intro: [
      "White label is simple: you keep the client relationship, we do the production. PhotoStreets' in-house teams — web developers, SEO specialists, photographers and media buyers — deliver finished work under your name, on your timeline, to your standards.",
      "Brand your reports with your logo, route approvals through your process, and present the work as your own. Behind the scenes, one production team covers the services clients increasingly expect from a single agency partner.",
    ],
    offerings: [
      { title: "White Label Web Development", desc: "Business websites and stores built by our developers, handed over under your brand." },
      { title: "White Label SEO", desc: "Audits, content and reporting you can present as your own SEO programme." },
      { title: "White Label Photography", desc: "Product and lifestyle shoots delivered ready for your client presentations." },
      { title: "White Label Social & Content", desc: "Calendars, posts and short-form content produced to your client’s voice." },
      { title: "White Label Paid Media", desc: "Meta and Google campaigns managed quietly, reported under your brand." },
      { title: "Branded Reporting", desc: "Dashboards and reports carrying your identity, never ours." },
    ],
    benefits: [
      { title: "Sell more, hire nothing", desc: "Offer web, SEO, photo and ads from day one without payroll or freelancers." },
      { title: "Your brand throughout", desc: "Clients never see PhotoStreets — deliverables, reports and portals carry your name." },
      { title: "Capacity on tap", desc: "Scale production up for a launch and down the next month, with no idle cost." },
      { title: "One accountable partner", desc: "A single production team with agreed turnaround times and quality checks." },
    ],
    process: [
      { title: "Align", desc: "We agree services, standards, turnaround times and how work is branded and handed over." },
      { title: "Brief", desc: "You pass client briefs through your usual process; we confirm scope and dates." },
      { title: "Produce", desc: "Work is executed by the relevant in-house team to the agreed standard." },
      { title: "Handover", desc: "Finished assets and branded reports returned ready for your client presentation." },
    ],
    portfolio: [
      { title: "Identity & campaign system", category: "Brand Management", tag: "BRANDING", image: IMG.brandDesk, imgKey: 'brandDesk', alt: "Brand identity materials produced for client delivery" },
      { title: "Lifestyle product stories", category: "Brand Photography", tag: "LIFESTYLE", image: IMG.lifestyle, imgKey: 'lifestyle', alt: "Lifestyle shopping photography for a fashion brand campaign" },
      { title: "Product-first visuals", category: "Brand Photography", tag: "STUDIO", image: IMG.watch, imgKey: 'watch', alt: "Minimal watch photographed for a brand photography campaign" },
    ],
    faqs: [
      { q: "Will our clients know PhotoStreets is involved?", a: "No. Everything is delivered under your brand — files, reports and communication carry your identity only. Discretion is the service." },
      { q: "What services can we white-label?", a: "Web development, SEO, brand photography, social media management and paid media — individually or as a full-stack programme." },
      { q: "How fast can you turn work around?", a: "Turnarounds are agreed per service before we start, with rush options for launch deadlines. No surprises mid-project." },
      { q: "Who owns the work and IP?", a: "You and your client, per your agreement. Our role ends at handover; we claim no rights over delivered work." },
    ],
    related: ["digital-marketing", "performance-marketing", "creative-communication"],
  },

  "digital-marketing": {
    slug: "digital-marketing",
    name: "Digital Marketing",
    eyebrow: "The full growth system",
    seoTitle: "Digital Marketing Services | PhotoStreets",
    metaDescription:
      "PhotoStreets digital marketing brings web, SEO, branding, photography, social media and ads together as one managed growth programme for your brand.",
    h1Lead: "Digital marketing,",
    h1Accent: "all of it. One team.",
    heroIntro:
      "Websites, search, social, photography and ads only work together when one team plans them together. PhotoStreets runs your full digital presence as a single programme — strategy, production and reporting in one place.",
    heroImage: { src: IMG.socialPhone, imgKey: 'socialPhone', alt: "Social media content being created on a smartphone" },
    accent: "#f472b6",
    intro: [
      "Most brands do not have a traffic problem; they have a disconnected-everything problem. A website nobody finds, ads with weak creative, social posts with no strategy behind them. PhotoStreets fixes the system: one team plans your web, SEO, content and paid media against the same goals, and produces everything in-house.",
      "You approve work in one client workspace, see one honest report, and always know what happens next — whether the next step is a shoot, a search push, or a campaign launch.",
    ],
    offerings: [
      { title: "Digital Strategy & Planning", desc: "One roadmap across web, search, social and ads, sequenced by impact." },
      { title: "SEO & Content Marketing", desc: "Search-led content and technical fixes that compound month over month." },
      { title: "Social Media Management", desc: "Always-on calendars, shoots and publishing, run for you every week." },
      { title: "Brand Photography & Video", desc: "Product and lifestyle content produced in-house for every channel." },
      { title: "Paid Media (Meta & Google)", desc: "Campaigns run against leads and sales, with creative from our studio." },
      { title: "Websites & Online Stores", desc: "Fast, conversion-ready sites built and maintained by the same team." },
    ],
    benefits: [
      { title: "One plan, every channel", desc: "Web, search, social and ads pulling toward the same business goals." },
      { title: "Content is never the bottleneck", desc: "Photography and creative produced in-house, so campaigns never wait on assets." },
      { title: "One report that tells the truth", desc: "Spend, traffic, leads and sales in a single plain-language view." },
      { title: "Start where you are", desc: "Keep what works, fix what does not — the programme adapts to your stage." },
    ],
    process: [
      { title: "Audit", desc: "We review your web presence, search visibility, content and ads as one system." },
      { title: "Plan", desc: "A sequenced roadmap across channels, with production scheduled in." },
      { title: "Produce", desc: "Shoots, content, pages and campaigns created by one in-house team." },
      { title: "Grow & report", desc: "Approvals in your workspace, results in one report, next steps every month." },
    ],
    portfolio: [
      { title: "Always-on social content", category: "Social Media Management", tag: "SOCIAL", image: IMG.socialPhone, imgKey: 'socialPhone', alt: "Social media content created on a smartphone" },
      { title: "Launch campaign that sells", category: "Ads & Performance", tag: "ADS", image: IMG.adsDesk, imgKey: 'adsDesk', alt: "Digital campaign planning session" },
      { title: "Search growth, measured", category: "SEO", tag: "SEO", image: IMG.seoDash, imgKey: 'seoDash', alt: "Growth analytics dashboard on a laptop" },
    ],
    faqs: [
      { q: "Do we have to take every service?", a: "No. Most clients start with the two or three channels that matter most and expand as results come in. The plan is sequenced, not bundled." },
      { q: "Who will actually do the work?", a: "Our in-house team — strategists, developers, photographers and media buyers. Production is never quietly outsourced." },
      { q: "How is progress reported?", a: "One monthly report across channels, in plain language: what was produced, what it cost, what it returned, and what happens next." },
      { q: "Can you work with our existing website or freelancers?", a: "Yes. We can run the programme around your current site and partners, or consolidate into one team where that serves you better." },
    ],
    related: ["seo-services", "performance-marketing", "ecommerce-management"],
  },
};

export const serviceSlugs = Object.keys(servicePages);
export const SITE_URL = "https://www.photostreets.com";
export const canonicalFor = (slug) => `${SITE_URL}/services/${slug}/`;
