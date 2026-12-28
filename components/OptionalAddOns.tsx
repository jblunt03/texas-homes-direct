'use client'

import { CUSTOMIZE_OPTIONS, type CustomizeOptionId } from '@/lib/customizeConfig'

export default function OptionalAddOns({
  options,
  onToggle,
}: {
  options: Record<CustomizeOptionId, boolean>
  onToggle: (id: CustomizeOptionId) => void
}) {
  return (
    <fieldset className="mt-5 border-0 p-0">
      <legend className="mb-2 text-sm font-semibold text-navy">Optional add-ons</legend>
      <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
        {CUSTOMIZE_OPTIONS.map((opt) => (
          <li key={opt.id}>
            <label className="flex h-full cursor-pointer items-start justify-between gap-3 rounded-xl border border-slate-200 p-3">
              <span>
                <span className="block text-sm font-semibold text-navy">{opt.label}</span>
                <span className="block text-xs text-slate-600">{opt.rangeLabel}</span>
              </span>
              <input
                type="checkbox"
                checked={options[opt.id]}
                onChange={() => onToggle(opt.id)}
                className="mt-1 h-5 w-5"
                aria-label={opt.label}
              />
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}
