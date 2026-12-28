/**
 * Customize Home estimates and illustrative financing defaults.
 *
 * PLACEHOLDER NUMBERS — Justin should replace these with confirmed figures.
 * Every dollar amount here is an estimate, not a quoted price or lender offer.
 */

export type CustomizeOptionId = 'skirting' | 'ac' | 'steps'

export type CustomizeOption = {
  id: CustomizeOptionId
  label: string
  /** Estimated default added when the option is toggled on. */
  defaultAmount: number
  rangeLabel: string
  note?: string
}

export const CUSTOMIZE_OPTIONS: CustomizeOption[] = [
  {
    id: 'skirting',
    label: 'Skirting',
    defaultAmount: 2000,
    rangeLabel: 'Est. $1,500–$3,000',
  },
  {
    id: 'ac',
    label: 'A/C',
    defaultAmount: 0,
    rangeLabel: 'Est. $0 unless an upgrade is added',
    note: 'Placeholder. Confirm whether A/C is already in the starting price before charging an add-on.',
  },
  {
    id: 'steps',
    label: 'Steps',
    defaultAmount: 250,
    rangeLabel: 'Est. $0–$500',
  },
]

export const DOWN_PAYMENT_OPTIONS = [
  { pct: 0, label: '0% down (if qualified)' },
  { pct: 5, label: '5% down', badge: 'default' },
  { pct: 10, label: '10% down' },
  { pct: 20, label: '20% down' },
] as const

export type DownPaymentPct = (typeof DOWN_PAYMENT_OPTIONS)[number]['pct']

export const DEFAULT_DOWN_PAYMENT_PCT: DownPaymentPct = 5

export const TERM_YEARS = [15, 20, 25] as const

export type CreditTierId = 'excellent' | 'good' | 'fair' | 'review'

export type CreditTier = {
  id: CreditTierId
  label: string
  /** Illustrative APR percent. Justin can swap these bands and rates. */
  illustrativeApr: number
}

export const CREDIT_TIERS: CreditTier[] = [
  { id: 'excellent', label: '720+', illustrativeApr: 7.49 },
  { id: 'good', label: '669–719', illustrativeApr: 8.99 },
  { id: 'fair', label: '620–668', illustrativeApr: 10.99 },
  { id: 'review', label: 'Under 620', illustrativeApr: 12.99 },
]

export const DEFAULT_CREDIT_TIER: CreditTierId = 'good'

/** Statewide baseline shown before a valid Texas ZIP is entered. */
export const BASELINE_DELIVERY_ESTIMATE = 4500

/**
 * Estimated delivery by Texas ZIP prefix (first 3 digits).
 * Placeholder regional amounts — Justin can swap these easily.
 */
