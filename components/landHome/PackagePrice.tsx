import { packageStartingAt } from '@/lib/packages'

/**
 * Land-home package price. Packages show a starting cash price only.
 * Monthly estimates were removed because they were based on earlier prices.
 */
export default function PackagePrice({
  price,
  variant = 'card',
}: {
  price: number
  variant?: 'card' | 'detail'
}) {
  return (
    <span className={`bmh-price bmh-price-${variant}`}>
      <span className="bmh-price-mode bmh-pm-cash-fixed" data-pm="cash">
        {variant === 'detail' && <span className="bmh-price-label bmh-price-label-top">Cash price</span>}
        <span className="bmh-price-figure">{packageStartingAt(price)}</span>
        <span className="bmh-price-label">Cash price</span>
      </span>
    </span>
  )
}
