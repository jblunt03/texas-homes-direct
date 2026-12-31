'use client'

import { useMemo, useState } from 'react'
import { formatCash, formatStartingAt } from '@/components/ListingPrice'
import {
  CUSTOMIZE_OPTIONS,
  DEFAULT_DOWN_PAYMENT_PCT,
  basePriceIncludeLabels,
  optionTotal,
  type CustomizeOptionId,
  type DownPaymentPct,
} from '@/lib/customizeConfig'
import { PAYMENT_TERM_YEARS } from '@/lib/paymentFormula'

export type LandStatus = 'own' | 'looking' | 'package'
export type PayMode = 'cash' | 'financing'

export type QuoteState = {
  payMode: PayMode
  downPaymentPct: DownPaymentPct
  termYears: typeof PAYMENT_TERM_YEARS
  options: Record<CustomizeOptionId, boolean>
  landStatus: LandStatus
}

export const EMPTY_OPTIONS: Record<CustomizeOptionId, boolean> = {
  skirting: false,
}

export const DEFAULT_QUOTE: QuoteState = {
  payMode: 'cash',
  downPaymentPct: DEFAULT_DOWN_PAYMENT_PCT,
  termYears: PAYMENT_TERM_YEARS,
  options: { ...EMPTY_OPTIONS },
  landStatus: 'own',
}

const LAND_LABEL: Record<LandStatus, string> = {
  own: 'I own land',
  looking: 'Looking for land',
  package: 'Need a land-home package',
}

const DELIVERY_QUOTE_LINE = 'Call (830) 381-1309 for a delivery and setup quote.'

export function quoteText(homeName: string, price: number, quote: QuoteState): string {
  const selected = CUSTOMIZE_OPTIONS.filter((o) => quote.options[o.id])
  const total = price + optionTotal(quote.options)
  const lines = [
    `Selected home: ${homeName}`,
    `Starting price: ${formatStartingAt(price)}`,
    `Included with base price: ${basePriceIncludeLabels()}`,
    `Payment mode: ${quote.payMode === 'cash' ? 'Cash' : 'Financing'}`,
  ]
  if (quote.payMode === 'financing') {
    lines.push(`Down payment: ${quote.downPaymentPct}%${quote.downPaymentPct === 0 ? ' (680+ credit)' : ''}`)
    lines.push(`Term: ${PAYMENT_TERM_YEARS} years`)
  }
  lines.push(DELIVERY_QUOTE_LINE)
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
  quote,
  onChange,
}: {
  homeName: string
  price: number
  quote: QuoteState
  onChange: (next: QuoteState) => void
}) {
  const [copied, setCopied] = useState(false)
  const summary = useMemo(() => quoteText(homeName, price, quote), [homeName, price, quote])
  const selected = CUSTOMIZE_OPTIONS.filter((o) => quote.options[o.id])
  const total = price + optionTotal(quote.options)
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
              : `Financing · ${quote.downPaymentPct}% down · ${PAYMENT_TERM_YEARS}-year term`
          }
        />
        <div className="border-b border-slate-100 py-2.5">
          <p className="mb-0 text-sm text-navy">
            Call{' '}
            <a href="tel:+18303811309" className="font-semibold text-navy">
              (830) 381-1309
            </a>{' '}
            for a delivery and setup quote.
          </p>
        </div>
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
