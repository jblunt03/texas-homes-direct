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
import { isTinyHome } from '@/lib/tinyHomes'
import DealNotice from '@/components/DealNotice'

type Type = 'all' | 'single' | 'double' | 'tiny'
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'size-desc'
type SqftBucket = '' | 'under-800' | '800-1199' | '1200-1599' | '1600-1999' | '2000-plus'

const TYPES: { value: Type; label: string }[] = [
  { value: 'all', label: 'All homes' },
  { value: 'single', label: 'Single-Wide' },
  { value: 'double', label: 'Double-Wide' },
  { value: 'tiny', label: 'Tiny Homes' },
]
const BEDS = [
  { value: '', label: 'Any' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4+' },
]
const BATHS = [
  { value: '', label: 'Any' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
]
const SQFT_BUCKETS: { value: SqftBucket; label: string }[] = [
  { value: '', label: 'Any size' },
  { value: 'under-800', label: 'Under 800 sq ft' },
  { value: '800-1199', label: '800–1,199 sq ft' },
  { value: '1200-1599', label: '1,200–1,599 sq ft' },
  { value: '1600-1999', label: '1,600–1,999 sq ft' },
  { value: '2000-plus', label: '2,000+ sq ft' },
]
const SORTS: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'size-desc', label: 'Largest first' },
]
const MAX_STEPS = [80000, 115000, 150000, 170000]
const EAGER_CARDS = 4

const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red'
const money = (n: number) => `$${n.toLocaleString('en-US')}`

function typeOf(l: Listing): Exclude<Type, 'all'> {
  if (isTinyHome(l)) return 'tiny'
  return l.wideType === 'Double Wide' ? 'double' : 'single'
}

function inSqftBucket(sqft: number, bucket: SqftBucket): boolean {
  if (!bucket) return true
  if (bucket === 'under-800') return sqft < 800
  if (bucket === '800-1199') return sqft >= 800 && sqft <= 1199
  if (bucket === '1200-1599') return sqft >= 1200 && sqft <= 1599
  if (bucket === '1600-1999') return sqft >= 1600 && sqft <= 1999
  return sqft >= 2000
}

