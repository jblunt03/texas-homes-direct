'use client'

import { useEffect } from 'react'

const KEY = 'tmhc-utm'

export type StoredUtm = {
  utm_source: string
  utm_medium: string
  utm_campaign: string
}

export function readStoredUtm(): StoredUtm {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return { utm_source: '', utm_medium: '', utm_campaign: '' }
    const parsed = JSON.parse(raw) as Partial<StoredUtm>
    return {
      utm_source: parsed.utm_source || '',
      utm_medium: parsed.utm_medium || '',
      utm_campaign: parsed.utm_campaign || '',
    }
  } catch {
    return { utm_source: '', utm_medium: '', utm_campaign: '' }
  }
}

/** Saves landing-page UTM values for the lead form. */
export default function UtmCapture() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const next = {
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
    }
    if (!next.utm_source && !next.utm_medium && !next.utm_campaign) return
    try {
      sessionStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* sessionStorage can be unavailable */
    }
  }, [])
  return null
}
