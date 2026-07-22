import { properties, PROPERTY_TYPES, FEATURES } from '../data/properties'
import { sortProperties } from '../lib/filter'
import { PropertyCard } from './PropertyCard'

const HERO_IMG =
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=75'
const CTA_IMG =
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=75'

const CATEGORIES: { label: string; type: string; img: string }[] = [
  { label: 'Homes', type: 'Home', img: 'photo-1505142468610-359e7d316be0' },
  { label: 'Villas', type: 'Villa', img: 'photo-1580587771525-78b9dba3b914' },
  { label: 'Residences', type: 'Residence', img: 'photo-1512917774080-9991f1c4c750' },
  { label: 'Apartments', type: 'Apartment', img: 'photo-1502672023488-70e25813eb80' },
  { label: 'Condos', type: 'Condo', img: 'photo-1512453979798-5ea266f8880c' },
  { label: 'Estates', type: 'Estate', img: 'photo-1523531294919-4bcd7c65e216' },
]

const BENEFITS = [
  { t: 'More Space', d: 'Full living rooms, dining, and multiple bedrooms — not one hotel room.', i: '⌂' },
  { t: 'Comfort', d: 'Sink into a real home with laundry, lounges, and a proper kitchen.', i: '☕' },
  { t: 'Flexibility', d: 'Cook, entertain, and keep your own hours on your own schedule.', i: '⏱' },
  { t: 'Groups', d: 'Keep everyone under one roof — families and friends together.', i: '☺' },
  { t: 'Longer Stays', d: 'Weekly and monthly rhythms that a hotel room can’t match.', i: '☾' },
  { t: 'Full Service', d: 'Concierge, housekeeping, and resort amenities still included.', i: '✦' },
]

const STEPS = [
  { n: '1', t: 'Search', d: 'Tell us a destination, hotel, or property name.' },
  { n: '2', t: 'Explore', d: 'Filter by type and feature to find your fit.' },
  { n: '3', t: 'Check Availability', d: 'See residential inventory and live-style rates.' },
  { n: '4', t: 'Book', d: 'Continue to the property page to reserve.' },
]

