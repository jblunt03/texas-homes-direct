import type { ReactNode } from 'react'

/** Renders legal-counsel [NEEDS: ...] markers so they stay visible until a person fills them. */
export function LegalText({ text }: { text: string }) {
  const parts = text.split(/(\[NEEDS:[^\]]+\])/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[NEEDS:') ? (
          <mark key={i} className="rounded bg-amber-200 px-1 font-semibold text-navy" data-needs="">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="m-0 text-xl font-bold text-navy">{heading}</h2>
      <div className="mt-3 text-base leading-relaxed text-slate-700">{children}</div>
    </section>
  )
}
