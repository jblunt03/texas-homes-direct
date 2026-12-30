/**
 * Customize Home estimates and illustrative financing defaults.
 *
 * Delivery amounts below are Justin's confirmed Texas estimates by home type and distance.
 * Other dollar amounts are illustrative defaults he can swap. None of these figures is a lender offer.
 */

import {
  PAYMENT_DOWN_PAYMENT_PCT,
  PAYMENT_INSURANCE_MONTHLY,
  PAYMENT_TAX_ESCROW_MONTHLY,
} from '@/lib/paymentFormula'

export type CustomizeOptionId = 'skirting'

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
    rangeLabel: '$2,000 est.',
  },
]

/** Shown under Home base price. These items are in the base price, not paid add-ons. */
export const BASE_PRICE_INCLUDES = [
  { label: 'A/C included & installed', badge: '$7,000 value' },
  { label: 'Appliances' },
  { label: 'Trim out' },
  { label: 'Temporary wood steps' },
] as const

export function basePriceIncludeLabels(): string {
  return BASE_PRICE_INCLUDES.map((item) => ('badge' in item && item.badge ? `${item.label} (${item.badge})` : item.label)).join(', ')
}

export const DOWN_PAYMENT_OPTIONS = [
  { pct: 0, label: '0% down (if qualified)' },
  { pct: 5, label: '5% down', badge: 'default' },
  { pct: 10, label: '10% down' },
  { pct: 20, label: '20% down' },
] as const

export type DownPaymentPct = (typeof DOWN_PAYMENT_OPTIONS)[number]['pct']

export const DEFAULT_DOWN_PAYMENT_PCT: DownPaymentPct = PAYMENT_DOWN_PAYMENT_PCT
export const ESTIMATED_INSURANCE_MONTHLY = PAYMENT_INSURANCE_MONTHLY
export const ESTIMATED_TAX_ESCROW_MONTHLY = PAYMENT_TAX_ESCROW_MONTHLY

export type DeliveryHomeType = 'single' | 'double'

export type DeliveryBand = 'near' | 'metro' | 'farther' | 'far'

/**
 * Estimated delivery by Texas distance band and home type.
 * Single-Wide / Tiny Home: $5,000–$8,000. Double-Wide: $9,000–$14,000.
 * Justin can swap these bands and amounts.
 */
export const DELIVERY_BY_BAND: Record<DeliveryBand, { zone: string; single: number; double: number }> = {
  near: { zone: 'South/Central Texas', single: 5000, double: 9000 },
  metro: { zone: 'Houston/DFW', single: 6500, double: 11000 },
  farther: { zone: 'West/East Texas', single: 7200, double: 12500 },
  far: { zone: 'El Paso/Panhandle', single: 8000, double: 14000 },
}

/** Texas ZIP prefix (first 3 digits) to distance band. */
export const DELIVERY_BAND_BY_ZIP_PREFIX: Record<string, DeliveryBand> = {
  '733': 'near',
  '750': 'metro',
  '751': 'metro',
  '752': 'metro',
  '753': 'metro',
  '754': 'farther',
  '755': 'farther',
  '756': 'farther',
  '757': 'farther',
  '758': 'farther',
  '759': 'farther',
  '760': 'metro',
  '761': 'metro',
  '762': 'metro',
  '763': 'farther',
  '764': 'farther',
  '765': 'near',
  '766': 'near',
  '767': 'near',
  '768': 'farther',
  '769': 'farther',
  '770': 'metro',
  '771': 'metro',
  '772': 'metro',
  '773': 'metro',
  '774': 'metro',
  '775': 'metro',
  '776': 'farther',
  '777': 'farther',
  '778': 'near',
  '779': 'farther',
  '780': 'near',
  '781': 'near',
  '782': 'near',
  '783': 'farther',
  '784': 'farther',
  '785': 'farther',
  '786': 'near',
  '787': 'near',
  '788': 'near',
  '789': 'near',
  '790': 'far',
  '791': 'far',
  '792': 'farther',
  '793': 'farther',
  '794': 'farther',
  '795': 'farther',
  '796': 'farther',
  '797': 'farther',
  '798': 'farther',
  '799': 'far',
  '885': 'far',
}

export const SETUP_SEPARATE_NOTE = 'Setup is quoted separately and is not included in this estimate.'

export const FINANCING_DISCLOSURE =
  'Illustrative estimate only. Subject to lender, home type, and credit approval.'

export function optionTotal(selected: Record<CustomizeOptionId, boolean>): number {
  return CUSTOMIZE_OPTIONS.reduce((sum, opt) => sum + (selected[opt.id] ? opt.defaultAmount : 0), 0)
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
  zip: string
}

/** Returns a delivery estimate only after a valid 5-digit Texas ZIP is entered. */
export function deliveryEstimate(zip: string, homeType: DeliveryHomeType): DeliveryEstimate | null {
  if (!isTexasZip(zip)) return null
  const band = DELIVERY_BAND_BY_ZIP_PREFIX[zip.slice(0, 3)] ?? 'farther'
  const row = DELIVERY_BY_BAND[band]
  return { amount: homeType === 'double' ? row.double : row.single, zone: row.zone, zip }
}

export function deliveryHomeType(listing: { wideType?: string | null }): DeliveryHomeType {
  return listing.wideType === 'Double Wide' ? 'double' : 'single'
}
