import type { Property } from '../data/properties'
import { residentialInventory } from '../lib/inventory'
import { properties } from '../data/properties'

export const PropertyPage = ({ p }: { p: Property }) => {
  const { residential, hiddenCount } = residentialInventory(p)
  const related = properties
    .filter((x) => x.slug !== p.slug && x.continent === p.continent)
    .slice(0, 3)

  return (
    <div id="top">
      {/* Header */}
      <header class="sticky top-0 z-30 border-b border-black/5 bg-white/90 backdrop-blur">
        <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="/" class="font-display text-xl font-semibold">
            Whata<span class="text-clay">Hotel</span>
          </a>
          <a href="/#directory" class="text-sm font-medium text-clay hover:underline">
            ← Back to directory
          </a>
        </div>
      </header>

      {/* Hero image */}
      <section class="relative h-[52vh] min-h-[360px]">
        <img src={p.image} alt={p.name} class="h-full w-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent"></div>
        <div class="absolute bottom-0 w-full">
          <div class="mx-auto max-w-6xl px-5 pb-8 text-white">
            <div class="flex flex-wrap gap-2">
              {p.types.map((t) => (
                <span class="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
            <h1 class="mt-3 font-display text-3xl sm:text-5xl">{p.name}</h1>
            <p class="mt-2 text-white/85">
              {p.hotel} · {p.city}, {p.region}, {p.country}
            </p>
          </div>
        </div>
      </section>

      <div class="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-3">
        {/* Main column */}
        <div class="lg:col-span-2">
          <p class="text-lg text-black/70">{p.blurb}</p>

          <div class="mt-6 flex flex-wrap gap-2">
            <span class="rounded-full bg-sand px-3 py-1.5 text-sm">{p.bedrooms} bedrooms</span>
            {p.features.map((f) => (
              <span class="rounded-full bg-sand px-3 py-1.5 text-sm">{f}</span>
            ))}
          </div>

          {/* Residential inventory */}
          <div class="mt-10">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h2 class="font-display text-2xl">Available residences</h2>
              {hiddenCount > 0 && (
                <span class="rounded-full bg-forest/10 px-3 py-1.5 text-xs font-medium text-forest">
                  {hiddenCount} standard room{hiddenCount > 1 ? 's' : ''} hidden — residential only
                </span>
              )}
            </div>

            <div class="mt-5 divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5">
              {residential.map((r) => (
                <div class="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <h3 class="font-display text-lg">{r.name}</h3>
                    <p class="mt-1 text-sm text-black/50">
                      Sleeps {r.sleeps} · {r.size}
                    </p>
                  </div>
                  <div class="flex items-center gap-5">
                    <div class="text-right">
                      <div class="font-display text-xl text-forest">${r.priceUSD}</div>
                      <div class="text-xs text-black/40">/ night</div>
                    </div>
                    <button
                      class="book-btn rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-white hover:bg-clay/90"
                      data-track="book_click"
                      data-property={p.name}
                      data-room={r.name}
                    >
                      Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p class="mt-3 text-xs text-black/40">
              Rates are simulated for demonstration. Wire a live inventory feed in production.
            </p>
          </div>
        </div>

        {/* Sticky booking aside */}
        <aside class="lg:col-span-1">
          <div class="sticky top-24 rounded-2xl border border-black/5 bg-white p-6 shadow-lg">
            <div class="text-sm text-black/40">Starting from</div>
            <div class="font-display text-3xl text-forest">${p.startingFromUSD}</div>
            <div class="text-xs text-black/40">per night</div>
            <button
              class="book-btn mt-5 w-full rounded-full bg-clay px-5 py-3 font-semibold text-white hover:bg-clay/90"
              data-track="book_click"
              data-property={p.name}
              data-room="Best available"
            >
              Check availability
            </button>
            <div class="mt-5 space-y-2 text-sm text-black/60">
              <div>✓ Residential inventory only</div>
              <div>✓ Full kitchen & living space</div>
              <div>✓ Hotel concierge & housekeeping</div>
            </div>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section class="bg-sand py-14">
          <div class="mx-auto max-w-6xl px-5">
            <h2 class="font-display text-2xl">More homes nearby</h2>
            <div class="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <a
                  href={`/property/${r.slug}`}
                  class="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div class="aspect-[4/3] overflow-hidden">
                    <img
                      src={r.image}
                      alt={r.name}
                      loading="lazy"
                      class="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </div>
                  <div class="p-4">
                    <h3 class="font-display text-lg">{r.name}</h3>
                    <p class="text-sm text-black/50">
                      {r.city}, {r.country}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer class="bg-ink py-10 text-center text-sm text-white/70">
        <a href="/" class="font-display text-lg text-white">
          Whata<span class="text-clay">Hotel</span> Homes
        </a>
        <p class="mt-2">© 2026 WhataHotel. Homes, villas & residences worldwide.</p>
      </footer>

      <script src="/static/app.js"></script>
    </div>
  )
}
