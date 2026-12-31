import { paymentTermsPrefix } from '@/lib/paymentFormula'

/**
 * Short estimated-payment line. The visible footnote and the info dialog
 * render PaymentTermsLine, which adds the /terms link. This body is the
 * same sentence without the link, for the disclosure source check.
 */
export const PAYMENT_DISCLOSURE = {
  label: 'est.',
  title: 'Estimated Monthly Payment',
  body: `${paymentTermsPrefix()} See terms.`,
} as const

export const PACKAGE_PAYMENT_DISCLOSURE = {
  kind: 'package',
  label: 'est.',
  title: 'Estimated Monthly Payment',
  body: `${paymentTermsPrefix()} See terms.`,
} as const

export type PaymentDisclosure = typeof PAYMENT_DISCLOSURE | typeof PACKAGE_PAYMENT_DISCLOSURE
