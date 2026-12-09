/**
 * Private /shop-preview grid. Reads existing listing fields only.
 * Does not add, edit, or remove homes.
 *
 * Price buckets (cash price, dollars), chosen from the current inventory
 * ($49,000–$164,000, 57 new single-wides and double-wides):
 *   under $90,000        — 21 homes. A $65,000 cut matches only 3.
 *   $90,000–$139,999     — 27 homes
 *   $140,000 and up      — 9 homes
 *
 * Monthly payments are not calculated here. The repo has stored
 * monthlyPayment figures and a disclosure, but no calculator whose rate,
 * term, and down payment are all defined. See PAYMENT_PLACEHOLDER.
 */

export const SHOP_PREVIEW_PATH = '/shop-preview'

export const BRAND_PLACEHOLDER = '[Brand Name]'

/** Shown on every card. Rate, term, and down payment are not defined. */
export const PAYMENT_PLACEHOLDER = 'Est. monthly payment: [PLACEHOLDER - rate/term TBD]'

export const PRICE_LOW_MAX = 90000
export const PRICE_HIGH_MIN = 140000

export const PRICE_BUCKETS = [
  { id: 'under-90', label: 'Under $90K' },
  { id: '90-140', label: '$90K–$140K' },
  { id: '140-plus', label: '$140K+' },
] as const

export const SORTS = [
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'sqft-desc', label: 'Sq ft: largest first' },
  { id: 'sqft-asc', label: 'Sq ft: smallest first' },
  { id: 'beds-desc', label: 'Beds: most first' },
  { id: 'beds-asc', label: 'Beds: fewest first' },
] as const

export const DEFAULT_SORT: SortId = 'price-asc'

export type PriceId = (typeof PRICE_BUCKETS)[number]['id']
export type SortId = (typeof SORTS)[number]['id']
export type WideId = 'single' | 'double'

export interface ShopQuery {
  price: PriceId | null
  /** status === 'Active'. There is no separate quantity field. */
  stock: boolean
  wide: WideId | null
  beds: number | null
  sort: SortId
}

export interface ShopHome {
  slug: string
  title: string
  price: number
  beds: number
  baths: number
  sqft: number
  wideType: 'Single Wide' | 'Double Wide'
  /** First real photo. Floor plans are not photos. */
  image: string | null
  /** True when the listing status field is Active. */
  inStock: boolean
}

interface ShopSource {
  slug: string
  title: string
  price: number
  beds: number
  baths: number
  sqft: number
  type: string
  wideType?: string
  status?: string
  images: string[]
  floorplanUrl?: string
}

const PRICE_IDS: readonly string[] = PRICE_BUCKETS.map((b) => b.id)
const SORT_IDS: readonly string[] = SORTS.map((s) => s.id)

function one(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

export function parseShopQuery(raw: {
  price?: string | string[]
  stock?: string | string[]
  wide?: string | string[]
  beds?: string | string[]
  sort?: string | string[]
}): ShopQuery {
  const price = one(raw.price)
  const wide = one(raw.wide)
  const sort = one(raw.sort)
  const bedsNum = Number(one(raw.beds))
  const stock = one(raw.stock)
  return {
    price: price && PRICE_IDS.includes(price) ? (price as PriceId) : null,
    stock: stock === '1',
    wide: wide === 'single' || wide === 'double' ? wide : null,
    beds: Number.isInteger(bedsNum) && bedsNum >= 1 && bedsNum <= 9 ? bedsNum : null,
    sort: sort && SORT_IDS.includes(sort) ? (sort as SortId) : DEFAULT_SORT,
  }
}

export function shopHref(
  current: ShopQuery,
  patch: Partial<ShopQuery> = {},
): string {
  const next: ShopQuery = { ...current, ...patch }
  const params = new URLSearchParams()
  if (next.price) params.set('price', next.price)
  if (next.stock) params.set('stock', '1')
  if (next.wide) params.set('wide', next.wide)
  if (next.beds) params.set('beds', String(next.beds))
  if (next.sort !== DEFAULT_SORT) params.set('sort', next.sort)
  const search = params.toString()
  return search ? `${SHOP_PREVIEW_PATH}?${search}` : SHOP_PREVIEW_PATH
}

export function wideLabel(wide: ShopHome['wideType']): string {
  return wide === 'Single Wide' ? 'Single-Wide' : 'Double-Wide'
}

export function toShopHomes(listings: ShopSource[]): ShopHome[] {
  const homes: ShopHome[] = []
  for (const listing of listings) {
    if (listing.type !== 'new') continue
    if (listing.wideType !== 'Single Wide' && listing.wideType !== 'Double Wide') continue
    const photo = listing.images.find((src) => src && src !== listing.floorplanUrl) ?? null
    homes.push({
      slug: listing.slug,
      title: listing.title,
      price: listing.price,
      beds: listing.beds,
      baths: listing.baths,
      sqft: listing.sqft,
      wideType: listing.wideType,
      image: photo,
      inStock: listing.status === 'Active',
    })
  }
  return homes
}

function matchesPrice(price: number, bucket: PriceId): boolean {
  if (bucket === 'under-90') return price > 0 && price < PRICE_LOW_MAX
  if (bucket === '90-140') return price >= PRICE_LOW_MAX && price < PRICE_HIGH_MIN
  return price >= PRICE_HIGH_MIN
}

export function applyShopQuery(homes: ShopHome[], query: ShopQuery): ShopHome[] {
  const filtered = homes.filter((home) => {
    if (query.price && !matchesPrice(home.price, query.price)) return false
    if (query.stock && !home.inStock) return false
    if (query.wide === 'single' && home.wideType !== 'Single Wide') return false
    if (query.wide === 'double' && home.wideType !== 'Double Wide') return false
    if (query.beds != null && home.beds !== query.beds) return false
    return true
  })

  const direction = query.sort.endsWith('asc') ? 1 : -1
  const key: 'price' | 'sqft' | 'beds' = query.sort.startsWith('price')
    ? 'price'
    : query.sort.startsWith('sqft')
      ? 'sqft'
      : 'beds'

  return filtered.slice().sort((a, b) => {
    if (a[key] !== b[key]) return (a[key] - b[key]) * direction
    return a.title.localeCompare(b.title)
  })
}

export function bedOptions(homes: ShopHome[]): number[] {
  return Array.from(new Set(homes.map((home) => home.beds))).sort((a, b) => a - b)
}

export function filtersActive(query: ShopQuery): boolean {
  return Boolean(query.price || query.stock || query.wide || query.beds || query.sort !== DEFAULT_SORT)
}
