/**
 * One payment formula for listing cards, listing pages, the calculator,
 * and Customize Home. Listed estimates use the lower credit tier.
 * Every tier adds the same monthly insurance and tax estimates.
 * Delivery and setup are not in the listing payment.
 */

export const PAYMENT_TERM_YEARS = 25
export const PAYMENT_INSURANCE_MONTHLY = 95
export const PAYMENT_TAX_ESCROW_MONTHLY = 140
export const PAYMENT_INSURANCE_ANNUAL = PAYMENT_INSURANCE_MONTHLY * 12
export const PAYMENT_TAX_ANNUAL = PAYMENT_TAX_ESCROW_MONTHLY * 12
export const PAYMENT_ZERO_DOWN_CREDIT = 680

export const CREDIT_TIERS = [
  {
    id: 'land',
    label: '680+ credit or own land',
    sublabel: 'Use your land as collateral',
    downPaymentPct: 0,
    apr: 7.89,
    termYears: PAYMENT_TERM_YEARS,
  },
  {
    id: 'mid',
    label: '575–679',
    downPaymentPct: 5,
    apr: 9.64,
    termYears: PAYMENT_TERM_YEARS,
  },
  {
    id: 'low',
    label: 'Under 575',
    downPaymentPct: 5,
    apr: 9.64,
    termYears: PAYMENT_TERM_YEARS,
  },
] as const

export type CreditTierId = (typeof CREDIT_TIERS)[number]['id']

/** Listed payments and the calculator default use the 575–679 tier. */
export const LISTED_CREDIT_TIER = CREDIT_TIERS[1]
export const ZERO_DOWN_TIER = CREDIT_TIERS[0]

export const PAYMENT_DOWN_PAYMENT_PCT = LISTED_CREDIT_TIER.downPaymentPct
export const PAYMENT_APR = LISTED_CREDIT_TIER.apr

export const DOWN_PAYMENT_OPTIONS = [
  { pct: 0, label: '0% down (680+ credit)' },
  { pct: 5, label: '5% down', badge: 'default' },
  { pct: 10, label: '10% down' },
  { pct: 20, label: '20% down' },
] as const

export type DownPaymentPct = (typeof DOWN_PAYMENT_OPTIONS)[number]['pct']

export function creditTierById(id: CreditTierId) {
  return CREDIT_TIERS.find((tier) => tier.id === id) ?? LISTED_CREDIT_TIER
}

export function aprForDownPayment(downPaymentPct: number): number {
  return downPaymentPct === 0 ? ZERO_DOWN_TIER.apr : LISTED_CREDIT_TIER.apr
}

export function amortizedPayment(principal: number, apr: number, years: number): number {
  if (principal <= 0) return 0
  const r = apr / 100 / 12
  const n = years * 12
  if (r === 0) return principal / n
  const factor = Math.pow(1 + r, n)
  return (principal * r * factor) / (factor - 1)
}

export function paymentBreakdown(
  price: number,
  downPaymentPct: number = PAYMENT_DOWN_PAYMENT_PCT,
  extras: number = 0,
  apr: number = aprForDownPayment(downPaymentPct),
  years: number = PAYMENT_TERM_YEARS,
  insuranceMonthly: number = PAYMENT_INSURANCE_MONTHLY,
  taxMonthly: number = PAYMENT_TAX_ESCROW_MONTHLY,
) {
  const total = price + extras
  const down = Math.round((total * downPaymentPct) / 100)
  const financed = Math.max(0, total - down)
  const principalInterest = amortizedPayment(financed, apr, years)
  return {
    down,
    financed,
    principalInterest,
    insuranceMonthly,
    taxMonthly,
    monthly: Math.round(principalInterest + insuranceMonthly + taxMonthly),
  }
}

/** Estimated monthly payment for a cash price, using the shared assumptions. */
export function estimatedMonthlyPayment(
  price: number,
  downPaymentPct: number = PAYMENT_DOWN_PAYMENT_PCT,
  extras: number = 0,
  apr: number = aprForDownPayment(downPaymentPct),
): number {
  return paymentBreakdown(price, downPaymentPct, extras, apr).monthly
}

export function paymentAssumptionText(): string {
  return `Listed estimates assume the ${LISTED_CREDIT_TIER.label} tier: ${LISTED_CREDIT_TIER.downPaymentPct}% down, a ${LISTED_CREDIT_TIER.termYears}-year term, and a ${LISTED_CREDIT_TIER.apr}% APR. The ${ZERO_DOWN_TIER.label} tier uses ${ZERO_DOWN_TIER.downPaymentPct}% down, a ${ZERO_DOWN_TIER.termYears}-year term, and a ${ZERO_DOWN_TIER.apr}% APR. Both include about $${PAYMENT_INSURANCE_MONTHLY} a month for insurance and about $${PAYMENT_TAX_ESCROW_MONTHLY} a month for tax escrow. Delivery and setup are quoted separately and are not included in the listed monthly estimate.`
}

/** Short line shown wherever a monthly payment appears. Numbers come from the constants above. */
export function paymentTermsPrefix(
  downPaymentPct: number = PAYMENT_DOWN_PAYMENT_PCT,
  apr: number = aprForDownPayment(downPaymentPct),
  years: number = PAYMENT_TERM_YEARS,
): string {
  return `Est. payment based on ${downPaymentPct}% down over ${years} yrs at ${apr}% APR, plus est. taxes and insurance.`
}
