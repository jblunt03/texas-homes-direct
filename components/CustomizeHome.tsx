'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatCash, formatStartingAt } from '@/components/ListingPrice'
import IncludedWithBasePrice from '@/components/IncludedWithBasePrice'
import OptionalAddOns from '@/components/OptionalAddOns'
import DeliveryQuoteLine from '@/components/DeliveryQuoteLine'
import {
  CUSTOMIZE_ADDONS_VISIBLE,
  CUSTOMIZE_OPTIONS,
  ESTIMATED_INSURANCE_MONTHLY,
  ESTIMATED_TAX_ESCROW_MONTHLY,
  optionTotal,
} from '@/lib/customizeConfig'
import {
  CREDIT_TIERS,
  LISTED_CREDIT_TIER,
  PAYMENT_TERM_YEARS,
  creditTierById,
  estimatedMonthlyPayment,
  type CreditTierId,
} from '@/lib/paymentFormula'
import PaymentTermsLine from '@/components/PaymentTermsLine'
import { type CustomizeOptionId } from '@/lib/customizeConfig'
import { type PayMode, type QuoteState } from '@/components/QuoteSummary'

const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'

function moneyMo(n: number) {
  return `${formatCash(Math.round(n))}/mo`
}

export default function CustomizeHome({
  homeName,
  homeSlug,
  price,
  open,
  quote,
  onClose,
  onQuote,
}: {
  homeName: string
  homeSlug: string
  price: number
  open: boolean
  quote: QuoteState
  onClose: () => void
  onQuote: (next: Pick<QuoteState, 'payMode' | 'downPaymentPct' | 'termYears' | 'options'>) => void
}) {
  const [tab, setTab] = useState<PayMode>(quote.payMode)
  const [options, setOptions] = useState<Record<CustomizeOptionId, boolean>>({ ...quote.options })
  const [creditTier, setCreditTier] = useState<CreditTierId>('mid')

  useEffect(() => {
    if (!open) return
    setTab(quote.payMode)
    setOptions({ ...quote.options })
    setCreditTier('mid')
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
  }, [open, onClose, quote])

  const extras = CUSTOMIZE_ADDONS_VISIBLE ? optionTotal(options) : 0
  const estimatedTotal = price + extras
  const selectedTier = creditTierById(creditTier)
  const downPaymentPct = tab === 'financing' ? selectedTier.downPaymentPct : LISTED_CREDIT_TIER.downPaymentPct
  const apr = tab === 'financing' ? selectedTier.apr : LISTED_CREDIT_TIER.apr
  const downAmount = Math.round((estimatedTotal * downPaymentPct) / 100)
  const amountFinanced = Math.max(0, estimatedTotal - downAmount)
  const monthlyTotal = estimatedMonthlyPayment(price, downPaymentPct, extras, apr)
  const principalInterest = monthlyTotal - ESTIMATED_INSURANCE_MONTHLY - ESTIMATED_TAX_ESCROW_MONTHLY

  if (!open) return null

  function toggle(id: CustomizeOptionId) {
    setOptions((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function requestQuote() {
    onQuote({
      payMode: tab,
      downPaymentPct,
      termYears: PAYMENT_TERM_YEARS,
      options: CUSTOMIZE_ADDONS_VISIBLE ? options : { ...quote.options, skirting: false },
    })
    onClose()
    window.setTimeout(() => {
      document.getElementById('get-info')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  function moveTier(direction: 1 | -1) {
    const index = CREDIT_TIERS.findIndex((tier) => tier.id === creditTier)
    const next = CREDIT_TIERS[(index + direction + CREDIT_TIERS.length) % CREDIT_TIERS.length]
    setCreditTier(next.id)
  }

  const selectedAddons = CUSTOMIZE_ADDONS_VISIBLE ? CUSTOMIZE_OPTIONS.filter((opt) => options[opt.id]) : []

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
          {tab === 'financing' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Payment calculator</p>
              <p className="mb-0 mt-1 text-lg font-bold text-navy">{homeName}</p>

              <div
                role="radiogroup"
                aria-label="Credit"
                className="mt-4 grid gap-2"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault()
                    moveTier(1)
                  }
                  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault()
                    moveTier(-1)
                  }
                }}
              >
                {CREDIT_TIERS.map((tier) => {
                  const selected = creditTier === tier.id
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setCreditTier(tier.id)}
                      className={`rounded-2xl border px-4 py-3 text-left ${ring} ${
                        selected ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{tier.label}</span>
                      {'sublabel' in tier ? (
                        <span className={`mt-0.5 block text-xs ${selected ? 'text-white/80' : 'text-slate-500'}`}>{tier.sublabel}</span>
                      ) : null}
                    </button>
                  )
                })}
              </div>

              <dl className="m-0 mt-5 grid gap-2 text-sm text-navy">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600">Home price</dt>
                  <dd className="m-0 font-semibold">{formatStartingAt(price)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600">Down payment</dt>
                  <dd className="m-0 font-semibold">{formatCash(downAmount)} ({downPaymentPct}%)</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600">Amount financed</dt>
                  <dd className="m-0 font-semibold">{formatCash(amountFinanced)}</dd>
                </div>
              </dl>

              <div className="mt-5 rounded-2xl bg-navy px-4 py-4 text-white">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">Estimated monthly payment</p>
                <p className="mb-0 mt-1 text-3xl font-bold tracking-tight">{moneyMo(monthlyTotal)}</p>
              </div>
              <p className="mb-0 mt-3 text-sm">
                <Link href={`/calculator?home=${encodeURIComponent(homeSlug)}`} className={`font-semibold text-navy ${ring}`}>
                  Open full calculator
                </Link>
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Your home</p>
              <p className="mb-0 mt-1 text-lg font-bold text-navy">{formatStartingAt(price)}</p>
              {CUSTOMIZE_ADDONS_VISIBLE ? <OptionalAddOns options={options} onToggle={toggle} /> : null}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-navy-50 p-5">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Price breakdown</p>
              <dl className="m-0 mt-3 grid gap-2 text-sm text-navy">
                <div className="flex justify-between gap-3">
                  <dt>Home base price</dt>
                  <dd className="m-0">{formatStartingAt(price)}</dd>
                </div>
                <IncludedWithBasePrice />
                <div>
                  <DeliveryQuoteLine className="mb-0 text-sm text-navy" />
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
              <p className="mb-0 mt-3 text-sm text-slate-600">
                <strong className="font-semibold text-navy">Site improvements not included.</strong>{' '}
                Site prep, utilities, septic/well, and permits are quoted separately.
              </p>
              <p className="mb-0 mt-2 text-sm">
                <a href="tel:+18303811309" className={`font-semibold text-navy underline-offset-2 hover:underline ${ring}`}>
                  We can set up a site inspection for you. Call (830) 381-1309
                </a>
              </p>
            </div>

            {tab === 'financing' && (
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
              <PaymentTermsLine downPaymentPct={downPaymentPct} apr={apr} className="mb-0 mt-3 text-xs leading-relaxed text-slate-600" />
            </div>
            )}
          </div>
        </div>

        <div className="border-t border-slate-200 p-5">
          <button
            type="button"
            onClick={requestQuote}
            className={`flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-red text-[15px] font-semibold text-white ${ring}`}
          >
            Get My Delivered Price
          </button>
        </div>
      </div>
    </div>
  )
}
