# WhataHotel — Homes Landing Page

## Project Overview
- **Name**: WhataHotel Homes (redesigned landing page)
- **Goal**: Convert Google Ads traffic into travelers searching, exploring, and clicking through to individual WhataHotel property pages for homes, villas, and residences.
- **Stack**: Hono (Cloudflare Pages) + JSX SSR + Tailwind (CDN) + Vanilla JS
- **User Journey**: Google Ad → Homes Landing → Search/Filter → Property Card → Individual Property Page → Availability (residential inventory only)

## Live URLs (sandbox)
- **Landing page**: `/`
- **Individual property page**: `/property/:slug` (e.g. `/property/ritz-carlton-residences-miami-beach`)
- **API — properties list/search**: `/api/properties?q=...&type=Villa&feature=Beachfront`
- **API — health**: `/api/health`

## Page Sections
1. **Header** — transparent-over-hero, sticky-feeling on scroll target links.
2. **Hero** — cinematic image + serif display headline "Find More Space. Stay Somewhere Extraordinary.", primary CTA to Explore Homes, trust stats.
3. **Search bar** — floating pill search (destination / city / country / hotel / property name), type quick-filters, collapsible feature filters.
4. **Categories** — visual cards for Homes, Villas, Residences, Apartments, Condos, Estates. Clicking a card applies that filter and jumps to the directory.
5. **Why Stay in a Home** — six benefit tiles (More Space / Comfort / Flexibility / Groups / Longer Stays / Full Service).
6. **Hotel Room vs. Home** — dark comparison section, side-by-side.
7. **Featured Properties** — hand-picked cards with imagery, price, features.
8. **Full Property Directory** — every qualifying property, all searchable / filterable / sortable client-side. Empty state included.
9. **Video** — poster + play-to-embed pattern (loads YouTube iframe only on click for page-speed) with strong CTA back to the directory.
10. **How It Works** — 4 steps (Search / Explore / Check Availability / Book).
11. **Trust bar** — Worldwide, Live Availability, Secure Booking, Trusted Expertise.
12. **Final CTA** — full-bleed image with primary + secondary CTAs.
13. **Footer**.

## Data Architecture
- **Property model** — `src/data/properties.ts` — 32 hand-curated qualifying properties across 20+ countries. Fields: `slug`, `name`, `hotel`, `city`, `region`, `country`, `continent`, `types[]`, `features[]`, `bedrooms`, `startingFromUSD`, `image`, `blurb`, `featured`.
- **Types**: Villa · Residence · Home · Apartment · Condo · Estate · Bungalow · Townhome.
- **Features**: Beachfront, Mountain, Family-friendly, Multiple bedrooms, Kitchen, Private pool, Oceanview, Ski-in/Ski-out, Golf, Spa.
- **Residential keyword filter** — `RESIDENTIAL_KEYWORDS` used on the property detail page to filter live inventory down to residential-style accommodations only (residence, villa, home, apartment, condo, estate, cottage, bungalow, townhome, townhouse, penthouse, "suite with kitchen"). Standard rooms and junior suites are hidden. The user sees an on-page badge showing how many rooms were filtered out.

## Search & Filter Behavior
- **Free-text search** across name / hotel / city / region / country / continent / types / features (debounced 150ms).
- **Type chip** (single-select) — includes an "All" default.
- **Feature chips** (multi-select), collapsed by default under "More filters".
- **Sort**: Featured first · Price ascending · Price descending · Name A–Z.
- **Result count** live-updates. Empty-state offers a "Clear all filters" reset.
- **Category cards** deep-link into the directory with the correct type filter applied.

## Google Ads / Conversion Tracking
Every trackable interaction dispatches through the `track()` helper in `public/static/app.js`, which:
- Logs to the console during development.
- Pushes to `window.dataLayer` if present (GTM / GA4 ready).

Tracked events:
- `search_initiated` (with query)
- `filter_selected` (type or feature)
- `sort_changed`
- `property_card_clicked`
- `video_played`
- `hero_cta`, `video_cta`, `final_cta` (via `data-track` attributes)
- `book_click` on the property detail page (with `property` + `room` labels)

## User Guide
1. Land on `/` from a Google Ad.
2. Scroll or click **Explore Homes** — search bar is right below the hero.
3. Type a destination, hotel, or property name — or tap a **Villa / Residence / Apartment** chip.
4. Cards filter and re-sort in real time.
5. Tap any card → go to that property's WhataHotel page.
6. On the property page, only **residential-style** inventory is shown — hotel rooms and junior suites are automatically hidden.

## Feature Status
Completed
- ✅ Cinematic hero + serif display type
- ✅ Sticky-shell search with debounced live filtering
- ✅ Category deep-links, chip filters, sort, empty state
- ✅ Featured + full directory grids (SSR — great for SEO and Google Ads Quality Score)
- ✅ Hotel vs. Home comparison
- ✅ Video poster with click-to-play iframe (page-speed friendly)
- ✅ Individual property detail page with residential-inventory keyword filter
- ✅ Analytics event scaffold (GTM/GA4-ready via `window.dataLayer`)
- ✅ SEO meta (title, description, OG tags), preconnects, semantic HTML
- ✅ Fully responsive, mobile-first

Not Yet Implemented (recommended next steps)
- ❌ Real GA4 / GTM container ID wired in (replace the `track()` stub)
- ❌ Real WhataHotel property page URLs (currently uses this app's `/property/:slug` — swap for production URLs when integrating)
- ❌ Live rate/availability API integration on the property page (currently uses realistic simulated inventory)
- ❌ Server-rendered pagination or infinite scroll for very large collections (current SSR grid handles hundreds of cards easily)
- ❌ A/B test variants of the hero headline
- ❌ Structured data (JSON-LD `Product` / `LodgingBusiness`) for SEO
- ❌ Sitemap.xml + robots.txt for the paid landing page

## Recommended Next Steps
1. **Swap `data-track` stub for GTM/GA4** — replace `console.info` with real `gtag()` calls in `public/static/app.js`.
2. **Point property links to production WhataHotel** — replace `/property/:slug` with the real property URL structure in `src/data/properties.ts` (add a `url` field per property).
3. **Wire real inventory API** — replace `SIM_INVENTORY` in `PropertyPage.tsx` with a fetch of the live rate feed, then keep the `isResidential()` keyword filter.
4. **Add JSON-LD** — `LodgingBusiness` schema on `/property/:slug` improves rich results in Google Ads Search.
5. **Compile Tailwind** — replace the CDN script with a built stylesheet for production Lighthouse scores.
6. **A/B test headlines** — the codebase makes swapping the hero headline a one-line change.

## Deployment
- **Platform**: Cloudflare Pages (Hono via `@hono/vite-build/cloudflare-pages`)
- **Local dev**: `npm run build && pm2 start ecosystem.config.cjs` → http://localhost:3000
- **Status**: ✅ Active
- **Last Updated**: 2026-07-21
