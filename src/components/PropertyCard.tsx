import type { Property } from '../data/properties'

export const PropertyCard = ({ p }: { p: Property }) => {
  return (
    <a
      href={`/property/${p.slug}`}
      class="property-card group block overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
      data-name={p.name.toLowerCase()}
      data-hotel={p.hotel.toLowerCase()}
      data-city={p.city.toLowerCase()}
      data-region={p.region.toLowerCase()}
      data-country={p.country.toLowerCase()}
      data-continent={p.continent.toLowerCase()}
      data-types={p.types.join(',')}
      data-features={p.features.join(',')}
      data-price={p.startingFromUSD}
      data-featured={p.featured ? '1' : '0'}
      data-track="property_card_clicked"
      data-track-label={p.name}
    >
      <div class="relative aspect-[4/3] overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {p.featured && (
          <span class="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-clay backdrop-blur">
            Featured
          </span>
        )}
        <span class="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {p.types[0]}
        </span>
      </div>
      <div class="p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="font-display text-lg leading-snug">{p.name}</h3>
            <p class="mt-0.5 text-sm text-black/50">
              {p.hotel} · {p.city}, {p.country}
            </p>
          </div>
          <div class="shrink-0 text-right">
            <div class="text-xs text-black/40">from</div>
            <div class="font-display text-lg text-forest">${p.startingFromUSD}</div>
            <div class="text-xs text-black/40">/ night</div>
          </div>
        </div>
        <p class="mt-3 line-clamp-2 text-sm text-black/60">{p.blurb}</p>
        <div class="mt-4 flex flex-wrap gap-1.5">
          <span class="rounded-full bg-sand px-2.5 py-1 text-xs text-ink/70">{p.bedrooms} bd</span>
          {p.features.slice(0, 3).map((f) => (
            <span class="rounded-full bg-sand px-2.5 py-1 text-xs text-ink/70">{f}</span>
          ))}
        </div>
      </div>
    </a>
  )
}
