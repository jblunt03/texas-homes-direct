'use client'

import { useMemo, useState } from 'react'
import { formatCash, formatStartingAt } from '@/components/ListingPrice'
import {
  CUSTOMIZE_OPTIONS,
  DEFAULT_CREDIT_TIER,
  DEFAULT_DOWN_PAYMENT_PCT,
  basePriceIncludeLabels,
  creditTier,
  deliveryEstimate,
  isTexasZip,
  optionTotal,
  type CreditTierId,
  type CustomizeOptionId,
  type DeliveryHomeType,
  type DownPaymentPct,
} from '@/lib/customizeConfig'

export type LandStatus = 'own' | 'looking' | 'package'
export type PayMode = 'cash' | 'financing'

export type QuoteState = {
  payMode: PayMode
  downPaymentPct: DownPaymentPct
  termYears: 15 | 20 | 25
  creditTier: CreditTierId
  options: Record<CustomizeOptionId, boolean>
  countyZip: string
  landStatus: LandStatus
}

export const EMPTY_OPTIONS: Record<CustomizeOptionId, boolean> = {
  skirting: false,
  steps: false,
}

export const DEFAULT_QUOTE: QuoteState = {
  payMode: 'cash',
  downPaymentPct: DEFAULT_DOWN_PAYMENT_PCT,
  termYears: 20,
  creditTier: DEFAULT_CREDIT_TIER,
  options: { ...EMPTY_OPTIONS },
  countyZip: '',
  landStatus: 'own',
}

const LAND_LABEL: Record<LandStatus, string> = {
  own: 'I own land',
  looking: 'Looking for land',
  package: 'Need a land-home package',
}

export function quoteText(homeName: string, price: number, quote: QuoteState, homeType: DeliveryHomeType): string {
  const selected = CUSTOMIZE_OPTIONS.filter((o) => quote.options[o.id])
  const delivery = deliveryEstimate(quote.countyZip, homeType)
  const total = price + (delivery?.amount ?? 0) + optionTotal(quote.options)
  const lines = [
    `Selected home: ${homeName}`,
    `Starting price: ${formatStartingAt(price)}`,
    `Included with base price: ${basePriceIncludeLabels()}`,
    `Payment mode: ${quote.payMode === 'cash' ? 'Cash' : 'Financing'}`,
  ]
  if (quote.payMode === 'financing') {
    const tier = creditTier(quote.creditTier)
    lines.push(`Down payment: ${quote.downPaymentPct}%${quote.downPaymentPct === 0 ? ' (if qualified)' : ''}`)
    lines.push(`Credit class: ${tier.label}`)
    lines.push(`Term: ${quote.termYears} years`)
  }
  lines.push(
    delivery
      ? `Estimated delivery (ZIP ${delivery.zip}): ${formatCash(delivery.amount)}`
      : 'Estimated delivery: Enter Texas ZIP',
  )
  lines.push(`Selected add-ons: ${selected.length ? selected.map((o) => `${o.label} ${formatCash(o.defaultAmount)}`).join(', ') : 'None selected'}`)
  lines.push(`Estimated total: ${formatCash(total)}`)
  lines.push(`Land status: ${LAND_LABEL[quote.landStatus]}`)
  return lines.join('\n')
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-100 py-2.5 last:border-b-0">
      <dt className="text-sm font-semibold text-slate-500">{label}</dt>
      <dd className="m-0 text-sm font-semibold text-navy">{value}</dd>
    </div>
  )
}

export default function QuoteSummary({
  homeName,
  price,
  homeType,
  quote,
  onChange,
}: {
  homeName: string
  price: number
  homeType: DeliveryHomeType
  quote: QuoteState
  onChange: (next: QuoteState) => void
}) {
  const [copied, setCopied] = useState(false)
  const summary = useMemo(() => quoteText(homeName, price, quote, homeType), [homeName, price, quote, homeType])
  const delivery = deliveryEstimate(quote.countyZip, homeType)
  const selected = CUSTOMIZE_OPTIONS.filter((o) => quote.options[o.id])
  const total = price + (delivery?.amount ?? 0) + optionTotal(quote.options)
  const tier = creditTier(quote.creditTier)

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div id="quote-summary" className="mb-6 scroll-mt-24 scroll-mb-28 rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Your selections</p>
          <h3 className="m-0 mt-1 text-lg font-bold text-navy">Quote summary</h3>
        </div>
        <button
          type="button"
          onClick={copySummary}
          className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full border border-navy/20 bg-white px-4 text-sm font-semibold text-navy"
        >
          {copied ? 'Copied' : 'Copy details'}
        </button>
      </div>

      <dl className="m-0 mt-3">
        <Row label="Selected home" value={homeName} />
        <Row label="Starting price" value={formatStartingAt(price)} />
        <Row
          label="Payment mode"
          value={
            quote.payMode === 'cash'
              ? 'Cash'
              : `Financing · ${quote.downPaymentPct}% down · ${tier.label}`
          }
        />
        <Row
          label="Estimated delivery"
          value={delivery ? `ZIP ${delivery.zip} · ${formatCash(delivery.amount)}` : 'Enter Texas ZIP'}
        />
        <Row
          label="Selected add-ons"
          value={selected.length ? selected.map((o) => o.label).join(', ') : 'None selected'}
        />
        <Row label="Estimated total" value={formatCash(total)} />
        <Row label="Land status" value={LAND_LABEL[quote.landStatus]} />
      </dl>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <fieldset className="m-0 border-0 p-0 sm:col-span-2">
          <legend className="mb-2 text-sm font-semibold text-navy">Payment mode</legend>
          <div className="flex flex-wrap gap-2">
            {(['cash', 'financing'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={quote.payMode === mode}
                onClick={() => onChange({ ...quote, payMode: mode })}
                className={`h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${
                  quote.payMode === mode ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-navy'
                }`}
              >
                {mode === 'cash' ? 'Cash' : 'Financing'}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="quote-zip" className="mb-1 block text-sm font-semibold text-navy">
            ZIP code
          </label>
          <input
            id="quote-zip"
            inputMode="numeric"
            maxLength={5}
            value={quote.countyZip}
            onChange={(e) => onChange({ ...quote, countyZip: e.target.value.replace(/\D/g, '').slice(0, 5) })}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy"
            placeholder="Enter Texas ZIP"
          />
          {quote.countyZip.length === 5 && !isTexasZip(quote.countyZip) ? (
            <p className="mb-0 mt-1 text-xs text-slate-600">Enter Texas ZIP</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="quote-land" className="mb-1 block text-sm font-semibold text-navy">
            Land status
          </label>
          <select
            id="quote-land"
            value={quote.landStatus}
            onChange={(e) => onChange({ ...quote, landStatus: e.target.value as LandStatus })}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy"
          >
            <option value="own">I own land</option>
            <option value="looking">Looking for land</option>
            <option value="package">Need a land-home package</option>
          </select>
        </div>
      </div>
    </div>
  )
}
