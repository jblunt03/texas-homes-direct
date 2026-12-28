'use client'

import { useEffect, useMemo, useState } from 'react'
import { formatCash, formatStartingAt } from '@/components/ListingPrice'
import IncludedWithBasePrice from '@/components/IncludedWithBasePrice'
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
  TERM_YEARS,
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
import { EMPTY_OPTIONS, type PayMode, type QuoteState } from '@/components/QuoteSummary'

const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'

function moneyMo(n: number) {
  return `${formatCash(Math.round(n))}/mo`
}

export default function CustomizeHome({
  homeName,
  price,
  homeType,
  open,
  onClose,
  onQuote,
}: {
  homeName: string
  price: number
  homeType: DeliveryHomeType
  open: boolean
  onClose: () => void
  onQuote: (next: Pick<QuoteState, 'payMode' | 'downPaymentPct' | 'termYears' | 'creditTier' | 'options' | 'countyZip'>) => void
}) {
  const [tab, setTab] = useState<PayMode>('cash')
  const [downPaymentPct, setDownPaymentPct] = useState<DownPaymentPct>(DEFAULT_DOWN_PAYMENT_PCT)
  const [termYears, setTermYears] = useState<15 | 20 | 25>(20)
  const [tierId, setTierId] = useState<CreditTierId>(DEFAULT_CREDIT_TIER)
  const [options, setOptions] = useState<Record<CustomizeOptionId, boolean>>({ ...EMPTY_OPTIONS })
  const [zip, setZip] = useState('')

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const delivery = deliveryEstimate(zip, homeType)
  const extras = optionTotal(options)
  const estimatedTotal = price + (delivery?.amount ?? 0) + extras
  const downPayment = Math.round((estimatedTotal * downPaymentPct) / 100)
  const financed = Math.max(0, estimatedTotal - downPayment)
  const tier = creditTier(tierId)
  const principalInterest = useMemo(
    () => monthlyPayment(financed, tier.illustrativeApr, termYears),
    [financed, tier.illustrativeApr, termYears],
  )
  const monthlyTotal = principalInterest + ESTIMATED_INSURANCE_MONTHLY + ESTIMATED_TAX_ESCROW_MONTHLY

  const zipReady = zip.length === 5
  const texasZip = isTexasZip(zip)
  const zipMessage = !zip || !zipReady || !texasZip
    ? 'Enter Texas ZIP'
    : `ZIP ${zip} is in Texas (${delivery?.zone}). Estimated delivery is shown as its own line below.`

  if (!open) return null

  function toggle(id: CustomizeOptionId) {
    setOptions((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function requestQuote() {
    onQuote({ payMode: tab, downPaymentPct, termYears, creditTier: tierId, options, countyZip: zip })
    onClose()
    window.setTimeout(() => {
      document.getElementById('get-info')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const selectedAddons = CUSTOMIZE_OPTIONS.filter((opt) => options[opt.id])

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-navy/50" role="presentation" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="customize-h"
        className="flex h-full w-full max-w-5xl flex-col overflow-y-auto bg-white shadow-card-hover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Customize Home</p>
            <h2 id="customize-h" className="m-0 mt-1 text-2xl font-bold text-navy">
              {homeName}
            </h2>
          </div>
          <button type="button" onClick={onClose} className={`h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold text-navy ${ring}`}>
            Close
          </button>
        </div>

        <div className="flex gap-2 px-5 pt-4">
          {(['cash', 'financing'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={tab === mode}
              onClick={() => setTab(mode)}
              className={`h-11 shrink-0 whitespace-nowrap rounded-full px-5 text-sm font-semibold ${ring} ${
                tab === mode ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-navy'
              }`}
            >
              {mode === 'cash' ? 'Cash' : 'Financing'}
            </button>
          ))}
        </div>

        <div className="grid flex-1 gap-6 px-5 py-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <p className="m-0 text-sm text-slate-600">{formatStartingAt(price)}</p>

            <fieldset className="mt-5 border-0 p-0">
              <legend className="mb-2 text-sm font-semibold text-navy">Down payment</legend>
              <div className="flex flex-wrap gap-2">
                {DOWN_PAYMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.pct}
                    type="button"
                    aria-pressed={downPaymentPct === opt.pct}
                    onClick={() => setDownPaymentPct(opt.pct)}
                    className={`inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${ring} ${
                      downPaymentPct === opt.pct ? 'bg-navy text-white' : 'border border-slate-200 text-navy'
                    }`}
                  >
                    {opt.pct === 0 ? '0% if qualified' : opt.label}
                    {'badge' in opt && opt.badge ? (
                      <span className={`rounded-full px-2 py-0.5 text-[11px] uppercase tracking-wide ${downPaymentPct === opt.pct ? 'bg-white/20' : 'bg-navy-50 text-navy'}`}>
                        {opt.badge}
                      </span>
                    ) : null}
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
                    className={`flex h-11 items-center justify-between rounded-xl px-4 text-left text-sm font-semibold ${ring} ${
                      tierId === opt.id ? 'bg-navy text-white' : 'border border-slate-200 text-navy'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="text-xs font-medium opacity-80">{opt.illustrativeApr}%</span>
                  </button>
                ))}
              </div>
            </fieldset>

            {tab === 'financing' && (
              <fieldset className="mt-5 border-0 p-0">
                <legend className="mb-2 text-sm font-semibold text-navy">Term</legend>
                <div className="flex flex-wrap gap-2">
                  {TERM_YEARS.map((years) => (
                    <button
                      key={years}
                      type="button"
                      aria-pressed={termYears === years}
                      onClick={() => setTermYears(years)}
                      className={`h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${ring} ${
                        termYears === years ? 'bg-navy text-white' : 'border border-slate-200 text-navy'
                      }`}
                    >
                      {years} yr
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="mt-5">
              <label htmlFor="customize-zip" className="mb-1 block text-sm font-semibold text-navy">
                What&rsquo;s your ZIP code?
              </label>
              <input
                id="customize-zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={zip}
                onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-[15px] text-navy"
                placeholder="Enter Texas ZIP"
              />
              <p className={`mb-0 mt-2 text-sm ${zipReady && texasZip ? 'text-navy' : 'text-slate-600'}`}>{zipMessage}</p>
            </div>

            <fieldset className="mt-5 border-0 p-0">
              <legend className="mb-2 text-sm font-semibold text-navy">Optional add-on</legend>
              <ul className="m-0 grid list-none gap-2 p-0">
                {CUSTOMIZE_OPTIONS.map((opt) => (
                  <li key={opt.id}>
                    <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-slate-200 p-3">
                      <span>
                        <span className="block text-sm font-semibold text-navy">{opt.label}</span>
                        <span className="block text-xs text-slate-600">{opt.rangeLabel}</span>
                      </span>
                      <input type="checkbox" checked={options[opt.id]} onChange={() => toggle(opt.id)} className="mt-1 h-5 w-5" />
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-navy-50 p-5">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Price breakdown</p>
              <dl className="m-0 mt-3 grid gap-2 text-sm text-navy">
                <div className="flex justify-between gap-3">
                  <dt>Home base price</dt>
                  <dd className="m-0">{formatStartingAt(price)}</dd>
                </div>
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
                <div className="flex justify-between gap-3">
                  <dt>Principal &amp; Interest</dt>
                  <dd className="m-0">{moneyMo(principalInterest)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>+ Estimated insurance</dt>
                  <dd className="m-0">{moneyMo(ESTIMATED_INSURANCE_MONTHLY)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt>+ Estimated property taxes / escrow</dt>
                  <dd className="m-0">{moneyMo(ESTIMATED_TAX_ESCROW_MONTHLY)}</dd>
                </div>
                <div className="flex justify-between gap-3 border-t border-slate-200 pt-2 text-base font-bold">
                  <dt>= Estimated monthly payment</dt>
                  <dd className="m-0">{moneyMo(monthlyTotal)}</dd>
                </div>
              </dl>
              <p className="mb-0 mt-3 text-xs leading-relaxed text-slate-600">{FINANCING_DISCLOSURE}</p>
              <p className="mb-0 mt-2 text-xs text-slate-500">
                Illustrative {termYears}-year term, {downPaymentPct}% down ({formatCash(downPayment)}), credit class {tier.label}. APR {tier.illustrativeApr}%.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 p-5">
          <button
            type="button"
            onClick={requestQuote}
            className={`flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-red text-[15px] font-semibold text-white ${ring}`}
          >
            Get a quote for this setup
          </button>
        </div>
      </div>
    </div>
  )
}