export const Landing = () => {
  const featured = properties.filter((p) => p.featured)
  const directory = sortProperties(properties, 'featured')

  return (
    <div id="top">
      {/* Header */}
      <header class="absolute inset-x-0 top-0 z-30">
        <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="#top" class="font-display text-xl font-semibold text-white drop-shadow">
            Whata<span class="text-clay">Hotel</span>
          </a>
          <nav class="hidden items-center gap-7 text-sm font-medium text-white/90 md:flex">
            <a href="#directory" class="hover:text-white">Explore Homes</a>
            <a href="#why" class="hover:text-white">Why a Home</a>
            <a href="#how" class="hover:text-white">How It Works</a>
            <a
              href="#search"
              data-track="hero_cta"
              class="rounded-full bg-white px-4 py-2 text-ink hover:bg-sand"
            >
              Search Now
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section class="relative flex min-h-[92vh] items-center">
        <img src={HERO_IMG} alt="" class="absolute inset-0 h-full w-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/70"></div>
        <div class="relative mx-auto w-full max-w-7xl px-5 pt-24">
          <div class="max-w-2xl">
            <p class="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-white/80">
              WhataHotel · Homes Collection
            </p>
            <h1 class="font-display text-4xl leading-[1.05] text-white sm:text-6xl">
              Find More Space. Stay Somewhere Extraordinary.
            </h1>
            <p class="mt-5 max-w-xl text-lg text-white/85">
              Villas, residences, and private homes inside the world’s finest hotels — searchable,
              filterable, and ready when you are.
            </p>
            <div class="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#search"
                data-track="hero_cta"
                class="rounded-full bg-clay px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-clay/90"
              >
                Explore Homes
              </a>
              <div class="flex items-center gap-6 text-white/85">
                <div>
                  <div class="font-display text-2xl">32+</div>
                  <div class="text-xs uppercase tracking-wide">Properties</div>
                </div>
                <div>
                  <div class="font-display text-2xl">20+</div>
                  <div class="text-xs uppercase tracking-wide">Countries</div>
                </div>
                <div>
                  <div class="font-display text-2xl">24/7</div>
                  <div class="text-xs uppercase tracking-wide">Concierge</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search bar */}
      <section id="search" class="relative z-20 -mt-16 px-5">
        <div class="mx-auto max-w-5xl rounded-3xl border border-black/5 bg-white p-4 shadow-2xl sm:p-6">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div class="flex flex-1 items-center gap-3 rounded-full bg-sand px-5 py-3">
              <span class="text-black/40">⌕</span>
              <input
                id="search-input"
                type="search"
                placeholder="Destination, city, country, hotel, or property name…"
                class="w-full bg-transparent text-base outline-none placeholder:text-black/40"
                autocomplete="off"
              />
            </div>
            <select
              id="sort-select"
              class="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium outline-none"
            >
              <option value="featured">Featured first</option>
              <option value="price-asc">Price · low to high</option>
              <option value="price-desc">Price · high to low</option>
              <option value="name">Name · A–Z</option>
            </select>
          </div>

          {/* Type quick-filters */}
          <div id="type-chips" class="mt-4 flex flex-wrap gap-2">
            <button class="type-chip is-active" data-type="All">All</button>
            {PROPERTY_TYPES.map((t) => (
              <button class="type-chip" data-type={t}>
                {t}
              </button>
            ))}
          </div>

          {/* Collapsible feature filters */}
          <details class="mt-3">
            <summary class="cursor-pointer select-none text-sm font-medium text-clay">
              More filters
            </summary>
            <div id="feature-chips" class="mt-3 flex flex-wrap gap-2">
              {FEATURES.map((f) => (
                <button class="feature-chip" data-feature={f}>
                  {f}
                </button>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* Categories */}
      <section class="mx-auto max-w-7xl px-5 py-16">
        <h2 class="font-display text-3xl">Browse by category</h2>
        <p class="mt-2 text-black/60">Tap a category to jump straight into the directory.</p>
        <div class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <button
              class="category-card group relative aspect-[3/4] overflow-hidden rounded-2xl text-left"
              data-type={c.type}
              data-track="filter_selected"
              data-track-label={`category:${c.type}`}
            >
              <img
                src={`https://images.unsplash.com/${c.img}?auto=format&fit=crop&w=600&q=60`}
                alt={c.label}
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent"></div>
              <span class="absolute bottom-3 left-3 font-display text-lg text-white">{c.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Why Stay in a Home */}
      <section id="why" class="bg-sand py-16">
        <div class="mx-auto max-w-7xl px-5">
          <h2 class="font-display text-3xl">Why stay in a home</h2>
          <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div class="rounded-2xl bg-white p-6 shadow-sm">
                <div class="text-2xl text-clay">{b.i}</div>
                <h3 class="mt-3 font-display text-xl">{b.t}</h3>
                <p class="mt-2 text-sm text-black/60">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Room vs. Home */}
      <section class="bg-ink py-16 text-white">
        <div class="mx-auto max-w-6xl px-5">
          <h2 class="text-center font-display text-3xl">Hotel room vs. home</h2>
          <div class="mt-10 grid gap-6 md:grid-cols-2">
            <div class="rounded-2xl border border-white/10 p-7">
              <h3 class="font-display text-2xl text-white/70">A hotel room</h3>
              <ul class="mt-5 space-y-3 text-white/70">
                <li>· One room, one purpose</li>
                <li>· Everyone in separate rooms</li>
                <li>· No kitchen, dine out every meal</li>
                <li>· Priced per room, per night</li>
                <li>· Great for a night or two</li>
              </ul>
            </div>
            <div class="rounded-2xl border border-clay/40 bg-white/5 p-7 ring-1 ring-clay/30">
              <h3 class="font-display text-2xl text-clay">A WhataHotel home</h3>
              <ul class="mt-5 space-y-3">
                <li>✓ Living, dining, and multiple bedrooms</li>
                <li>✓ Everyone together under one roof</li>
                <li>✓ Full kitchen — cook or order in</li>
                <li>✓ Better value for groups and long stays</li>
                <li>✓ Hotel service, home comfort</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section class="mx-auto max-w-7xl px-5 py-16">
        <div class="flex items-end justify-between">
          <div>
            <h2 class="font-display text-3xl">Featured properties</h2>
            <p class="mt-2 text-black/60">Hand-picked homes our travelers love.</p>
          </div>
          <a href="#directory" class="hidden text-sm font-medium text-clay hover:underline sm:block">
            View all →
          </a>
        </div>
        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <PropertyCard p={p} />
          ))}
        </div>
      </section>

      {/* Full Property Directory */}
      <section id="directory" class="bg-sand py-16">
        <div class="mx-auto max-w-7xl px-5">
          <div class="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 class="font-display text-3xl">Full property directory</h2>
              <p class="mt-2 text-black/60">
                <span id="result-count">{directory.length}</span> homes ·
                <span id="active-filters" class="text-clay"> all destinations</span>
              </p>
            </div>
            <button id="clear-filters" class="hidden text-sm font-medium text-clay hover:underline">
              Clear all filters
            </button>
          </div>

          <div id="directory-grid" class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {directory.map((p) => (
              <PropertyCard p={p} />
            ))}
          </div>

          {/* Empty state */}
          <div id="empty-state" class="hidden py-20 text-center">
            <div class="font-display text-2xl">No homes match your search</div>
            <p class="mt-2 text-black/60">Try removing a filter or broadening your destination.</p>
            <button
              id="empty-clear"
              class="mt-6 rounded-full bg-clay px-6 py-3 font-semibold text-white hover:bg-clay/90"
            >
              Clear all filters
            </button>
          </div>
        </div>
      </section>

      {/* Video */}
      <section class="bg-ink py-16 text-white">
        <div class="mx-auto max-w-5xl px-5 text-center">
          <h2 class="font-display text-3xl">See the collection in motion</h2>
          <p class="mt-2 text-white/70">A ninety-second look inside our homes.</p>
          <div
            id="video-frame"
            class="relative mx-auto mt-8 aspect-video max-w-3xl cursor-pointer overflow-hidden rounded-3xl"
            data-video="ScMzIvxBSi4"
          >
            <img
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=70"
              alt="Play video"
              class="absolute inset-0 h-full w-full object-cover"
            />
            <div class="absolute inset-0 flex items-center justify-center bg-ink/40">
              <span class="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-3xl text-ink">
                ▶
              </span>
            </div>
          </div>
          <a
            href="#directory"
            data-track="video_cta"
            class="mt-8 inline-block rounded-full bg-clay px-7 py-3.5 font-semibold text-white hover:bg-clay/90"
          >
            Browse all homes
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" class="mx-auto max-w-7xl px-5 py-16">
        <h2 class="font-display text-3xl">How it works</h2>
        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div class="rounded-2xl border border-black/5 p-6">
              <div class="flex h-11 w-11 items-center justify-center rounded-full bg-forest font-display text-lg text-white">
                {s.n}
              </div>
              <h3 class="mt-4 font-display text-xl">{s.t}</h3>
              <p class="mt-2 text-sm text-black/60">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust bar */}
      <section class="border-y border-black/5 bg-sand py-8">
        <div class="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 text-center md:grid-cols-4">
          {[
            ['🌍', 'Worldwide'],
            ['⚡', 'Live Availability'],
            ['🔒', 'Secure Booking'],
            ['★', 'Trusted Expertise'],
          ].map(([i, t]) => (
            <div>
              <div class="text-2xl">{i}</div>
              <div class="mt-1 text-sm font-medium">{t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section class="relative py-24">
        <img src={CTA_IMG} alt="" class="absolute inset-0 h-full w-full object-cover" />
        <div class="absolute inset-0 bg-ink/60"></div>
        <div class="relative mx-auto max-w-3xl px-5 text-center text-white">
          <h2 class="font-display text-4xl">Your extraordinary stay is waiting</h2>
          <p class="mt-4 text-lg text-white/85">
            Search the collection and find the home that fits your whole trip.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#search"
              data-track="final_cta"
              class="rounded-full bg-clay px-7 py-3.5 font-semibold text-white hover:bg-clay/90"
            >
              Start searching
            </a>
            <a
              href="#directory"
              data-track="final_cta"
              class="rounded-full border border-white/60 px-7 py-3.5 font-semibold text-white hover:bg-white/10"
            >
              Browse directory
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer class="bg-ink py-12 text-white/70">
        <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <a href="#top" class="font-display text-lg text-white">
            Whata<span class="text-clay">Hotel</span> Homes
          </a>
          <p class="text-sm">© 2026 WhataHotel. Homes, villas & residences worldwide.</p>
        </div>
      </footer>

      <script src="/static/app.js"></script>
    </div>
  )
}
