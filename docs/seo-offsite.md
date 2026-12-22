# Offsite SEO checklist (Part 24)

Owner-operated accounts. One consistent NAP everywhere — exactly as on
the website (`src/data/site.ts`):

- Name: Photostreets (Google Business Profile name)
- Address: Infocity 1, Block B, Sector 34, Gurugram, Haryana 122004, India
- Phone: +91 98715 42800
- Email: hello@photostreets.com
- Hours: as listed on the GBP ("Open 24h") — confirm before publishing anywhere else

No reviews, ratings, prices or hours may be invented in listings or posts.

## Google Business Profile

- [ ] Primary category matches the top query (e.g. "Product photography service" / "Photographer" — pick the one matching the query you most want to rank for; do not keyword-stuff the business name).
- [ ] Business name exactly "Photostreets" (no city/keyword suffixes).
- [ ] All services added individually (product, fashion, food, cosmetic & beauty, jewellery, idol/religious, marketplace, lifestyle, model, 360°, videography, e-commerce management, branding, web design, SEO) with factual descriptions.
- [ ] Weekly photos: new studio/listing shots every week (products, behind-the-scenes, finished work).
- [ ] Posts: short factual updates (new service, new sample work, seasonal availability) with a link to the matching landing page.
- [ ] Q&A: seed likely questions ("Do you accept shipped products?", "Where are you located?") and answer new ones promptly, factually.
- [ ] Description: human-written, no keyword stuffing, no superlatives we cannot support.
- [ ] Review-request short link: copy the share/review link from the GBP dashboard into client follow-ups (only genuine clients; never gate or incentivise reviews).
- [ ] Owner replies to every review, positive or negative, professionally and without arguing.
- [ ] Coordinates and map pin verified against the Sector 34 address; once confirmed, set `geo` in `src/data/site.ts` so the website schema matches the pin.
- [ ] Paste the GBP profile URL into `gbpUrl` in `src/data/site.ts` so it joins the schema `sameAs`.
- [ ] Confirm the "Open 24h" hours are correct; if not, update `OPENING_HOURS_SPECIFICATION` in `site.ts` and the GBP together.

## Other profiles (same NAP, same hours)

- [ ] Bing Places for Business — claim/sync, correct category + services.
- [ ] Apple Business Connect — claim, NAP, hours, photos, website link.
- [ ] IndiaMART — company/shop listing with the trades we actually serve.
- [ ] Justdial — listing with phone, address, hours, photos.
- [ ] Sulekha — service listing, correct category/city tags.
- [ ] Clutch — profile with services, focus areas and scan of real work samples.
- [ ] GoodFirms — profile with services and a factual company description.

## Social / video distribution

- [ ] Post each reel to YouTube Shorts and Instagram Reels with a one-line description and a link back to the matching service/landing page (website link in bio/description).
- [ ] Instagram bio link → https://photostreets.com/ (or the specific landing page for the post).
- [ ] Keep the same brand name spelling "PhotoStreets" on social profiles; the GBP/schema name stays "Photostreets".

## Cadence

- Weekly: GBP photos + one post, answer new Q&A/reviews.
- Monthly: check NAP consistency across all listings; refresh one listing photo set.
- Quarterly: re-check primary category against Search Console top queries; adjust profile services (never the business name) if queries shift.
