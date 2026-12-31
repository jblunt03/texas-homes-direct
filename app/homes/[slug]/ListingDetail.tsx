'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Listing } from '@/lib/sampleListings'
import PromoBadge from '@/components/PromoBadge'
import { isPromoListing } from '@/lib/promo'
import { CLEARANCE_LABEL, isClearance, listingBadge } from '@/lib/badges'
import { isTinyHome } from '@/lib/tinyHomes'
import { bedBathLine, bedWord, bathWord } from '@/lib/specs'
import dynamic from 'next/dynamic'
import { VIDEOS_ARCHIVED } from '@/lib/archived'
import ListingPrice from '@/components/ListingPrice'
import PriceModeToggle from '@/components/PriceModeToggle'
import { CASH_DELIVERY_NOTE, CASH_ONLY_DELIVERY_NOTE, INCLUDED_HEADING, isDeliveryOrSetup } from '@/lib/includedItems'
import PaymentFootnote, { showsMonthlyPayment } from '@/components/PaymentFootnote'
import SiteLeadForm from '@/components/SiteLeadForm'
import HomeCard from '@/components/ui/HomeCard'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import DealNotice from '@/components/DealNotice'
import CustomizeHome from '@/components/CustomizeHome'
import QuoteSummary, { DEFAULT_QUOTE, type QuoteState } from '@/components/QuoteSummary'
import { isFloorplanFront } from '@/lib/cardImage'

// Loaded only while listing videos aren't archived (lib/archived.json
// "videos"); with the flag set the panel and its reserved space don't render.
const ListingVideoPanel = VIDEOS_ARCHIVED
 ? null
 : dynamic(() => import('@/components/ListingVideo').then((m) => m.ListingVideoPanel))

const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'

