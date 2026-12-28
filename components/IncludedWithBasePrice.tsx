import { BASE_PRICE_INCLUDES } from '@/lib/customizeConfig'

export default function IncludedWithBasePrice() {
  return (
    <div className="rounded-xl bg-white/70 px-3 py-2">
      <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Included with base price</p>
      <ul className="mb-0 mt-2 grid list-none gap-1 p-0 text-sm text-navy">
        {BASE_PRICE_INCLUDES.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