export const DELIVERY_ESTIMATE_BY_ZIP_PREFIX: Record<string, { zone: string; amount: number }> = {
  '733': { zone: 'Central Texas', amount: 4200 },
  '750': { zone: 'Dallas–Fort Worth', amount: 4800 },
  '751': { zone: 'Dallas–Fort Worth', amount: 4800 },
  '752': { zone: 'Dallas–Fort Worth', amount: 4800 },
  '753': { zone: 'Dallas–Fort Worth', amount: 4800 },
  '754': { zone: 'Northeast Texas', amount: 5200 },
  '755': { zone: 'Northeast Texas', amount: 5400 },
  '756': { zone: 'East Texas', amount: 5400 },
  '757': { zone: 'East Texas', amount: 5200 },
  '758': { zone: 'East Texas', amount: 5000 },
  '759': { zone: 'East Texas', amount: 5400 },
  '760': { zone: 'North Central Texas', amount: 4600 },
  '761': { zone: 'North Central Texas', amount: 4600 },
  '762': { zone: 'North Central Texas', amount: 4800 },
  '763': { zone: 'North Texas', amount: 5400 },
  '764': { zone: 'North Central Texas', amount: 5000 },
  '765': { zone: 'Central Texas', amount: 4400 },
  '766': { zone: 'Central Texas', amount: 4600 },
  '767': { zone: 'Central Texas', amount: 4400 },
  '768': { zone: 'West Central Texas', amount: 5600 },
  '769': { zone: 'West Central Texas', amount: 5800 },
  '770': { zone: 'Houston', amount: 5000 },
  '771': { zone: 'Houston', amount: 5000 },
  '772': { zone: 'Houston', amount: 5000 },
  '773': { zone: 'Houston', amount: 5000 },
  '774': { zone: 'Houston', amount: 5000 },
  '775': { zone: 'Houston', amount: 5200 },
  '776': { zone: 'Southeast Texas', amount: 5400 },
  '777': { zone: 'Southeast Texas', amount: 5400 },
  '778': { zone: 'Brazos Valley', amount: 4600 },
  '779': { zone: 'Gulf Coast', amount: 5000 },
  '780': { zone: 'South Texas', amount: 4200 },
  '781': { zone: 'South Texas', amount: 4000 },
  '782': { zone: 'San Antonio', amount: 4000 },
  '783': { zone: 'Coastal Bend', amount: 4800 },
  '784': { zone: 'Coastal Bend', amount: 4800 },
  '785': { zone: 'Rio Grande Valley', amount: 5200 },
  '786': { zone: 'Central Texas', amount: 4200 },
  '787': { zone: 'Austin', amount: 4200 },
  '788': { zone: 'Southwest Texas', amount: 5000 },
  '789': { zone: 'Central Texas', amount: 4400 },
  '790': { zone: 'Panhandle', amount: 6800 },
  '791': { zone: 'Panhandle', amount: 6800 },
  '792': { zone: 'South Plains', amount: 6400 },
  '793': { zone: 'South Plains', amount: 6400 },
  '794': { zone: 'South Plains', amount: 6200 },
  '795': { zone: 'West Texas', amount: 6200 },
  '796': { zone: 'West Texas', amount: 6000 },
  '797': { zone: 'West Texas', amount: 7000 },
  '798': { zone: 'Far West Texas', amount: 7400 },
  '799': { zone: 'El Paso', amount: 7600 },
  '885': { zone: 'El Paso', amount: 7600 },
}

/** Illustrative monthly insurance estimate. Justin can swap this. */
export const ESTIMATED_INSURANCE_MONTHLY = 95

/** Illustrative monthly property-tax / escrow estimate. Justin can swap this. */
export const ESTIMATED_TAX_ESCROW_MONTHLY = 140

export const SITE_IMPROVEMENTS_NOTE =
  'Site improvements not included. Site prep, utilities, septic/well, and permits are quoted separately.'

export const FINANCING_DISCLOSURE =
  'Illustrative estimate only. Subject to lender, home type, and credit approval.'

export function creditTier(id: CreditTierId): CreditTier {
  return CREDIT_TIERS.find((t) => t.id === id) ?? CREDIT_TIERS[1]
}

export function optionTotal(selected: Record<CustomizeOptionId, boolean>): number {
  return CUSTOMIZE_OPTIONS.reduce((sum, opt) => sum + (selected[opt.id] ? opt.defaultAmount : 0), 0)
}

export function monthlyPayment(principal: number, apr: number, years: number): number {
  if (principal <= 0) return 0
  const r = apr / 100 / 12
  const n = years * 12
  if (r === 0) return principal / n
  const factor = Math.pow(1 + r, n)
  return (principal * r * factor) / (factor - 1)
}

/** Texas ZIP codes: 73301, 73344, 75001–79999, and 88510–88595. */
export function isTexasZip(zip: string): boolean {
  if (!/^\d{5}$/.test(zip)) return false
  const n = Number(zip)
  return n === 73301 || n === 73344 || (n >= 75001 && n <= 79999) || (n >= 88510 && n <= 88595)
}

export type DeliveryEstimate = {
  amount: number
  zone: string
  source: 'baseline' | 'zip'
}

export function deliveryEstimate(zip: string): DeliveryEstimate {
  if (isTexasZip(zip)) {
    const prefix = zip.slice(0, 3)
    const row = DELIVERY_ESTIMATE_BY_ZIP_PREFIX[prefix]
    if (row) return { amount: row.amount, zone: row.zone, source: 'zip' }
  }
  return { amount: BASELINE_DELIVERY_ESTIMATE, zone: 'Texas baseline', source: 'baseline' }
}
