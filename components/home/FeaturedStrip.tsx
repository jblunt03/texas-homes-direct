'use client'
import { useState, type ReactNode } from 'react'

export type StripItem = { id: string; type: 'single' | 'double'; node: ReactNode }

const CHIPS = [
  { value: 'all', label: 'All' },
  { value: 'single', label: 'Single-Wide' },
  { value: 'double', label: 'Double-Wide' },
] as const

/**
 * Chip tabs over the featured grid. Cards are rendered on the server (so the
 * HTML has every card and the real price markup); this only hides/shows them.
 * Mobile: horizontal scroll-snap row. sm+: 2-up, lg+: 4-up grid.
 */
export default function FeaturedStrip({ items }: { items: StripItem[] }) {
  const [active, setActive] = useState<(typeof CHIPS)[number]['value']>('all')
  const visible = items.filter((i) => active === 'all' || i.type === active)

  return (
    <div>
      <div role="group" aria-label="Filter featured homes by type" className="mb-6 flex flex-wrap gap-2">
        {CHIPS.map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={active === c.value}
            onClick={() => setActive(c.value)}
            className={`h-10 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${
              active === c.value ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy hover:border-navy'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <ul className="-mx-5 m-0 flex snap-x snap-mandatory list-none gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {visible.map((i) => (
          <li key={i.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
            {i.node}
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="text-slate-600">No featured homes of this type right now.</p>}
    </div>
  )
}
