import type { CSSProperties } from 'react'
import PaymentTermsLine from '@/components/PaymentTermsLine'

/**
 * The short payment terms line, shown under every card grid that can show a
 * monthly payment and under the payment on a listing page.
 *
 * Payment-mode only: always in the HTML, shown by CSS only while
 * <html data-price-mode="payment">.
 */
export default function PaymentFootnote({
  style,
}: {
  style?: CSSProperties
  disclosure?: unknown
}) {
  return (
    <div className="bmh-pm-pay-block" data-pm="pay" style={style}>
      <PaymentTermsLine />
    </div>
  )
}

/** True when a card can show a monthly payment (in payment mode). */
export function showsMonthlyPayment(listing: { monthlyPayment: number }): boolean {
  return listing.monthlyPayment > 0
}
