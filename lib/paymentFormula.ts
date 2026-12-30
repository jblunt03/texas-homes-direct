/**
 * One payment formula for listing cards, listing pages, the calculator,
 * and Customize Home. Assumptions: 5% down, 25 years, 9% APR, plus the
 * existing monthly insurance and tax-escrow estimates. Delivery and add-ons
 * are not in the listing payment. The calculator adds them only after the
 * buyer enters a ZIP or turns an add-on on.
 */

export const PAYMENT_DOWN_PAYMENT_PCT = 5
export const PAYMENT_TERM_YEARS = 25
export const PAYMENT_APR = 9
export const PAYMENT_INSURANCE_MONTHLY = 95
export const PAYMENT_TAX_ESCROW_MONTHLY = 140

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
  return `This estimate assumes ${PAYMENT_DOWN_PAYMENT_PCT}% down, a ${PAYMENT_TERM_YEARS}-year term, and a ${PAYMENT_APR}% APR. It includes about $${PAYMENT_INSURANCE_MONTHLY} a month for insurance and about $${PAYMENT_TAX_ESCROW_MONTHLY} a month for tax escrow. Delivery and setup are not in the listing payment. They are quoted separately, or included in the estimated monthly payment if you finance.`
}
