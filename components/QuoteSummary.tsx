'use client'

import { useMemo, useState } from 'react'
import { formatCash, formatStartingAt } from '@/components/ListingPrice'
import {
  BASE_PRICE_INCLUDES,
  CUSTOMIZE_OPTIONS,
  DEFAULT_CREDIT_TIER,
  DEFAULT_DOWN_PAYMENT_PCT,
  ESTIMATED_INSURANCE_MONTHLY,
  ESTIMATED_TAX_ESCROW_MONTHLY,
  SITE_IMPROVEMENTS_NOTE,
  creditTier,
  deliveryEstimate,
  isTexasZip,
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
  const extras = selected.reduce((sum, o) => sum + o.defaultAmount, 0)
  const total = price + (delivery?.amount ?? 0) + extras
  const lines = [
    `Home: ${homeName}`,
    `Home base price: ${formatStartingAt(price)}`,
    `Included with base price: ${BASE_PRICE_INCLUDES.join(', ')}`,
    delivery
      ? `Estimated delivery (ZIP ${delivery.zip}): ${formatCash(delivery.amount)} (${delivery.zone}, estimate)`
      : 'Estimated delivery: Enter Texas ZIP',
    `Optional add-ons: ${selected.length ? selected.map((o) => `${o.label} ${formatCash(o.defaultAmount)}`).join(', ') : 'None selected'}`,
    `Estimated total: ${formatCash(total)}`,
    SITE_IMPROVEMENTS_NOTE,
    `Payment: ${quote.payMode === 'cash' ? 'Cash' : 'Financing'}`,
  ]
  if (quote.payMode === 'financing') {
    const tier = creditTier(quote.creditTier)
    lines.push(`Down payment: ${quote.downPaymentPct}%${quote.downPaymentPct === 0 ? ' (if qualified)' : ''}`)
    lines.push(`Term: ${quote.termYears} years`)
    lines.push(`Credit class: ${tier.label}`)
    lines.push(`Estimated insurance: ${formatCash(ESTIMATED_INSURANCE_MONTHLY)}/mo`)
    lines.push(`Estimated property taxes / escrow: ${formatCash(ESTIMATED_TAX_ESCROW_MONTHLY)}/mo`)
  }
  lines.push(`ZIP: ${quote.countyZip.trim() || 'Not provided'}`)
  lines.push(`Land status: ${LAND_LABEL[quote.landStatus]}`)
  return lines.join('\n')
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
    <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <h3 className="m-0 text-lg font-bold text-navy">Quote summary for this home</h3>
      <p className="mb-4 mt-1 text-sm text-slate-600">
        Review the setup, then copy it into the form below or mention it when you call. This helper does not submit the form.
      </p>
      <dl className="m-0 grid gap-2 text-sm text-navy">
        <div className="flex flex-wrap justify-between gap-2">
          <dt className="font-semibold">Home</dt>
          <dd className="m-0">{homeName}</dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2">
          <dt className="font-semibold">Price</dt>
          <dd className="m-0">{formatStartingAt(price)}</dd>
        </div>
      </dl>

      <fieldset className="mt-4 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold text-navy">Cash or financing</legend>
        <div className="flex flex-wrap gap-2">
          {(['cash', 'financing'] as const).map((mode) => (
            <label key={mode} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-navy">
              <input
                type="radio"
                name="quote-pay"
                checked={quote.payMode === mode}
                onChange={() => onChange({ ...quote, payMode: mode })}
              />
              {mode === 'cash' ? 'Cash' : 'Financing'}
            </label>
          ))}
        </div>
      </fieldset>

      {quote.payMode === 'financing' && (
        <p className="mb-0 mt-3 text-sm text-slate-600">
          {quote.downPaymentPct}% down{quote.downPaymentPct === 0 ? ' (if qualified)' : ''} · {quote.termYears}-year term · {creditTier(quote.creditTier).label}
        </p>
      )}

      <p className="mb-0 mt-3 text-sm text-slate-600">
        Options:{' '}
        {CUSTOMIZE_OPTIONS.filter((o) => quote.options[o.id]).map((o) => o.label).join(', ') || 'None selected'}
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-zip" className="mb-1 block text-sm font-semibold text-navy">
            What&rsquo;s your ZIP code?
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

      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-700">{summary}</pre>
      <button
        type="button"
        onClick={copySummary}
        className="mt-3 inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-navy/25 bg-white px-5 text-sm font-semibold text-navy"
      >
        {copied ? 'Copied' : 'Copy quote summary'}
      </button>
    </div>
  )
}
