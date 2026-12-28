'use client'
import { useEffect, useState } from 'react'

/** Year-end 12% line ends 2026-12-31 23:59:59 America/Chicago (CST, UTC-6). */
export const YEAR_END_PROMO_ENDS_AT = '2027-01-01T06:00:00.000Z'

export function isYearEndPromoActive(now: number = Date.now()): boolean {
  return now < Date.parse(YEAR_END_PROMO_ENDS_AT)
}

/** The only offer lines on this brand. Swap YEAR_END copy here when Justin sends January wording. */
export default function DealNotice() {
  const [yearEndActive, setYearEndActive] = useState(() => isYearEndPromoActive())

  useEffect(() => {
    const tick = () => setYearEndActive(isYearEndPromoActive())
    tick()
    const id = window.setInterval(tick, 60_000)
    const onVis = () => {
      if (document.visibilityState === 'visible') tick()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <aside className="bmh-deal-notice">
      <p>Stock homes: 18% off</p>
      {yearEndActive && <p>Homes ordered before year end: 12% off</p>}
    </aside>
  )
}
