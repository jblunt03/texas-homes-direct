/**
 * One payment formula for listing cards, listing pages, the calculator,
 * and Customize Home. Assumptions: 5% down, 25 years, 9% APR, plus the
 * existing monthly insurance and tax-escrow estimates. Delivery and setup
 * are not in the listing payment. The calculator and Customize Home add only
 * selected add-ons. Call for a delivery and setup quote.
 *
 * Down payment choices for the calculator and Customize Home live here.
 * Listing estimates keep the 5% default and do not change when a visitor
 * picks another option on those tools.
 */

export const PAYMENT_DOWN_PAYMENT_PCT = 5
export const PAYMENT_TERM_YEARS = 25
export const PAYMENT_APR = 9
export const PAYMENT_INSURANCE_MONTHLY = 95
export const PAYMENT_TAX_ESCROW_MONTHLY = 140
export const PAYMENT_ZERO_DOWN_CREDIT = 680

export const DOWN_PAYMENT_OPTIONS = [
  { pct: 0, label: '0% down (680+ credit)' },
  { pct: 5, label: '5% down', badge: 'default' },
  { pct: 10, label: '10% down' },
  { pct: 20, label: '20% down' },
] as const

export type DownPaymentPct = (typeof DOWN_PAYMENT_OPTIONS)[number]['pct']

export function amortizedPayment(principal: number, apr: number, years: number): number {
  if (principal <= 0) return 0
  const r = apr / 100 / 12
  const n = years * 12
  if (r === 0) return principal / n
  const factor = Math.pow(1 + r, n)
  return (principal * r * factor) / (factor - 1)
}

/** Estimated monthly payment for a cash price, using the shared assumptions. */
export function estimatedMonthlyPayment(
  price: number,
  downPaymentPct: number = PAYMENT_DOWN_PAYMENT_PCT,
  extras: number = 0,
): number {
  const total = price + extras
  const down = Math.round((total * downPaymentPct) / 100)
  const financed = Math.max(0, total - down)
  const principalInterest = amortizedPayment(financed, PAYMENT_APR, PAYMENT_TERM_YEARS)
  return Math.round(principalInterest + PAYMENT_INSURANCE_MONTHLY + PAYMENT_TAX_ESCROW_MONTHLY)
}

export function paymentAssumptionText(): string {
  return `This estimate assumes ${PAYMENT_DOWN_PAYMENT_PCT}% down, a ${PAYMENT_TERM_YEARS}-year term, and a ${PAYMENT_APR}% APR. 0% down is available with ${PAYMENT_ZERO_DOWN_CREDIT}+ credit. It includes about $${PAYMENT_INSURANCE_MONTHLY} a month for insurance and about $${PAYMENT_TAX_ESCROW_MONTHLY} a month for tax escrow. Delivery and setup are quoted separately and are not included in the listed monthly estimate.`
}

/** Short line shown wherever a monthly payment appears. Numbers come from the constants above. */
export function paymentTermsPrefix(downPaymentPct: number = PAYMENT_DOWN_PAYMENT_PCT): string {
  return `Est. payment based on ${downPaymentPct}% down over ${PAYMENT_TERM_YEARS} yrs at ${PAYMENT_APR}% APR, plus est. taxes and insurance.`
}