/* ── Gallery: large main image + thumbnail strip ─────────── */
function Gallery({
  listing,
  specLabel,
  onCustomize,
}: {
  listing: Listing
  specLabel: string
  onCustomize?: () => void
}) {
  const [idx, setIdx] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const thumbs = useRef<(HTMLButtonElement | null)[]>([])
  const n = listing.images.length
  const go = useCallback(
    (next: number) => {
      const i = (next + n) % n
      setIdx(i)
      thumbs.current[i]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    },
    [n],
  )
  const onKey = (e: React.KeyboardEvent) => {
    if (n < 2) return
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1) }
    if (e.key === 'Escape') setLightbox(false)
  }

  useEffect(() => {
    if (!lightbox) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onWin = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false)
      if (e.key === 'ArrowRight') go(idx + 1)
      if (e.key === 'ArrowLeft') go(idx - 1)
    }
    document.addEventListener('keydown', onWin)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onWin)
    }
  }, [lightbox, idx, go])
  const src = listing.images[idx]
  const isPlan = Boolean(listing.floorplanUrl && src === listing.floorplanUrl) || (idx === 0 && isFloorplanFront(listing))
  const arrow = `absolute top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-card hover:bg-white ${ring}`

  return (
    <div onKeyDown={onKey}>
      <div
        className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy-50"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${listing.title} photos`}
      >
        {src ? (
          <Image
            src={src}
            alt={`${listing.title} — ${specLabel}, photo ${idx + 1} of ${n}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className={isPlan ? 'bg-white object-contain p-6' : 'object-cover'}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-slate-600">{listing.title} · exterior</div>
        )}
        {n > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => go(idx - 1)} className={`${arrow} left-3`}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" aria-label="Next photo" onClick={() => go(idx + 1)} className={`${arrow} right-3`}>
              <span aria-hidden="true">›</span>
            </button>
            <p className="absolute bottom-3 right-3 m-0 rounded-full bg-navy/80 px-3 py-1 text-xs font-semibold text-white" aria-live="polite">
              {idx + 1} / {n}
            </p>
          </>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className={`inline-flex h-12 min-w-[9.5rem] flex-1 items-center justify-center whitespace-nowrap rounded-full border border-navy/20 bg-white px-5 text-[15px] font-semibold text-navy shadow-card sm:flex-none ${ring}`}
        >
          Show photos
        </button>
        {onCustomize && (
        <button
          type="button"
          onClick={onCustomize}
          className={`inline-flex h-12 min-w-[11rem] flex-1 items-center justify-center whitespace-nowrap rounded-full bg-navy px-5 text-[15px] font-semibold text-white shadow-card sm:flex-none ${ring}`}
        >
          Customize Home
        </button>
        )}
      </div>

      {n > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Photo thumbnails">
          {listing.images.map((t, i) => (
            <button
              key={i}
              ref={(el) => { thumbs.current[i] = el }}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`View image ${i + 1} of ${n}`}
              aria-current={i === idx ? 'true' : undefined}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 sm:h-20 sm:w-28 ${ring} ${
                i === idx ? 'border-red' : 'border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              <Image src={t} alt="" fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightbox && (
        <div className="fixed inset-0 z-50 flex flex-col bg-navy/95 p-4" role="dialog" aria-modal="true" aria-label={`${listing.title} photos`}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="m-0 text-sm font-semibold text-white">{idx + 1} / {n}</p>
            <button type="button" onClick={() => setLightbox(false)} className={`h-11 shrink-0 whitespace-nowrap rounded-full bg-white px-4 text-sm font-semibold text-navy ${ring}`}>
              Close
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            {src && (
              <Image
                src={src}
                alt={`${listing.title} — ${specLabel}, photo ${idx + 1} of ${n}`}
                fill
                sizes="100vw"
                className={isPlan ? 'object-contain' : 'object-contain'}
              />
            )}
            {n > 1 && (
              <>
                <button type="button" aria-label="Previous photo" onClick={() => go(idx - 1)} className={`${arrow} left-3`}>
                  <span aria-hidden="true">‹</span>
                </button>
                <button type="button" aria-label="Next photo" onClick={() => go(idx + 1)} className={`${arrow} right-3`}>
                  <span aria-hidden="true">›</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const card = 'rounded-2xl border border-slate-200 bg-white p-6 shadow-card'
const h2 = 'm-0 mb-4 text-xl font-bold text-navy'

/* ── Main component ──────────────────────────────────────── */
export default function ListingDetail({
  listing,
  related,
  featuredInCities,
  promoActiveAtRender,
}: {
  listing: Listing
  related: Listing[]
  featuredInCities: { name: string; slug: string }[]
  promoActiveAtRender: boolean
}) {
  const specLabel = `${listing.beds} bed ${listing.baths} bath ${listing.wideType ?? 'manufactured'} home`
  // A listing with no photos yet carries its floorplan as its only image. The
  // gallery already shows it, so the floor plan panel below is skipped and the
  // full-size link moves under the gallery — the floorplan appears once.
  const floorplanOnly = isFloorplanFront(listing)
  const showFloorplanPanel = Boolean(listing.floorplanUrl) && !floorplanOnly
  const type = listing.wideType === 'Double Wide' ? 'Double-Wide' : 'Single-Wide'
  const [customizeOpen, setCustomizeOpen] = useState(false)
  const [quote, setQuote] = useState<QuoteState>(DEFAULT_QUOTE)
  const [deliveredPriceRequest, setDeliveredPriceRequest] = useState(false)

  return (
    <div className="bg-white">
      <DealNotice />
      {/* ── BREADCRUMB ── */}
      <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-[1240px] px-5 pt-5 lg:px-8">
        <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-sm text-slate-600">
          <li><Link href="/" className="text-slate-600 hover:text-navy">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={isTinyHome(listing) ? '/tiny-homes' : '/browse'} className="text-slate-600 hover:text-navy">{isTinyHome(listing) ? 'Tiny Homes' : 'Inventory'}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-navy">{listing.title}</li>
        </ol>
      </nav>

      {/* Mobile: gallery, sidebar, details. Desktop: gallery + details left, sticky sidebar right. */}
      <div className="mx-auto grid w-full max-w-[1240px] gap-x-10 gap-y-8 px-5 py-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-8">
        {/* ── GALLERY ── */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <Gallery listing={listing} specLabel={specLabel} onCustomize={isTinyHome(listing) ? undefined : () => setCustomizeOpen(true)} />
          {floorplanOnly && (
            <div className="mt-4 text-center">
              <Button href={listing.floorplanUrl as string} variant="outline" target="_blank" rel="noopener noreferrer">
                View full-size floor plan →
              </Button>
            </div>
          )}
        </div>

        {/* ── SIDEBAR ── */}
        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-label="Price and contact">
          <div className={`${card} lg:sticky lg:top-28`}>
            <div className="mb-3 flex flex-wrap gap-2">
              {isPromoListing(listing.slug) && <PromoBadge activeAtRender={promoActiveAtRender} />}
              {isClearance(listing.slug) && <span className="bmh-clearance-badge" data-clearance="">{CLEARANCE_LABEL}</span>}
              {listingBadge(listing.slug) && <span className="bmh-listing-badge">{listingBadge(listing.slug)}</span>}
              {isTinyHome(listing) && <Badge tone="navy">Tiny Home</Badge>}
              <Badge tone="red">New</Badge>
              {listing.hudCertified && !isTinyHome(listing) && <Badge tone="navy">HUD Certified</Badge>}
            </div>
            <h1 className="m-0 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">{listing.title}</h1>
            <p className="mb-0 mt-2 text-sm text-slate-600">
              {bedBathLine(listing.beds, listing.baths)} • {listing.sqft.toLocaleString()} sq ft • {type}
            </p>
            {!isTinyHome(listing) && (
              <p className="mb-0 mt-1 text-sm text-slate-600">
                We Deliver Anywhere in Texas
              </p>
            )}
            {isTinyHome(listing) && (
              <p className="mb-0 mt-2 text-sm">
                <Link href="/tiny-homes" className="font-semibold text-navy">See all tiny homes →</Link>
              </p>
            )}

            <div className="my-5 border-t border-slate-200 pt-5">
              {/* Cash price / est. monthly payment (CLAUDE.md "Cash price"). */}
              {!isTinyHome(listing) && <PriceModeToggle placement="listing" />}
              <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-2">
                <ListingPrice variant="detail" price={listing.price} monthlyPayment={listing.monthlyPayment} cashOnly={isTinyHome(listing)} />
                {/* The promo applies to the price shown; never compute a sale or "was" price. */}
                {isPromoListing(listing.slug) && <PromoBadge activeAtRender={promoActiveAtRender} />}
              </div>
              {!isTinyHome(listing) && listing.price > 0 && <PaymentFootnote style={{ marginTop: 12 }} />}
              {!isTinyHome(listing) && (
              <p className="mb-0 mt-3 text-sm">
                <Link href="/financing" className="font-semibold text-navy">Financing →</Link>
                {' · '}
                <Link href={`/calculator?home=${encodeURIComponent(listing.slug)}`} className="font-semibold text-navy">Open full calculator</Link>
              </p>
              )}
              {/* Wording taken from /how-pricing-works; no new claims. */}
              <p className="mb-0 mt-3 text-sm leading-relaxed text-slate-600">
                Utility hookups (water, septic and electric) depend on the property they&rsquo;re going on. Our own
                contractor visits the property and produces an exact bid, and you see that number and approve it
                before it becomes part of your total.{' '}
                <Link href="/how-pricing-works" className="font-semibold text-navy">How pricing works →</Link>
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {!isTinyHome(listing) && (
              <button
                type="button"
                onClick={() => setCustomizeOpen(true)}
                className={`inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-navy text-[15px] font-semibold text-white ${ring}`}
              >
                Customize Home
              </button>
              )}
              <a
                href="#get-info"
                className={`inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-red text-[15px] font-semibold text-white no-underline transition-colors hover:bg-red-dark ${ring}`}
              >
                Get info
              </a>
              <Button href="tel:+18303811309" variant="outline" size="lg">Call (830) 381-1309</Button>
            </div>
          </div>
        </aside>

        {/* ── DETAILS ── */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-start-1 lg:row-start-2">
          {/* Video (click-to-load; archived flag keeps it out) */}
          {ListingVideoPanel && listing.youtubeId && (
            <ListingVideoPanel home={{ title: listing.title, slug: listing.slug, id: listing.id, youtubeId: listing.youtubeId }} />
          )}

          {/* Spec grid */}
          <section className={card} aria-labelledby="specs-h">
            <h2 id="specs-h" className={h2}>Home details</h2>
            <dl className="m-0 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                [bedWord(listing.beds), listing.beds],
                [bathWord(listing.baths), listing.baths],
                ['Sq ft', listing.sqft.toLocaleString()],
                ['Type', type],
                ['Year', listing.year],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-slate-50 p-4 text-center">
                  <dd className="m-0 whitespace-nowrap text-lg font-bold text-navy sm:text-xl">{v}</dd>
                  <dt className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-600">{k}</dt>
                </div>
              ))}
            </dl>
            <p className="mb-0 mt-5 text-base leading-relaxed text-slate-600">{listing.description}</p>
          </section>

          {/* Features / included */}
          <section className={card}>
            <h2 className={h2}>{INCLUDED_HEADING}</h2>
            <ul data-included-list="" className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-3 p-0 sm:grid-cols-2">
              {listing.features.filter((f) => !isDeliveryOrSetup(f)).map((f, i) => (
                <li
                  key={i}
                  data-included-item=""
                  className="bmh-included-item"
                  style={{ alignItems: 'flex-start', gap: 8, fontSize: 15 }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: 16, height: 16, flexShrink: 0, marginTop: 3, color: 'var(--color-red, #C20834)' }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-slate-600">{f}</span>
                </li>
              ))}
            </ul>
            {listing.features.some(isDeliveryOrSetup) && (
              <p className="mb-0 mt-4 text-sm text-slate-600" data-included-note="">
                {isTinyHome(listing) ? CASH_ONLY_DELIVERY_NOTE : CASH_DELIVERY_NOTE}
              </p>
            )}
          </section>

          {/* 3D walk through + floor plan */}
          {(listing.matterportUrl || showFloorplanPanel) && (
            <section className={card}>
              <h2 className={h2}>3D Walk Through</h2>
              <div className={`grid gap-6 ${showFloorplanPanel ? 'xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]' : ''}`}>
                <div>
                  <p className="mb-3 mt-0 text-xs font-semibold uppercase tracking-wider text-slate-600">Virtual tour</p>
                  {listing.matterportUrl ? (
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0f1117]">
                      <iframe
                        src={listing.matterportUrl}
                        title={`${listing.title} — 3D virtual tour`}
                        allow="xr-spatial-tracking"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full border-0"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
                      <p className="m-0 text-sm font-medium text-slate-600">Coming soon</p>
                    </div>
                  )}
                </div>
                {listing.floorplanUrl && !floorplanOnly && (
                  <div>
                    <p className="mb-3 mt-0 text-xs font-semibold uppercase tracking-wider text-slate-600">Floor plan</p>
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <Image
                        src={listing.floorplanUrl}
                        alt={`${listing.title} floor plan`}
                        width={800}
                        height={600}
                        style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }}
                      />
                    </div>
                  </div>
                )}
              </div>
              {!listing.matterportUrl && showFloorplanPanel && (
                <div className="mt-4 text-center">
                  <Button href={listing.floorplanUrl as string} variant="outline" target="_blank" rel="noopener noreferrer">
                    View full-size floor plan →
                  </Button>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* ── GET INFO (GHL form) ── */}
      <section id="get-info" className="scroll-mt-24 bg-slate-50 py-14 pb-28 sm:pb-14" aria-labelledby="get-info-h">
        <div className="mx-auto w-full max-w-3xl px-5">
          <div className={card}>
            <h2 id="get-info-h" className="m-0 text-2xl font-bold text-navy">Ask about this home</h2>
            <p className="mb-6 mt-1 text-sm text-slate-600">No obligation — we&rsquo;ll answer every question.</p>
            {!isTinyHome(listing) && (
              <QuoteSummary homeName={listing.title} price={listing.price} quote={quote} onChange={setQuote} />
            )}
            <SiteLeadForm
              listingTitle={listing.title}
              landStatus={isTinyHome(listing) ? undefined : quote.landStatus}
              deliveredPriceRequest={deliveredPriceRequest}
            />
            <p className="mb-0 mt-4 text-center text-sm text-slate-600">
              Or call <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a>
            </p>
          </div>
        </div>
      </section>

      {/* ── RELATED HOMES ── */}
      {related.length > 0 && (
        <section className="py-14" aria-labelledby="related-h">
          <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-8">
            <h2 id="related-h" className="m-0 mb-6 text-3xl font-bold tracking-tight text-navy">More homes like this one.</h2>
            <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((l) => (
                <li key={l.id}><HomeCard listing={l} cashOnly={isTinyHome(listing) || isTinyHome(l)} /></li>
              ))}
            </ul>
            {!isTinyHome(listing) && related.some(showsMonthlyPayment) && <PaymentFootnote />}
            <div className="mt-8 text-center">
              <Button href="/browse" variant="outline" size="lg">Browse all inventory →</Button>
            </div>
          </div>
        </section>
      )}

      {/* ── FEATURED IN THESE CITIES ── */}
      <section className="pb-14">
        <div className="mx-auto w-full max-w-[1240px] px-5 text-center lg:px-8">
          {featuredInCities.length > 0 && (
            <>
              <p className="mb-3 text-sm text-slate-600">This home is featured on city pages for</p>
              <div className="mb-6 flex flex-wrap justify-center gap-2">
                {featuredInCities.map((c) => (
                  <Link key={c.slug} href={`/mobile-homes-${c.slug}-tx`} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-navy no-underline hover:border-navy">
                    {c.name}, TX
                  </Link>
                ))}
              </div>
            </>
          )}
          <Link href="/cities" className="font-semibold text-red">See every city we deliver to →</Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-navy py-14 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="m-0 text-3xl font-bold tracking-tight text-white">Know what you can afford before you fall in love.</h2>
          <p className="mt-3 text-white/85">
            {isTinyHome(listing)
              ? 'Call (830) 381-1309 or send us a note, and we’ll talk through which homes fit your budget. No obligation.'
              : 'Call (830) 381-1309 or send us a note, and we’ll talk through which homes fit your budget and what your monthly payment looks like. No obligation.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="#get-info" size="lg">Get info</Button>
            <Button href="tel:+18303811309" size="lg" variant="white">Call (830) 381-1309</Button>
          </div>
        </div>
      </section>

      {!isTinyHome(listing) && (
      <CustomizeHome
        homeName={listing.title}
        homeSlug={listing.slug}
        price={listing.price}
        open={customizeOpen}
        quote={quote}
        onClose={() => setCustomizeOpen(false)}
        onQuote={(next) => {
          setQuote((prev) => ({ ...prev, ...next }))
          setDeliveredPriceRequest(true)
        }}
      />
      )}
    </div>
  )
}
