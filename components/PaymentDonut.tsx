const COLORS = {
  pi: '#0b1f3a',
  tax: '#b42318',
  insurance: '#64748b',
} as const

function money(n: number) {
  return `$${Math.round(n).toLocaleString('en-US')}`
}

export default function PaymentDonut({
  principalInterest,
  taxes,
  insurance,
}: {
  principalInterest: number
  taxes: number
  insurance: number
}) {
  const parts = [
    { key: 'pi', label: 'Principal and interest', value: Math.max(0, principalInterest), color: COLORS.pi },
    { key: 'tax', label: 'Taxes', value: Math.max(0, taxes), color: COLORS.tax },
    { key: 'insurance', label: 'Insurance', value: Math.max(0, insurance), color: COLORS.insurance },
  ]
  const total = parts.reduce((sum, part) => sum + part.value, 0)
  const radius = 54
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <svg viewBox="0 0 140 140" className="h-40 w-40 shrink-0" role="img" aria-label="Monthly payment breakdown chart">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="16" />
        {total > 0 &&
          parts.map((part) => {
            const length = (part.value / total) * circumference
            const circle = (
              <circle
                key={part.key}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={part.color}
                strokeWidth="16"
                strokeDasharray={`${length} ${circumference - length}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 70 70)"
              />
            )
            offset += length
            return circle
          })}
      </svg>
      <ul className="m-0 grid w-full list-none gap-2 p-0" aria-label="Payment breakdown legend">
        {parts.map((part) => (
          <li key={part.key} className="flex items-center justify-between gap-3 text-sm text-navy">
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-full" style={{ background: part.color }} aria-hidden="true" />
              {part.label}
            </span>
            <span className="font-semibold">{money(part.value)}/mo</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
