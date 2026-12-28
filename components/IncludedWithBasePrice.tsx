import { BASE_PRICE_INCLUDES } from '@/lib/customizeConfig'

export default function IncludedWithBasePrice() {
  return (
    <div className="rounded-xl bg-white px-3 py-3">
      <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Included with base price</p>
      <ul className="mb-0 mt-2 grid list-none gap-2 p-0 text-sm text-navy">
        {BASE_PRICE_INCLUDES.map((item) => (
          <li key={item.label} className="flex flex-wrap items-center gap-2">
            <span>{item.label}</span>
            {'badge' in item && item.badge ? (
              <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                {item.badge}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
