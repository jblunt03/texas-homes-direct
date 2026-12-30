/**
 * What's included with a home's price depends on the price mode
 * (CLAUDE.md "What's included by price mode"):
 *   - cash mode and payment mode both leave delivery and setup off the list.
 *     Those costs are quoted separately and are not in the listed estimate.
 *
 * The stored `features` data is never changed; only what shows in cash mode.
 * validate_batch.py step 11h uses the same wording rule.
 */
export const CASH_EXCLUDED_RE = /\bdeliver(y|ed|ies)?\b|\bset[\s-]?up\b|\bturnkey\b/i

/** True for a features item that is quoted separately and is not shown as included. */
export function isDeliveryOrSetup(item: string): boolean {
  return CASH_EXCLUDED_RE.test(item)
}

export const INCLUDED_HEADING = 'Included in the price'

/** Shown under the included list in both price modes. */
export const CASH_DELIVERY_NOTE = 'Delivery and setup are quoted separately and are not included in the listed monthly estimate.'

/** Tiny homes are cash-only, so this note does not mention a monthly estimate. */
export const CASH_ONLY_DELIVERY_NOTE = 'Delivery and setup are quoted separately.'
