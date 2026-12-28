'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Listing } from '@/lib/sampleListings'
import HomeCard from '@/components/ui/HomeCard'
import { formatCash } from '@/components/ListingPrice'
import IncludedWithBasePrice from '@/components/IncludedWithBasePrice'
import OptionalAddOns from '@/components/OptionalAddOns'
import { EMPTY_OPTIONS } from '@/components/QuoteSummary'
import { isTinyHome } from '@/lib/tinyHomes'
import {
  CREDIT_TIERS,
  CUSTOMIZE_OPTIONS,
  DEFAULT_CREDIT_TIER,
  DEFAULT_DOWN_PAYMENT_PCT,
  DOWN_PAYMENT_OPTIONS,
  ESTIMATED_INSURANCE_MONTHLY,
  ESTIMATED_TAX_ESCROW_MONTHLY,
  FINANCING_DISCLOSURE,
  SITE_IMPROVEMENTS_NOTE,
  creditTier,
  deliveryEstimate,
  isTexasZip,
  monthlyPayment,
  optionTotal,
  type CreditTierId,
  type CustomizeOptionId,
  type DeliveryHomeType,
  type DownPaymentPct,
} from '@/lib/customizeConfig'

const PRICE_MIN = 45000
const PRICE_MAX = 170000
const PRICE_DEFAULT = 95000
const TERM_YEARS = 20
const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'

function moneyMo(n: number) {
  return `${formatCash(Math.round(n))}/mo`
}

function matchesType(listing: Listing, homeType: DeliveryHomeType) {
  if (homeType === 'double') return listing.wideType === 'Double Wide'
  return listing.wideType !== 'Double Wide' || isTinyHome(listing)
}