const floorplanOnly = (l: Listing) => Boolean(l.floorplanUrl && l.images.length === 1 && l.images[0] === l.floorplanUrl)

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors ${ring} ${
        active ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy hover:border-navy'
      }`}
    >
      {children}
    </button>
  )
}

type Filters = {
  type: Type
  setType: (t: Type) => void
  beds: string
  setBeds: (b: string) => void
  baths: string
  setBaths: (b: string) => void
  max: string
  setMax: (m: string) => void
  sqft: SqftBucket
  setSqft: (s: SqftBucket) => void
  mfr: string
  setMfr: (m: string) => void
  manufacturers: string[]
  sqftMin: number
  sqftMax: number
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-slate-200 py-4">
      <h2 className="m-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">{title}</h2>
      <div className="flex flex-wrap gap-2">{children}</div>
    </section>
  )
}

function FilterPanel({ f }: { f: Filters }) {
  return (
    <div>
      <Section title="Type">
        {TYPES.map((t) => (
          <Chip key={t.value} active={f.type === t.value} onClick={() => f.setType(t.value)}>
            {t.label}
          </Chip>
        ))}
      </Section>
      <Section title="Price">
        <Chip active={f.max === ''} onClick={() => f.setMax('')}>Any</Chip>
        {MAX_STEPS.map((m) => (
          <Chip key={m} active={f.max === String(m)} onClick={() => f.setMax(String(m))}>
            Up to {money(m)}
          </Chip>
        ))}
      </Section>
      <Section title={`Size (${f.sqftMin.toLocaleString()}–${f.sqftMax.toLocaleString()} sq ft)`}>
        {SQFT_BUCKETS.map((b) => (
          <Chip key={b.value || 'any'} active={f.sqft === b.value} onClick={() => f.setSqft(b.value)}>
            {b.label}
          </Chip>
        ))}
      </Section>
      <Section title="Bedrooms">
        {BEDS.map((b) => (
          <Chip key={b.value || 'any'} active={f.beds === b.value} onClick={() => f.setBeds(b.value)}>
            {b.label}
          </Chip>
        ))}
      </Section>
      <Section title="Bathrooms">
        {BATHS.map((b) => (
          <Chip key={b.value || 'any'} active={f.baths === b.value} onClick={() => f.setBaths(b.value)}>
            {b.label}
          </Chip>
        ))}
      </Section>
      {f.manufacturers.length > 0 && (
        <Section title="Manufacturer">
          <Chip active={f.mfr === ''} onClick={() => f.setMfr('')}>Any</Chip>
          {f.manufacturers.map((name) => (
            <Chip key={name} active={f.mfr === name} onClick={() => f.setMfr(name)}>
              {name}
            </Chip>
          ))}
        </Section>
      )}
    </div>
  )
}

function SortSelect({ sort, setSort, id }: { sort: Sort; setSort: (s: Sort) => void; id: string }) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-navy">Sort</label>
      <select
        id={id}
        value={sort}
        onChange={(e) => setSort(e.target.value as Sort)}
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
  initialBaths = '',
  initialSqft = '',
  initialMfr = '',
  initialSort = '',
  listings,
}: {
  initialType: string
  initialMax?: string
  initialBeds?: string
  initialBaths?: string
  initialSqft?: string
  initialMfr?: string
  initialSort?: string
  listings: Listing[]
  promoActiveAtRender?: boolean
}) {
  const mode = usePriceMode()
  const prices = listings.map((l) => l.price).filter((p) => p > 0)
  const lo = Math.min(...prices)
  const hi = Math.max(...prices)
  const sqftValues = listings.map((l) => l.sqft).filter((n) => n > 0)
  const sqftMin = Math.min(...sqftValues)
  const sqftMax = Math.max(...sqftValues)
  const manufacturers = useMemo(
    () => Array.from(new Set(listings.map((l) => l.manufacturer).filter((n): n is string => Boolean(n)))).sort(),
    [listings],
  )

  const [type, setType] = useState<Type>(TYPES.some((t) => t.value === initialType) ? (initialType as Type) : 'all')
  const [beds, setBeds] = useState(BEDS.some((b) => b.value === initialBeds) ? initialBeds : '')
  const [baths, setBaths] = useState(BATHS.some((b) => b.value === initialBaths) ? initialBaths : '')
  const [max, setMax] = useState(/^\d+$/.test(initialMax) && Number(initialMax) > 0 ? initialMax : '')
  const [sqft, setSqft] = useState<SqftBucket>(SQFT_BUCKETS.some((b) => b.value === initialSqft) ? (initialSqft as SqftBucket) : '')
  const [mfr, setMfr] = useState(manufacturers.includes(initialMfr) ? initialMfr : '')
  const [sort, setSort] = useState<Sort>(SORTS.some((s) => s.value === initialSort) ? (initialSort as Sort) : 'featured')
  const [sheetOpen, setSheetOpen] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const q = new URLSearchParams()
    if (type !== 'all') q.set('type', type)
    if (beds) q.set('beds', beds)
    if (baths) q.set('baths', baths)
    if (max) q.set('max', max)
    if (sqft) q.set('sqft', sqft)
    if (mfr) q.set('mfr', mfr)
    if (sort !== 'featured') q.set('sort', sort)
    const qs = q.toString()
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
  }, [type, beds, baths, max, sqft, mfr, sort])

  const filtered = useMemo(() => {
    const val = (l: Listing) => (mode === 'payment' ? l.monthlyPayment : l.price)
    return listings
      .filter((l) => type === 'all' || typeOf(l) === type)
      .filter((l) => !beds || (beds === '4' ? l.beds >= 4 : l.beds === Number(beds)))
      .filter((l) => !baths || l.baths === Number(baths))
      .filter((l) => !max || (l.price > 0 && l.price <= Number(max)))
      .filter((l) => inSqftBucket(l.sqft, sqft))
      .filter((l) => !mfr || l.manufacturer === mfr)
      .slice()
      .sort((a, b) => {
        if (sort === 'featured') return featuredRank(a.slug) - featuredRank(b.slug) || Number(floorplanOnly(a)) - Number(floorplanOnly(b))
        if (sort === 'size-desc') return b.sqft - a.sqft
        const va = val(a), vb = val(b)
        if (!va || !vb) return Number(!va) - Number(!vb)
        return sort === 'price-asc' ? va - vb : vb - va
      })
  }, [listings, type, beds, baths, max, sqft, mfr, sort, mode])

  const clear = useCallback(() => {
    setType('all')
    setBeds('')
    setBaths('')
    setMax('')
    setSqft('')
    setMfr('')
    setSort('featured')
  }, [])

  const pills = [
    type !== 'all' ? { key: 'type', label: TYPES.find((t) => t.value === type)?.label ?? type, clear: () => setType('all') } : null,
    max ? { key: 'max', label: `Up to ${money(Number(max))}`, clear: () => setMax('') } : null,
    sqft ? { key: 'sqft', label: SQFT_BUCKETS.find((b) => b.value === sqft)?.label ?? sqft, clear: () => setSqft('') } : null,
    beds ? { key: 'beds', label: beds === '4' ? '4+ beds' : `${beds} bed${beds === '1' ? '' : 's'}`, clear: () => setBeds('') } : null,
    baths ? { key: 'baths', label: `${baths} bath${baths === '1' ? '' : 's'}`, clear: () => setBaths('') } : null,
    mfr ? { key: 'mfr', label: mfr, clear: () => setMfr('') } : null,
  ].filter((p): p is { key: string; label: string; clear: () => void } => Boolean(p))

  const activeCount = pills.length
  const filters: Filters = {
    type, setType, beds, setBeds, baths, setBaths, max, setMax, sqft, setSqft, mfr, setMfr,
    manufacturers, sqftMin, sqftMax,
  }

  const closeSheet = useCallback(() => {
    setSheetOpen(false)
    openerRef.current?.focus()
  }, [])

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
    <div className="bg-white">
      <DealNotice />
      <section className="bg-navy py-10 text-white sm:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{listings.length} homes available</p>
          <h1 className="m-0 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Browse Texas homes.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Every home we list is priced to give Texas families more for their money. Filter by type, walk through the
            specs, and call us when you find the one — we&rsquo;ll handle delivery and setup from there.
          </p>
          <div className="mt-6">
            <PriceModeToggle placement="browse" />
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-20 border-b border-slate-200 bg-white/95 backdrop-blur lg:top-20">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-5 py-3 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              ref={openerRef}
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-haspopup="dialog"
              className={`inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-navy/25 px-5 text-sm font-semibold text-navy lg:hidden ${ring}`}
            >
              Filter{activeCount > 0 ? ` (${activeCount})` : ''}
            </button>
            <p className="m-0 text-sm font-semibold text-navy" aria-live="polite">{countLabel}</p>
            <SortSelect sort={sort} setSort={setSort} id="sort-browse" />
          </div>
          {activeCount > 0 && (
            <div className="flex flex-wrap items-center gap-2" aria-label="Applied filters">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">Applied Filters</span>
              {pills.map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  onClick={pill.clear}
                  className={`inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-3 text-sm font-semibold text-white ${ring}`}
                >
                  {pill.label}
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">Remove {pill.label}</span>
                </button>
              ))}
              <button type="button" onClick={clear} className={`h-9 shrink-0 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-red underline ${ring}`}>
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {sheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy/50" onClick={closeSheet} aria-hidden="true" />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filter homes"
            className="absolute inset-y-0 left-0 flex w-[min(100%,360px)] flex-col bg-white shadow-card-hover"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="m-0 text-lg font-bold text-navy">Filters</h2>
              <button type="button" onClick={closeSheet} className={`h-10 rounded-full px-3 text-sm font-semibold text-navy ${ring}`}>Close</button>
            </div>
            <div className="flex-1 overflow-y-auto px-5">
              <FilterPanel f={filters} />
            </div>
            <div className="flex gap-3 border-t border-slate-200 p-4">
              <button type="button" onClick={clear} className={`h-12 shrink-0 whitespace-nowrap rounded-full border border-navy/25 px-5 text-sm font-semibold text-navy ${ring}`}>Clear all</button>
              <button type="button" onClick={closeSheet} className={`h-12 flex-1 whitespace-nowrap rounded-full bg-red text-[15px] font-semibold text-white ${ring}`}>
                Show {filtered.length} {filtered.length === 1 ? 'home' : 'homes'}
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="bg-slate-50 py-10" aria-label="Results">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
          <aside className="hidden lg:block">
            <div className="sticky top-40 rounded-2xl border border-slate-200 bg-white px-4 pb-2 shadow-card">
              <div className="flex items-center justify-between border-b border-slate-200 py-4">
                <h2 className="m-0 text-lg font-bold text-navy">Filters</h2>
                {activeCount > 0 && (
                  <button type="button" onClick={clear} className={`text-sm font-semibold text-red underline ${ring}`}>Clear all</button>
                )}
              </div>
              <FilterPanel f={filters} />
            </div>
          </aside>
          <div>
            {filtered.length > 0 ? (
              <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 xl:grid-cols-3">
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
                <button type="button" onClick={clear} className={`mt-4 h-11 rounded-full bg-red px-6 text-sm font-semibold text-white ${ring}`}>Clear all</button>
              </div>
            )}
            {filtered.some(showsMonthlyPayment) && <PaymentFootnote />}
            <p className="mt-6 text-sm">
              <Link href="/tiny-homes" className="font-semibold text-navy">See all tiny homes →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 text-center">
        <div className="mx-auto max-w-2xl px-5">
          <p className="text-lg text-slate-600">
            Don&rsquo;t see what you&rsquo;re looking for? We can order any factory floor plan, in any size.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button href="/contact#get-info" size="lg">Get info</Button>
            <Button href="tel:+18303811309" size="lg" variant="outline">Call (830) 381-1309</Button>
          </div>
          <p className="mt-5 text-sm">
            <a href="/blog/single-wide-vs-double-wide-texas" className="font-semibold text-navy">Single wide vs. double wide →</a>
          </p>
        </div>
      </section>
    </div>
  )
}
