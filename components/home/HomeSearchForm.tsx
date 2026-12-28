'use client'

const fieldLabel = 'mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600'
const field =
  'h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-[15px] text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-red'

export default function HomeSearchForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const type = String(data.get('type') || 'all')
    if (type === 'tiny') {
      window.location.assign('/tiny-homes')
      return
    }
    const q = new URLSearchParams()
    if (type === 'single' || type === 'double') q.set('type', type)
    const beds = String(data.get('beds') || '')
    const max = String(data.get('max') || '')
    if (beds) q.set('beds', beds)
    if (max) q.set('max', max)
    const qs = q.toString()
    window.location.assign(qs ? `/browse?${qs}` : '/browse')
  }

  return (
    <form action="/browse" method="get" onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card-hover sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="h-type" className={fieldLabel}>
            Home type
          </label>
          <select id="h-type" name="type" defaultValue="all" className={field}>
            <option value="all">Any Type</option>
            <option value="single">Single-Wide</option>
            <option value="double">Double-Wide</option>
            <option value="tiny">Tiny Homes</option>
          </select>
        </div>
        <div>
          <label htmlFor="h-bed" className={fieldLabel}>
            Bedrooms
          </label>
          <select id="h-bed" name="beds" defaultValue="" className={field}>
            <option value="">Any</option>
            <option value="1">1 bedroom</option>
            <option value="2">2 bedrooms</option>
            <option value="3">3 bedrooms</option>
            <option value="4">4+ bedrooms</option>
          </select>
        </div>
        <div>
          <label htmlFor="h-max" className={fieldLabel}>
            Max price
          </label>
          <select id="h-max" name="max" defaultValue="" className={field}>
            <option value="">Any price</option>
            <option value="80000">Up to $80,000</option>
            <option value="115000">Up to $115,000</option>
            <option value="150000">Up to $150,000</option>
            <option value="170000">Up to $170,000</option>
          </select>
        </div>
        <button
          type="submit"
          className="h-12 self-end whitespace-nowrap rounded-full bg-red px-8 text-[15px] font-semibold text-white transition-colors hover:bg-red-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          Search homes
        </button>
      </div>
    </form>
  )
}
