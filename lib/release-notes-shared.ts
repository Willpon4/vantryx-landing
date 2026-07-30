// Client-safe shared types + helpers (no fs/node imports here).
export const VALID_PRODUCTS = ['SCOUT', 'RELAY', 'Platform'] as const
export type Product = (typeof VALID_PRODUCTS)[number]

export interface ReleaseNoteMeta {
  slug: string
  title: string
  date: string // ISO yyyy-mm-dd
  products: Product[]
  summary: string
}

export function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
