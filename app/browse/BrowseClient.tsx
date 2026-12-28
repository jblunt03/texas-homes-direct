'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import type { Listing } from '@/lib/sampleListings'
import HomeCard from '@/components/ui/HomeCard'
import Button from '@/components/ui/Button'
import PaymentFootnote, { showsMonthlyPayment } from '@/components/PaymentFootnote'
import PriceModeToggle from '@/components/PriceModeToggle'
import { featuredRank } from '@/lib/featured'
import { usePriceMode } from '@/lib/priceModeClient'

type Type = 'all' | 'single' | 'double'
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'size-desc'

const TYPES: { value: Type; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'single', label: 'Single-Wide' },
  { value: 'double', label: 'Double-Wide' },
]
const BEDS = [
  { value: '', label: 'Any' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4+' },
]
const SORTS: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'size-desc', label: 'Largest first' },
]
// Same ceilings as the homepage search. $200,000 is always offered so every
// current listing (all priced under that cap) can be browsed from one chip.
const MAX_STEPS = [80000, 100000, 130000, 200000]
const EAGER_CARDS = 4

const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'
const money = (n: number) => `$${n.toLocaleString('en-US')}`
const shortMoney = (n: number) => `$${Math.round(n / 1000)}K`

function typeOf(l: Listing): Exclude<Type, 'all'> {
  return l.wideType === 'Double Wide' ? 'double' : 'single'
}
const floorplanOnly = (l: Listing) => Boolean(l.floorplanUrl && l.images.length === 1 && l.images[0] === l.floorplanUrl)

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${ring} ${
        active ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy hover:border-navy'
      }`}
    >
      {children}
    </button>
  )
}

type Controls = {
  type: Type
  setType: (t: Type) => void
  beds: string
  setBeds: (b: string) => void
  max: string
  setMax: (m: string) => void
  sort: Sort
  setSort: (s: Sort) => void
  maxOptions: number[]
}

function Row({ label, wrap, children }: { label: string; wrap?: boolean; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className={`flex gap-2 ${wrap ? 'flex-col items-stretch' : 'items-center'}`}>
      <span className={`${wrap ? '' : 'w-14 shrink-0'} text-xs font-semibold uppercase tracking-wider text-slate-600`}>{label}</span>
      <div className={`flex gap-2 py-1 ${wrap ? 'flex-wrap' : 'overflow-x-auto'}`}>{children}</div>
    </div>
  )
}

function ChipRows({ c, wrap = false }: { c: Controls; wrap?: boolean }) {
  return (
    <>
      <Row label="Price" wrap={wrap}>
        <Chip active={c.max === ''} onClick={() => c.setMax('')}>Any</Chip>
        {c.maxOptions.map((m) => (
          <Chip key={m} active={c.max === String(m)} onClick={() => c.setMax(String(m))}>
            {m === 200000 ? '≤ $200K' : `Under ${shortMoney(m)}`}
          </Chip>
        ))}
      </Row>
      <Row label="Beds" wrap={wrap}>
        {BEDS.map((b) => (
          <Chip key={b.value} active={c.beds === b.value} onClick={() => c.setBeds(b.value)}>{b.label}</Chip>
        ))}
      </Row>
      <Row label="Type" wrap={wrap}>
        {TYPES.map((t) => (
          <Chip key={t.value} active={c.type === t.value} onClick={() => c.setType(t.value)}>{t.label}</Chip>
        ))}
        <Link
          href="/tiny-homes"
          className={`inline-flex h-10 shrink-0 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-navy no-underline hover:border-navy ${ring}`}
        >
          Tiny Homes
        </Link>
      </Row>
    </>
  )
}

function SortSelect({ c, id }: { c: Controls; id: string }) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-navy">Sort</label>
      <select
        id={id}
        value={c.sort}
        onChange={(e) => c.setSort(e.target.value as Sort)}
        className={`h-10 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-navy ${ring}`}
      >
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
    </div>
  )
}

export default function BrowseClient({
  initialType,
  initialMax = '',
  initialBeds = '',
  initialSort = '',
  listings,
}: {
  initialType: string
  initialMax?: string
  initialBeds?: string
  initialSort?: string
  listings: Listing[]
  promoActiveAtRender?: boolean
}) {
  const mode = usePriceMode()
  const prices = listings.map((l) => l.price).filter((p) => p > 0)
  const lo = Math.min(...prices)
  const hi = Math.max(...prices)
  const maxOptions = useMemo(
    () => MAX_STEPS.filter((m) => m > lo && (m < hi || m === 200000)),
    [lo, hi],
  )

  const [type, setType] = useState<Type>(TYPES.some((t) => t.value === initialType) ? (initialType as Type) : 'all')
  const [beds, setBeds] = useState(BEDS.some((b) => b.value === initialBeds) ? initialBeds : '')
  const [max, setMax] = useState(MAX_STEPS.map(String).includes(initialMax) ? initialMax : '')
  const [sort, setSort] = useState<Sort>(SORTS.some((s) => s.value === initialSort) ? (initialSort as Sort) : 'featured')
  const [sheetOpen, setSheetOpen] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)

  // Keep the URL in step with the controls (no navigation, no server round trip).
  useEffect(() => {
    const q = new URLSearchParams()
    if (type !== 'all') q.set('type', type)
    if (beds) q.set('beds', beds)
    if (max) q.set('max', max)
    if (sort !== 'featured') q.set('sort', sort)
    const qs = q.toString()
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
  }, [type, beds, max, sort])

  const filtered = useMemo(() => {
    const val = (l: Listing) => (mode === 'payment' ? l.monthlyPayment : l.price)
    return listings
      .filter((l) => type === 'all' || typeOf(l) === type)
      .filter((l) => !beds || (beds === '4' ? l.beds >= 4 : l.beds === Number(beds)))
      .filter((l) => !max || (l.price > 0 && l.price <= Number(max)))
      .slice()
      .sort((a, b) => {
        if (sort === 'featured') return featuredRank(a.slug) - featuredRank(b.slug) || Number(floorplanOnly(a)) - Number(floorplanOnly(b))
        if (sort === 'size-desc') return b.sqft - a.sqft
        const va = val(a), vb = val(b)
        if (!va || !vb) return Number(!va) - Number(!vb)
        return sort === 'price-asc' ? va - vb : vb - va
      })
  }, [listings, type, beds, max, sort, mode])

  const clear = useCallback(() => {
    setType('all'); setBeds(''); setMax(''); setSort('featured')
  }, [])
  const activeCount = (type !== 'all' ? 1 : 0) + (beds ? 1 : 0) + (max ? 1 : 0)

  const controls: Controls = { type, setType, beds, setBeds, max, setMax, sort, setSort, maxOptions }

  const closeSheet = useCallback(() => {
    setSheetOpen(false)
    openerRef.current?.focus()
  }, [])

  // Bottom sheet: Esc closes, Tab stays inside, page behind doesn't scroll.
  useEffect(() => {
    if (!sheetOpen) return
    const sheet = sheetRef.current
    sheet?.querySelector<HTMLElement>('button')?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return closeSheet()
      if (e.key !== 'Tab' || !sheet) return
      const items = Array.from(sheet.querySelectorAll<HTMLElement>('button, select, a[href]'))
      const first = items[0], last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [sheetOpen, closeSheet])

  const countLabel = `${filtered.length} ${filtered.length === 1 ? 'home' : 'homes'}`

  return (
    <div className="bmh-wide-inventory bg-white">
      {/* Header band */}
      <section className="bg-navy py-10 text-white sm:py-14">
        <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{listings.length} homes available</p>
          <h1 className="m-0 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Browse the <em>lot.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Every home on our lot is priced to give Texas families more for their money. Filter by type, walk through the
            specs, and call us when you find the one — we&rsquo;ll handle delivery and setup from there.
          </p>
          <p className="mt-3 max-w-2xl text-sm font-semibold text-white/90 sm:text-base">
            All {listings.length} homes listed here are priced at {money(hi)} or less, from {money(lo)}. Every current standalone home is under $200,000.
          </p>
          <div className="mt-6">
            <PriceModeToggle placement="browse" />
          </div>
        </div>
      </section>

      {/* Sticky filter bar */}
      <div className="sticky top-16 z-20 border-b border-slate-200 bg-white/95 backdrop-blur lg:top-20">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-3 lg:px-8">
          <div className="flex items-center justify-between gap-3 lg:hidden">
            <button
              ref={openerRef}
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-haspopup="dialog"
              className={`inline-flex h-11 items-center gap-2 rounded-full border border-navy/25 px-5 text-sm font-semibold text-navy ${ring}`}
            >
              Filter{activeCount > 0 ? ` (${activeCount})` : ''}
            </button>
            <p className="m-0 text-sm font-semibold text-navy" aria-live="polite">{countLabel}</p>
            <SortSelect c={controls} id="sort-m" />
          </div>
          <div className="hidden flex-col gap-1 lg:flex">
            <ChipRows c={controls} />
            <div className="flex items-center justify-between pt-1">
              <p className="m-0 text-sm font-semibold text-navy" aria-live="polite">{countLabel}</p>
              <div className="flex items-center gap-4">
                {activeCount > 0 && (
                  <button type="button" onClick={clear} className={`rounded text-sm font-semibold text-red underline ${ring}`}>Clear filters</button>
                )}
                <SortSelect c={controls} id="sort-d" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile bottom sheet */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy/50" onClick={closeSheet} aria-hidden="true" />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filter homes"
            className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-2xl bg-white p-5 shadow-card-hover"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="m-0 text-lg font-bold text-navy">Filter</h2>
              <button type="button" onClick={closeSheet} className={`h-10 rounded-full px-3 text-sm font-semibold text-navy ${ring}`}>Close</button>
            </div>
            <div className="flex flex-col gap-3 overflow-y-auto pb-4">
              <ChipRows c={controls} wrap />
              <SortSelect c={controls} id="sort-s" />
            </div>
            <div className="flex gap-3 border-t border-slate-200 pt-4">
              <button type="button" onClick={clear} className={`h-12 rounded-full border border-navy/25 px-5 text-sm font-semibold text-navy ${ring}`}>Clear filters</button>
              <button type="button" onClick={closeSheet} className={`h-12 flex-1 rounded-full bg-red text-[15px] font-semibold text-white ${ring}`}>
                Show {filtered.length} {filtered.length === 1 ? 'home' : 'homes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <section className="bg-slate-50 py-10" aria-label="Results">
        <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-8">
          {filtered.length > 0 ? (
            <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((l, i) => (
                <li key={l.id}>
                  <HomeCard listing={l} priority={i < EAGER_CARDS} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <h2 className="m-0 text-xl font-bold text-navy">No homes match these filters</h2>
              <p className="mt-2 text-slate-600">Price range in inventory: {money(lo)} to {money(hi)}.</p>
              <button type="button" onClick={clear} className={`mt-4 h-11 rounded-full bg-red px-6 text-sm font-semibold text-white ${ring}`}>Clear filters</button>
            </div>
          )}
          {filtered.some(showsMonthlyPayment) && <PaymentFootnote />}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-14 text-center">
        <div className="mx-auto max-w-2xl px-5">
          <p className="text-lg text-slate-600">
            Don&rsquo;t see what you&rsquo;re looking for? We can order any factory floor plan, in any size.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button href="/contact#get-info" size="lg">Get info</Button>
            <Button href="tel:+18303811309" size="lg" variant="outline">Call (830) 381-1309</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
