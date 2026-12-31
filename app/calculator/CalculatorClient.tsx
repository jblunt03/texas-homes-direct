'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import type { Listing } from '@/lib/sampleListings'
import { formatCash } from '@/components/ListingPrice'
import PaymentDonut from '@/components/PaymentDonut'
import PaymentTermsLine from '@/components/PaymentTermsLine'
import SiteLeadForm from '@/components/SiteLeadForm'
import {
  LISTED_CREDIT_TIER,
  PAYMENT_INSURANCE_ANNUAL,
  PAYMENT_TAX_ANNUAL,
  ZERO_DOWN_TIER,
  amortizedPayment,
} from '@/lib/paymentFormula'

const PRICE_DEFAULT = 89000
const TERM_OPTIONS = [10, 15, 20, 23, 25, 30] as const
const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'

function homeKey(value: string) {
  return value.trim().toLowerCase().replace(/^the-/, '')
}

function findHome(listings: Listing[], query: string | null) {
  if (!query) return null
  const key = homeKey(query)
  return (
    listings.find((listing) => listing.slug === query) ||
    listings.find((listing) => homeKey(listing.slug) === key || homeKey(listing.slug).startsWith(`${key}-`)) ||
    listings.find((listing) => homeKey(listing.title.replace(/\s+/g, '-')) === key) ||
    null
  )
}

