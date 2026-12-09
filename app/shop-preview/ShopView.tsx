import Image from 'next/image'
import Link from 'next/link'
import { formatCash } from '@/components/ListingPrice'
import LeadFormButton from './LeadFormButton'
import {
  BRAND_PLACEHOLDER,
  PAYMENT_PLACEHOLDER,
  PRICE_BUCKETS,
  SHOP_PREVIEW_PATH,
  SORTS,
  filtersActive,
  shopHref,
  wideLabel,
  type ShopHome,
  type ShopQuery,
  type SortId,
} from '@/lib/shopPreview'

export default function ShopView({
  homes,
  total,
  query,
  beds,
}: {
  homes: ShopHome[]
  total: number
  query: ShopQuery
  beds: number[]
}) {
  const sortLabel = SORTS.find((sort) => sort.id === query.sort)?.label ?? 'Sort'
  const active = filtersActive(query)

  return (
    <div
      className="sp"
      data-shop-preview=""
      data-shop-count={homes.length}
      data-shop-total={total}
    >
      <header className="sp-top">
        <div className="sp-top-inner">
          <p className="sp-wordmark">{BRAND_PLACEHOLDER}</p>
          <p className="sp-logo-note">Logo: [PLACEHOLDER]</p>
        </div>
      </header>

      <main className="sp-main">
        <h1>Shop</h1>
        <p className="sp-lead">
          New single-wide and double-wide homes. Filter the grid, then ask about a home.
        </p>
        <p className="sp-pay-note">
          {PAYMENT_PLACEHOLDER}. Rate, term, and down payment are not defined, so no
          monthly payment is calculated.
        </p>

        <div className="sp-tools">
          <div className="sp-chips">
            <div className="sp-chip-row" role="group" aria-label="Price">
              <span className="sp-chip-label">Price</span>
              {PRICE_BUCKETS.map((bucket) => {
                const on = query.price === bucket.id
                return (
                  <Link
                    key={bucket.id}
                    href={shopHref(query, { price: on ? null : bucket.id })}
                    className={on ? 'sp-chip sp-chip-on' : 'sp-chip'}
                    aria-current={on ? 'true' : undefined}
                    data-chip={`price-${bucket.id}`}
                  >
                    {bucket.label}
                  </Link>
                )
              })}
            </div>

            <div className="sp-chip-row" role="group" aria-label="Availability and type">
              <span className="sp-chip-label">Type</span>
              <Link
                href={shopHref(query, { stock: !query.stock })}
                className={query.stock ? 'sp-chip sp-chip-on' : 'sp-chip'}
                aria-current={query.stock ? 'true' : undefined}
                data-chip="stock"
              >
                In stock
              </Link>
              <Link
                href={shopHref(query, { wide: query.wide === 'single' ? null : 'single' })}
                className={query.wide === 'single' ? 'sp-chip sp-chip-on' : 'sp-chip'}
                aria-current={query.wide === 'single' ? 'true' : undefined}
                data-chip="single"
              >
                Single-Wide
              </Link>
              <Link
                href={shopHref(query, { wide: query.wide === 'double' ? null : 'double' })}
                className={query.wide === 'double' ? 'sp-chip sp-chip-on' : 'sp-chip'}
                aria-current={query.wide === 'double' ? 'true' : undefined}
                data-chip="double"
              >
                Double-Wide
              </Link>
            </div>

            <div className="sp-chip-row" role="group" aria-label="Bedrooms">
              <span className="sp-chip-label">Bedrooms</span>
              {beds.map((bed) => {
                const on = query.beds === bed
                const label = bed === 1 ? '1 Bed' : `${bed} Beds`
                return (
                  <Link
                    key={bed}
                    href={shopHref(query, { beds: on ? null : bed })}
                    className={on ? 'sp-chip sp-chip-on' : 'sp-chip'}
                    aria-current={on ? 'true' : undefined}
                    data-chip={`beds-${bed}`}
                  >
                    {label}
                  </Link>
                )
              })}
            </div>
          </div>

          <details className="sp-sort">
            <summary aria-label={`Sort, currently ${sortLabel}`}>Sort: {sortLabel}</summary>
            <div className="sp-sort-menu" role="list">
              {SORTS.map((sort) => (
                <Link
                  key={sort.id}
                  href={shopHref(query, { sort: sort.id as SortId })}
                  aria-current={query.sort === sort.id ? 'true' : undefined}
                  role="listitem"
                  data-sort={sort.id}
                >
                  {sort.label}
                </Link>
              ))}
            </div>
          </details>
        </div>

        <div className="sp-results">
          <p className="sp-count" data-shop-count={homes.length}>
            {homes.length === total
              ? `${homes.length} homes`
              : `${homes.length} of ${total} homes`}
          </p>
          {active ? (
            <Link href={SHOP_PREVIEW_PATH} className="sp-reset">
              Reset
            </Link>
          ) : (
            <span className="sp-reset" aria-disabled="true">
              Reset
            </span>
          )}
        </div>

        {homes.length === 0 ? (
          <div className="sp-empty">
            <h2>No homes match these filters.</h2>
            <p>Clear a chip or reset to see the full grid.</p>
            <Link href={SHOP_PREVIEW_PATH} className="sp-reset">
              Reset filters
            </Link>
          </div>
        ) : (
          <ul className="sp-grid">
            {homes.map((home, index) => (
              <li key={home.slug} className="sp-card" data-home-card={home.slug}>
                <Link href={`/homes/${home.slug}`} className="sp-photo" tabIndex={-1} aria-hidden="true">
                  {home.image ? (
                    <Image
                      src={home.image}
                      alt=""
                      fill
                      priority={index < 4}
                      sizes="(max-width: 699px) 100vw, (max-width: 1023px) 50vw, 360px"
                    />
                  ) : (
                    <span className="sp-photo-empty">No photo on file</span>
                  )}
                </Link>
                <div className="sp-card-body">
                  <h2 className="sp-title">
                    <Link href={`/homes/${home.slug}`}>{home.title}</Link>
                  </h2>
                  <p className="sp-type">{wideLabel(home.wideType)}</p>
                  <p className="sp-specs">
                    {home.beds} {home.beds === 1 ? 'bed' : 'beds'}
                    {' · '}
                    {home.baths} {home.baths === 1 ? 'bath' : 'baths'}
                    {' · '}
                    {home.sqft.toLocaleString('en-US')} sq ft
                  </p>
                  <p className="sp-price">
                    {home.price > 0 ? `Starting at ${formatCash(home.price)}` : 'Starting at [PRICE MISSING]'}
                  </p>
                  <p className="sp-payment">{PAYMENT_PLACEHOLDER}</p>
                  <div className="sp-actions">
                    <LeadFormButton
                      label="Request info"
                      homeTitle={home.title}
                      intent="request-info"
                      variant="primary"
                    />
                    <LeadFormButton
                      label="Schedule a tour"
                      homeTitle={home.title}
                      intent="schedule-tour"
                      variant="secondary"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="sp-footer">
        <div className="sp-footer-inner">
          <p className="sp-wordmark">{BRAND_PLACEHOLDER}</p>
          <p>Private shop preview. New single-wide and double-wide homes only.</p>
          <p>This page uses its own header and footer.</p>
        </div>
      </footer>
    </div>
  )
}
