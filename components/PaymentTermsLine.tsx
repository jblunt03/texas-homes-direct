import Link from 'next/link'
import { paymentTermsPrefix } from '@/lib/paymentFormula'

/** One short terms line wherever a monthly payment is shown. */
export default function PaymentTermsLine({
  downPaymentPct,
  apr,
  years,
  className,
}: {
  downPaymentPct?: number
  apr?: number
  years?: number
  className?: string
}) {
  return (
    <p className={className ?? 'bmh-pay-footnote'} data-pay-terms="">
      {paymentTermsPrefix(downPaymentPct, apr, years)} See <Link href="/terms">terms</Link>.
    </p>
  )
}
