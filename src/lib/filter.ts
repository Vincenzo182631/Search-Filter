// Shared search / filter / sort logic used by both the SSR grid and the API.
import type { Property } from '../data/properties'

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'

export interface Query {
  q?: string
  type?: string
  features?: string[]
  sort?: SortKey
}

export function searchProperties(all: Property[], query: Query): Property[] {
  const q = (query.q ?? '').trim().toLowerCase()
  const type = query.type && query.type !== 'All' ? query.type : undefined
  const features = query.features ?? []

  let result = all.filter((p) => {
    if (type && !p.types.includes(type as any)) return false
    if (features.length && !features.every((f) => p.features.includes(f as any))) return false
    if (q) {
      const haystack = [
        p.name,
        p.hotel,
        p.city,
        p.region,
        p.country,
        p.continent,
        p.types.join(' '),
        p.features.join(' '),
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })

  result = sortProperties(result, query.sort ?? 'featured')
  return result
}

export function sortProperties(list: Property[], sort: SortKey): Property[] {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.startingFromUSD - b.startingFromUSD)
    case 'price-desc':
      return copy.sort((a, b) => b.startingFromUSD - a.startingFromUSD)
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    case 'featured':
    default:
      return copy.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1
        return a.startingFromUSD - b.startingFromUSD
      })
  }
}
