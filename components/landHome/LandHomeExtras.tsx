import Link from 'next/link'
import {
  FLORESVILLE_COUNTY,
  PER_MILE_NO_RATE,
  STATEWIDE_DELIVERY,
} from '@/lib/cityFacts'

export function LandHomeFinancing() {
  return (
    <div className="bmh-city-prose">
      <h2 className="bmh-city-h2">Financing</h2>
      <p className="bmh-lead" style={{ marginTop: 12 }}>
        Financing available. Call (830) 381-1309 or send us a note to talk it through.{' '}
        <Link href="/financing">See financing</Link>.
      </p>
      <div className="bmh-spacer-sm" />
      <Link href="/financing" className="bmh-pill bmh-pill-static">
        See financing →
      </Link>
    </div>
  )
}

export function LandHomeDelivery({ floresville = false }: { floresville?: boolean }) {
  return (
    <div className="bmh-city-prose">
      <h2 className="bmh-city-h2">Delivery</h2>
      <p className="bmh-lead" style={{ marginTop: 12 }}>
        {STATEWIDE_DELIVERY} {PER_MILE_NO_RATE}
        {floresville ? ` For permits, check with ${FLORESVILLE_COUNTY}.` : ''}
      </p>
      <div className="bmh-spacer-sm" />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <Link href="/whats-included-in-setup" className="bmh-pill bmh-pill-static">
          What&rsquo;s Included in Setup →
        </Link>
        <Link href="/how-pricing-works" className="bmh-pill bmh-pill-static">
          How Pricing Works →
        </Link>
      </div>
    </div>
  )
}

export function LandHomeLinkRow({
  links,
}: {
  links: { href: string; label: string }[]
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      {links.map((link) => (
        <Link key={link.href + link.label} href={link.href} className="bmh-pill bmh-pill-static">
          {link.label}
        </Link>
      ))}
    </div>
  )
}
