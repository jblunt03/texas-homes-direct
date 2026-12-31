/**
 * Customize Home and calculator add-on defaults.
 * Dollar amounts are illustrative defaults. None of these figures is a lender offer.
 */

import {
  DOWN_PAYMENT_OPTIONS,
  PAYMENT_DOWN_PAYMENT_PCT,
  PAYMENT_INSURANCE_MONTHLY,
  PAYMENT_TAX_ESCROW_MONTHLY,
  type DownPaymentPct,
} from '@/lib/paymentFormula'

export { DOWN_PAYMENT_OPTIONS, type DownPaymentPct }

export type CustomizeOptionId = 'skirting'

export type CustomizeOption = {
  id: CustomizeOptionId
  label: string
  /** Estimated default added when the option is toggled on. */
  defaultAmount: number
  rangeLabel: string
  note?: string
}

/** Set true to show the Customize Home add-on box again. The calculator still uses CUSTOMIZE_OPTIONS. */
export const CUSTOMIZE_ADDONS_VISIBLE = false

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

export const DEFAULT_DOWN_PAYMENT_PCT: DownPaymentPct = PAYMENT_DOWN_PAYMENT_PCT
export const ESTIMATED_INSURANCE_MONTHLY = PAYMENT_INSURANCE_MONTHLY
export const ESTIMATED_TAX_ESCROW_MONTHLY = PAYMENT_TAX_ESCROW_MONTHLY

export type DeliveryHomeType = 'single' | 'double'

export const SETUP_SEPARATE_NOTE =
  'Site prep, utilities, septic/well, and permits are quoted separately.'

export function optionTotal(selected: Record<CustomizeOptionId, boolean>): number {
  return CUSTOMIZE_OPTIONS.reduce((sum, opt) => sum + (selected[opt.id] ? opt.defaultAmount : 0), 0)
}
