import type { ReactNode } from 'react'

/** Small-caps eyebrow + H2 (+ optional lead). `light` for navy backgrounds. */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  light = false,
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  light?: boolean
  className?: string
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`mb-2 text-xs font-semibold uppercase tracking-[0.2em] ${light ? 'text-white/70' : 'text-red'}`}>{eyebrow}</p>
      )}
      <h2 className={`m-0 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {lead && <p className={`mt-3 text-base leading-relaxed sm:text-lg ${light ? 'text-white/80' : 'text-slate-600'}`}>{lead}</p>}
    </div>
  )
}
