// Simulated live inventory + residential keyword filter for the property page.
import type { Property } from '../data/properties'

export const RESIDENTIAL_KEYWORDS = [
  'residence',
  'villa',
  'home',
  'apartment',
  'condo',
  'estate',
  'cottage',
  'bungalow',
  'townhome',
  'townhouse',
  'penthouse',
  'suite with kitchen',
]

export interface Room {
  id: string
  name: string
  sleeps: number
  priceUSD: number
  size: string
}

export function isResidential(roomName: string): boolean {
  const n = roomName.toLowerCase()
  return RESIDENTIAL_KEYWORDS.some((k) => n.includes(k))
}

// Deterministic simulated inventory so the page is stable across reloads.
export function simulatedInventory(p: Property): Room[] {
  const base = p.startingFromUSD
  const rooms: Room[] = [
    { id: 'std', name: 'Standard King Room', sleeps: 2, priceUSD: Math.round(base * 0.55), size: '42 m²' },
    { id: 'jr', name: 'Junior Suite', sleeps: 2, priceUSD: Math.round(base * 0.72), size: '58 m²' },
    { id: 'oneb', name: `One-Bedroom Residence`, sleeps: 3, priceUSD: base, size: '95 m²' },
    { id: 'villa', name: `${p.bedrooms}-Bedroom ${p.types[0]}`, sleeps: p.bedrooms * 2, priceUSD: Math.round(base * 1.9), size: '210 m²' },
    { id: 'pent', name: 'Penthouse with Kitchen', sleeps: p.bedrooms * 2 + 2, priceUSD: Math.round(base * 2.6), size: '320 m²' },
    { id: 'suite', name: 'Executive Suite with Kitchen', sleeps: 4, priceUSD: Math.round(base * 1.35), size: '120 m²' },
  ]
  return rooms
}

export function residentialInventory(p: Property): { residential: Room[]; hiddenCount: number } {
  const all = simulatedInventory(p)
  const residential = all.filter((r) => isResidential(r.name))
  return { residential, hiddenCount: all.length - residential.length }
}