function Field({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  hint,
  prefix,
  suffix,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  hint?: string
  prefix?: string
  suffix?: string
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-navy">{label}</label>
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
      <input
        id={`${id}-slider`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, value))}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} slider`}
        className="w-full accent-navy"
      />
      <div className="mt-2 flex items-center gap-2">
        {prefix ? <span className="text-sm font-semibold text-navy">{prefix}</span> : null}
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-12 w-full rounded-xl border border-slate-200 px-3 text-[15px] text-navy"
        />
        {suffix ? <span className="text-sm font-semibold text-navy">{suffix}</span> : null}
      </div>
    </div>
  )
}

export default function CalculatorClient({ listings }: { listings: Listing[] }) {
  const params = useSearchParams()
  const homeQuery = params.get('home')
  const priceQuery = params.get('price')
  const matched = useMemo(() => findHome(listings, homeQuery), [listings, homeQuery])

  const [price, setPrice] = useState(PRICE_DEFAULT)
  const [down, setDown] = useState(Math.round(PRICE_DEFAULT * LISTED_CREDIT_TIER.downPaymentPct / 100))
  const [rate, setRate] = useState<number>(LISTED_CREDIT_TIER.apr)
  const [term, setTerm] = useState<number>(LISTED_CREDIT_TIER.termYears)
  const [taxAnnual, setTaxAnnual] = useState(PAYMENT_TAX_ANNUAL)
  const [insuranceAnnual, setInsuranceAnnual] = useState(PAYMENT_INSURANCE_ANNUAL)
  const [chip, setChip] = useState<'zero' | 'under' | null>('under')

  useEffect(() => {
    const fromQuery = priceQuery ? Number(priceQuery) : NaN
    const nextPrice = matched?.price || (Number.isFinite(fromQuery) && fromQuery > 0 ? fromQuery : PRICE_DEFAULT)
    setPrice(nextPrice)
    setDown(Math.round(nextPrice * LISTED_CREDIT_TIER.downPaymentPct / 100))
    setRate(LISTED_CREDIT_TIER.apr)
    setTerm(LISTED_CREDIT_TIER.termYears)
    setChip('under')
  }, [matched, priceQuery])

  const downPct = price > 0 ? (down / price) * 100 : 0
  const financed = Math.max(0, price - down)
  const principalInterest = amortizedPayment(financed, rate, term)
  const taxMonthly = taxAnnual / 12
  const insuranceMonthly = insuranceAnnual / 12
  const monthly = Math.round(principalInterest + taxMonthly + insuranceMonthly)

  function applyChip(kind: 'zero' | 'under') {
    const tier = kind === 'zero' ? ZERO_DOWN_TIER : LISTED_CREDIT_TIER
    setChip(kind)
    setDown(Math.round(price * tier.downPaymentPct / 100))
    setRate(tier.apr)
    setTerm(tier.termYears)
  }

  function setPriceSafe(next: number) {
    if (!Number.isFinite(next)) return
    const value = Math.max(0, Math.round(next))
    setPrice(value)
    if (chip === 'zero') setDown(0)
    else if (chip === 'under') setDown(Math.round(value * LISTED_CREDIT_TIER.downPaymentPct / 100))
    else setDown((current) => Math.min(current, value))
  }

  return (
    <div className="bg-white">
      <section className="bg-navy py-12 text-white sm:py-16">
        <div className="mx-auto w-full max-w-[1120px] px-5 lg:px-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Payment calculator</p>
          <h1 className="m-0 text-4xl font-bold tracking-tight text-white sm:text-5xl">Estimate a monthly payment</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {matched ? `Showing ${matched.title}.` : 'Adjust the price, down payment, rate, and term.'} Call for a delivery and setup quote.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-[1120px] gap-8 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
            <div className="mb-5 flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={chip === 'zero'}
                onClick={() => applyChip('zero')}
                className={`h-11 rounded-full px-4 text-sm font-semibold ${ring} ${chip === 'zero' ? 'bg-navy text-white' : 'border border-slate-200 text-navy'}`}
              >
                680+ or own land
              </button>
              <button
                type="button"
                aria-pressed={chip === 'under'}
                onClick={() => applyChip('under')}
                className={`h-11 rounded-full px-4 text-sm font-semibold ${ring} ${chip === 'under' ? 'bg-navy text-white' : 'border border-slate-200 text-navy'}`}
              >
                Under 680
              </button>
            </div>

            <div className="grid gap-5">
              <Field id="calc-price" label="Home price" value={price} min={0} max={250000} step={1000} onChange={setPriceSafe} prefix="$" />
              <Field
                id="calc-down"
                label="Down payment"
                value={down}
                min={0}
                max={Math.max(price, 0)}
                step={100}
                onChange={(value) => {
                  if (!Number.isFinite(value)) return
                  setChip(null)
                  setDown(Math.min(price, Math.max(0, Math.round(value))))
                }}
                prefix="$"
                hint={`${downPct.toFixed(1)}% of the home price`}
              />
              <Field
                id="calc-rate"
                label="Interest rate"
                value={rate}
                min={0}
                max={20}
                step={0.01}
                onChange={(value) => {
                  if (!Number.isFinite(value)) return
                  setChip(null)
                  setRate(Math.min(20, Math.max(0, value)))
                }}
                suffix="%"
              />
              <div>
                <label htmlFor="calc-term" className="mb-2 block text-sm font-semibold text-navy">Loan term</label>
                <select
                  id="calc-term"
                  value={term}
                  onChange={(e) => {
                    setChip(null)
                    setTerm(Number(e.target.value))
                  }}
                  className="h-12 w-full rounded-xl border border-slate-200 px-3 text-[15px] text-navy"
                >
                  {TERM_OPTIONS.map((years) => (
                    <option key={years} value={years}>{years} years</option>
                  ))}
                </select>
              </div>
              <Field id="calc-tax" label="Annual property taxes" value={taxAnnual} min={0} max={12000} step={12} onChange={(value) => Number.isFinite(value) && setTaxAnnual(Math.max(0, value))} prefix="$" hint={`${formatCash(Math.round(taxMonthly))}/mo`} />
              <Field id="calc-ins" label="Annual insurance" value={insuranceAnnual} min={0} max={12000} step={12} onChange={(value) => Number.isFinite(value) && setInsuranceAnnual(Math.max(0, value))} prefix="$" hint={`${formatCash(Math.round(insuranceMonthly))}/mo`} />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-navy p-5 text-white sm:p-6">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">Estimated monthly payment</p>
              <p className="mb-0 mt-2 text-4xl font-bold tracking-tight">{formatCash(monthly)}/mo</p>
              <p className="mb-0 mt-2 text-sm text-white/80">Amount financed {formatCash(financed)}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <PaymentDonut principalInterest={principalInterest} taxes={taxMonthly} insurance={insuranceMonthly} />
              <PaymentTermsLine
                downPaymentPct={Math.round(downPct)}
                apr={rate}
                years={term}
                className="mb-0 mt-4 text-xs leading-relaxed text-slate-600"
              />
              <p className="mb-0 mt-2 text-xs leading-relaxed text-slate-600">Estimate only. A lender decides approval, rate, and terms.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="get-info" className="bg-slate-50 py-12">
        <div className="mx-auto w-full max-w-3xl px-5">
          <h2 className="m-0 mb-4 text-2xl font-bold text-navy">Ask about a home</h2>
          <SiteLeadForm listingTitle={matched?.title} />
        </div>
      </section>
    </div>
  )
}
