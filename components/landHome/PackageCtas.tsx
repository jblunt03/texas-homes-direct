import TrackedLink from '@/components/landHome/TrackedLink'

/**
 * The Land-Home Packages CTAs: the quote form and the phone. Each fires the
 * GA4 event "land_home_cta" with { cta, page }. `onDark` is for the navy band.
 */
export default function PackageCtas({ page, center = false, onDark = false }: { page: string; center?: boolean; onDark?: boolean }) {
  const base =
    'inline-flex h-12 items-center justify-center rounded-full px-7 text-[15px] font-semibold no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 '
  return (
    <div className={`flex flex-wrap items-center gap-3${center ? ' justify-center' : ''}`}>
      <TrackedLink
        href="/contact#get-info"
        event="land_home_cta"
        params={{ cta: 'quote', page }}
        className={`${base} bg-red text-white hover:bg-red-dark focus-visible:outline-white`}
      >
        Get a Free Quote →
      </TrackedLink>
      <TrackedLink
        href="tel:+18303811309"
        event="land_home_cta"
        params={{ cta: 'phone', page }}
        className={`${base} ${onDark ? 'bg-white text-navy hover:bg-navy-50 focus-visible:outline-white' : 'border border-navy/25 bg-white text-navy hover:border-navy focus-visible:outline-red'}`}
      >
        Or call (830) 381-1309
      </TrackedLink>
    </div>
  )
}
