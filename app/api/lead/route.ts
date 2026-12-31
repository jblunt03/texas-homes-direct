import { NextResponse } from 'next/server'
import {
  CONSENT_MARKETING,
  CONSENT_TRANSACTIONAL,
  LEAD_SOURCE,
  isValidEmail,
  toE164,
} from '@/lib/leadConsent'

export const runtime = 'nodejs'

const MIN_SUBMIT_MS = 3000
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 8

type RateBucket = { count: number; resetAt: number }
const rateBuckets = new Map<string, RateBucket>()

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown'
  return request.headers.get('x-real-ip') || 'unknown'
}

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const current = rateBuckets.get(ip)
  if (!current || current.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false
  }
  current.count += 1
  return current.count > RATE_MAX
}

function silentOk() {
  return NextResponse.json({ ok: true })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  const honeypot = typeof body.company_website === 'string' ? body.company_website.trim() : ''
  const startedAt = typeof body.form_started_at === 'number' ? body.form_started_at : 0
  if (honeypot || !startedAt || Date.now() - startedAt < MIN_SUBMIT_MS) {
    return silentOk()
  }

  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
  }

  const firstName = typeof body.first_name === 'string' ? body.first_name.trim() : ''
  const lastName = typeof body.last_name === 'string' ? body.last_name.trim() : ''
  const phoneRaw = typeof body.phone === 'string' ? body.phone.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const home = typeof body.home_of_interest === 'string' ? body.home_of_interest.trim() : ''
  const ownLand = typeof body.own_land === 'string' ? body.own_land.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const consentTransactional = body.consent_transactional_sms === true
  const consentMarketing = body.consent_marketing_sms === true
  const phone = toE164(phoneRaw)

  if (!firstName || !phone || (email && !isValidEmail(email))) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }
  if (ownLand && ownLand !== 'Yes' && ownLand !== 'No') {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  const webhook = process.env.TMHC_GHL_WEBHOOK_URL
  if (!webhook) {
    return NextResponse.json({ ok: false, error: 'unavailable' }, { status: 503 })
  }

  const consentText = [
    consentTransactional ? CONSENT_TRANSACTIONAL : '',
    consentMarketing ? CONSENT_MARKETING : '',
  ].filter(Boolean).join('\n')

  const payload = {
    first_name: firstName,
    last_name: lastName,
    phone,
    email,
    home_of_interest: home,
    own_land: ownLand,
    message,
    consent_transactional_sms: consentTransactional,
    consent_marketing_sms: consentMarketing,
    consent_text: consentText,
    consent_timestamp: new Date().toISOString(),
    page_url: typeof body.page_url === 'string' ? body.page_url : '',
    source: LEAD_SOURCE,
    utm_source: typeof body.utm_source === 'string' ? body.utm_source : '',
    utm_medium: typeof body.utm_medium === 'string' ? body.utm_medium : '',
    utm_campaign: typeof body.utm_campaign === 'string' ? body.utm_campaign : '',
  }

  try {
    const upstream = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!upstream.ok) {
      console.error('lead webhook rejected', upstream.status)
      return NextResponse.json({ ok: false, error: 'unavailable' }, { status: 502 })
    }
  } catch {
    console.error('lead webhook unreachable')
    return NextResponse.json({ ok: false, error: 'unavailable' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