export default function CalculatorClient({ listings }: { listings: Listing[] }) {
  const [price, setPrice] = useState(PRICE_DEFAULT)
  const [homeType, setHomeType] = useState<DeliveryHomeType>('single')
  const [downPaymentPct, setDownPaymentPct] = useState<DownPaymentPct>(DEFAULT_DOWN_PAYMENT_PCT)
  const [tierId, setTierId] = useState<CreditTierId>(DEFAULT_CREDIT_TIER)
  const [zip, setZip] = useState('')
  const [options, setOptions] = useState<Record<CustomizeOptionId, boolean>>({ ...EMPTY_OPTIONS })

  const delivery = deliveryEstimate(zip, homeType)
  const extras = optionTotal(options)
  const estimatedTotal = price + (delivery?.amount ?? 0) + extras
  const selectedAddons = CUSTOMIZE_OPTIONS.filter((opt) => options[opt.id])
  const downPayment = Math.round((estimatedTotal * downPaymentPct) / 100)
  const financed = Math.max(0, estimatedTotal - downPayment)
  const tier = creditTier(tierId)
  const principalInterest = monthlyPayment(financed, tier.illustrativeApr, TERM_YEARS)
  const monthlyTotal = principalInterest + ESTIMATED_INSURANCE_MONTHLY + ESTIMATED_TAX_ESCROW_MONTHLY

  const matches = useMemo(
    () =>
      listings
        .filter((l) => l.price > 0 && l.price <= price && matchesType(l, homeType))
        .slice()
        .sort((a, b) => b.price - a.price),
    [listings, price, homeType],
  )
  const browseHref =
    homeType === 'double' ? `/browse?type=double&max=${price}` : `/browse?max=${price}`

  function setPriceSafe(next: number) {
    if (!Number.isFinite(next)) return
    setPrice(Math.min(PRICE_MAX, Math.max(PRICE_MIN, Math.round(next))))
  }

  return (
    <div className="bg-white">
      <section className="bg-navy py-12 text-white sm:py-16">
        <div className="mx-auto w-full max-w-[1120px] px-5 lg:px-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Payment and affordability</p>
          <h1 className="m-0 text-4xl font-bold tracking-tight text-white sm:text-5xl">Payment calculator</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Estimate a home price, Texas delivery, and a monthly payment. Every figure here is an illustrative estimate.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-[1120px] gap-8 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
            <label htmlFor="calc-price" className="mb-2 block text-sm font-semibold text-navy">Home price</label>
            <input
              id="calc-price"
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={1000}
              value={price}
              onChange={(e) => setPriceSafe(Number(e.target.value))}
              className="w-full"
            />
            <input
              type="number"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={1000}
              value={price}
              onChange={(e) => setPriceSafe(Number(e.target.value))}
              className="mt-3 h-12 w-full rounded-xl border border-slate-200 px-3 text-[15px] text-navy"
              aria-label="Home price in dollars"
            />
            <p className="mb-0 mt-2 text-xs text-slate-600">Catalog range covered: {formatCash(PRICE_MIN)}–{formatCash(PRICE_MAX)}.</p>

            <fieldset className="mt-5 border-0 p-0">
              <legend className="mb-2 text-sm font-semibold text-navy">Home type</legend>
              <div className="flex flex-wrap gap-2">
                {([
                  ['single', 'Single-Wide / Tiny Home'],
                  ['double', 'Double-Wide'],
                ] as const).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={homeType === value}
                    onClick={() => setHomeType(value)}
                    className={`h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${ring} ${
                      homeType === value ? 'bg-navy text-white' : 'border border-slate-200 text-navy'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5 border-0 p-0">
              <legend className="mb-2 text-sm font-semibold text-navy">Down payment</legend>
              <div className="flex flex-wrap gap-2">
                {DOWN_PAYMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.pct}
                    type="button"
                    aria-pressed={downPaymentPct === opt.pct}
                    onClick={() => setDownPaymentPct(opt.pct)}
                    className={`h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${ring} ${
                      downPaymentPct === opt.pct ? 'bg-navy text-white' : 'border border-slate-200 text-navy'
                    }`}
                  >
                    {opt.pct === 0 ? '0% if qualified' : opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5 border-0 p-0">
              <legend className="mb-2 text-sm font-semibold text-navy">Credit class</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {CREDIT_TIERS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={tierId === opt.id}
                    onClick={() => setTierId(opt.id)}
                    className={`h-11 rounded-xl px-4 text-left text-sm font-semibold ${ring} ${
                      tierId === opt.id ? 'bg-navy text-white' : 'border border-slate-200 text-navy'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-5">
              <label htmlFor="calc-zip" className="mb-1 block text-sm font-semibold text-navy">What&rsquo;s your ZIP code?</label>
              <input
                id="calc-zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={zip}
                onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                placeholder="Enter Texas ZIP"
                className="h-12 w-full rounded-xl border border-slate-200 px-3 text-[15px] text-navy"
              />
              <p className="mb-0 mt-2 text-sm text-slate-600">
                {delivery
                  ? `ZIP ${delivery.zip} is in Texas (${delivery.zone}).`
                  : 'Enter Texas ZIP'}
              </p>
            </div>

            <OptionalAddOns
              options={options}
              onToggle={(id) => setOptions((prev) => ({ ...prev, [id]: !prev[id] }))}
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-navy-50 p-5">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Price breakdown</p>
              <dl className="m-0 mt-3 grid gap-2 text-sm text-navy">
                <div className="flex justify-between gap-3"><dt>Home base price</dt><dd className="m-0">{formatCash(price)}</dd></div>
                <IncludedWithBasePrice />
                <div className="flex justify-between gap-3">
                  <dt>+ {delivery ? `Estimated delivery (ZIP ${delivery.zip})` : 'Estimated delivery'}</dt>
                  <dd className="m-0">{delivery ? formatCash(delivery.amount) : 'Enter Texas ZIP'}</dd>
                </div>
                {selectedAddons.map((opt) => (
                  <div key={opt.id} className="flex justify-between gap-3">
                    <dt>+ {opt.label}</dt>
                    <dd className="m-0">{formatCash(opt.defaultAmount)}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-3 border-t border-slate-200 pt-2 text-base font-bold">
                  <dt>= Estimated total</dt>
                  <dd className="m-0">{formatCash(estimatedTotal)}</dd>
                </div>
              </dl>
              <p className="mb-0 mt-3 text-sm font-semibold text-navy">Site improvements not included</p>
              <p className="mb-0 mt-1 text-xs leading-relaxed text-slate-600">{SITE_IMPROVEMENTS_NOTE}</p>
            </div>

            <div className="rounded-2xl bg-navy-50 p-5">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Monthly payment breakdown</p>
              <dl className="m-0 mt-3 grid gap-2 text-sm text-navy">
                <div className="flex justify-between gap-3"><dt>Principal &amp; Interest</dt><dd className="m-0">{moneyMo(principalInterest)}</dd></div>
                <div className="flex justify-between gap-3"><dt>+ Estimated insurance</dt><dd className="m-0">{moneyMo(ESTIMATED_INSURANCE_MONTHLY)}</dd></div>
                <div className="flex justify-between gap-3"><dt>+ Estimated property taxes / escrow</dt><dd className="m-0">{moneyMo(ESTIMATED_TAX_ESCROW_MONTHLY)}</dd></div>
                <div className="flex justify-between gap-3 border-t border-slate-200 pt-2 text-base font-bold">
                  <dt>= Estimated monthly payment</dt>
                  <dd className="m-0">{moneyMo(monthlyTotal)}</dd>
                </div>
              </dl>
              <p className="mb-0 mt-3 text-xs leading-relaxed text-slate-600">{FINANCING_DISCLOSURE}</p>
              <p className="mb-0 mt-2 text-xs text-slate-500">
                Illustrative {TERM_YEARS}-year term, {downPaymentPct}% down ({formatCash(downPayment)}), credit class {tier.label}.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <p className="m-0 text-lg font-bold text-navy">
                {matches.length} {matches.length === 1 ? 'home' : 'homes'} in the catalog fit this price and type.
              </p>
              <Link
                href={browseHref}
                className={`mt-4 inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-red px-6 text-[15px] font-semibold text-white no-underline ${ring}`}
              >
                See matching homes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {matches.length > 0 && (
        <section className="bg-slate-50 py-12" aria-labelledby="calc-matches-h">
          <div className="mx-auto w-full max-w-[1120px] px-5 lg:px-8">
            <h2 id="calc-matches-h" className="m-0 mb-6 text-2xl font-bold text-navy">Homes that fit this estimate</h2>
            <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {matches.slice(0, 4).map((listing) => (
                <li key={listing.id}>
                  <HomeCard listing={listing} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  )
}
