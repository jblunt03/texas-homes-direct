'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { sampleListings } from '@/lib/sampleListings'
import {
  CONSENT_MARKETING,
  CONSENT_TRANSACTIONAL,
  formatPhoneDisplay,
  isValidEmail,
  toE164,
} from '@/lib/leadConsent'
import { readStoredUtm } from '@/components/UtmCapture'
import { deliveredPricePrefix, withDeliveredPricePrefix } from '@/lib/leadMessage'

const HOME_TITLES = sampleListings.map((listing) => listing.title).sort((a, b) => a.localeCompare(b))

type Errors = Partial<Record<'first_name' | 'phone' | 'email', string>>

function ownLandFromCard(landStatus: string | undefined): string {
  if (landStatus === 'own') return 'Yes'
  if (landStatus === 'looking' || landStatus === 'package') return 'No'
  return ''
}

export default function SiteLeadForm({
  listingTitle,
  landStatus,
  deliveredPriceRequest = false,
}: {
  listingTitle?: string
  landStatus?: string
  deliveredPriceRequest?: boolean
}) {
  const landFromCard = landStatus !== undefined
  const startedAt = useMemo(() => Date.now(), [])
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [home, setHome] = useState(listingTitle || '')
  const [ownLand, setOwnLand] = useState('')
  const [message, setMessage] = useState('')
  const [consentTransactional, setConsentTransactional] = useState(false)
  const [consentMarketing, setConsentMarketing] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (!deliveredPriceRequest || !listingTitle) return
    setMessage((current) => {
      const prefix = deliveredPricePrefix(listingTitle)
      if (!current.trim()) return prefix
      return withDeliveredPricePrefix(listingTitle, current)
    })
  }, [deliveredPriceRequest, listingTitle])

  function validate(): Errors {
    const next: Errors = {}
    if (!firstName.trim()) next.first_name = 'Enter your first name.'
    if (!toE164(phone)) next.phone = 'Enter a 10-digit phone number.'
    if (email.trim() && !isValidEmail(email.trim())) next.email = 'Enter a valid email, or leave it blank.'
    return next
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setStatus('sending')
    const utm = readStoredUtm()
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          phone,
          email: email.trim(),
          home_of_interest: home.trim(),
          own_land: landFromCard ? ownLandFromCard(landStatus) : ownLand,
          message: deliveredPriceRequest && listingTitle
            ? withDeliveredPricePrefix(listingTitle, message)
            : message.trim(),
          consent_transactional_sms: consentTransactional,
          consent_marketing_sms: consentMarketing,
          company_website: honeypot,
          form_started_at: startedAt,
          page_url: window.location.href,
          ...utm,
        }),
      })
      if (!response.ok) {
        setStatus('error')
        return
      }
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-navy-50 p-6 sm:p-8" data-lead-success="">
        <p className="m-0 text-2xl font-bold tracking-tight text-navy">Thanks, {firstName.trim()}. We&apos;ll call you soon.</p>
        <a
          href="tel:+18303811309"
          className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-red px-6 text-[15px] font-semibold text-white no-underline"
        >
          Call (830) 381-1309
        </a>
      </div>
    )
  }

  const fieldClass =
    'mt-1 h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-[15px] text-navy outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'

  return (
    <form onSubmit={onSubmit} noValidate className="relative" data-lead-form="">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-navy">
          First name
          <input className={fieldClass} name="first_name" autoComplete="given-name" required aria-required="true" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          {errors.first_name ? <span className="mt-1 block text-sm font-medium text-red">{errors.first_name}</span> : null}
        </label>
        <label className="block text-sm font-semibold text-navy">
          Last name <span className="font-normal text-slate-500">(optional)</span>
          <input className={fieldClass} name="last_name" autoComplete="family-name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Phone
          <input
            className={fieldClass}
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-required="true"
            value={phone}
            onChange={(e) => setPhone(formatPhoneDisplay(e.target.value))}
          />
          {errors.phone ? <span className="mt-1 block text-sm font-medium text-red">{errors.phone}</span> : null}
        </label>
        <label className="block text-sm font-semibold text-navy">
          Email <span className="font-normal text-slate-500">(optional)</span>
          <input className={fieldClass} name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email ? <span className="mt-1 block text-sm font-medium text-red">{errors.email}</span> : null}
        </label>
        <label className="block text-sm font-semibold text-navy sm:col-span-2">
          Home of interest <span className="font-normal text-slate-500">(optional)</span>
          {listingTitle ? (
            <select className={fieldClass} name="home_of_interest" value={home} onChange={(e) => setHome(e.target.value)}>
              {HOME_TITLES.map((title) => (
                <option key={title} value={title}>{title}</option>
              ))}
            </select>
          ) : (
            <input className={fieldClass} name="home_of_interest" value={home} onChange={(e) => setHome(e.target.value)} />
          )}
        </label>
      </div>

      {landFromCard ? null : (
        <fieldset className="mt-5 border-0 p-0">
          <legend className="mb-2 text-sm font-semibold text-navy">Do you own land?</legend>
          <div className="flex flex-wrap gap-2">
            {['Yes', 'No'].map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={ownLand === option}
                onClick={() => setOwnLand(option)}
                className={`inline-flex h-12 min-w-[5.5rem] items-center justify-center rounded-full px-4 text-sm font-semibold ${
                  ownLand === option ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-navy'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <label className="mt-5 block text-sm font-semibold text-navy">
        Message <span className="font-normal text-slate-500">(optional)</span>
        <textarea
          className="mt-1 min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-[15px] text-navy outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <label className="mt-5 flex gap-3 text-sm leading-relaxed text-slate-700">
        <input
          type="checkbox"
          className="mt-1 h-5 w-5 shrink-0"
          checked={consentTransactional}
          onChange={(e) => setConsentTransactional(e.target.checked)}
        />
        <span>{CONSENT_TRANSACTIONAL}</span>
      </label>
      <label className="mt-3 flex gap-3 text-sm leading-relaxed text-slate-700">
        <input
          type="checkbox"
          className="mt-1 h-5 w-5 shrink-0"
          checked={consentMarketing}
          onChange={(e) => setConsentMarketing(e.target.checked)}
        />
        <span>{CONSENT_MARKETING}</span>
      </label>
      <p className="mb-0 mt-3 text-sm text-slate-600">
        See our <Link href="/privacy" className="font-semibold text-navy">Privacy Policy</Link> and{' '}
        <Link href="/terms" className="font-semibold text-navy">Terms</Link>
      </p>

      {status === 'error' ? (
        <p className="mb-0 mt-4 rounded-xl bg-red/5 px-4 py-3 text-sm text-navy" data-lead-error="">
          We couldn&apos;t send that just now. Call{' '}
          <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a> and we&apos;ll help you directly.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-red px-6 text-[15px] font-semibold text-white disabled:opacity-70 sm:w-auto"
      >
        {status === 'sending' ? 'Sending…' : 'Get my quote'}
      </button>
    </form>
  )
}
