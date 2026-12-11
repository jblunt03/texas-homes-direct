'use client'
import { useId, useState } from 'react'

export interface FaqItem {
  q: string
  a: string
  /** Visible answer HTML when the answer needs a link or a wording-check comment. `a` stays the plain text. */
  html?: string
}

export default function FaqAccordion({
  items,
  defaultOpen = 0,
}: {
  items: FaqItem[]
  defaultOpen?: number | null
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const uid = useId()

  return (
    <div>
      {items.map((item, i) => (
        <div
          key={i}
          className={`bmh-faq-item${open === i ? ' bmh-is-open' : ''}`}
        >
          <button
            type="button"
            id={`${uid}-q${i}`}
            className="bmh-faq-q"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            aria-controls={`${uid}-a${i}`}
          >
            <span>{item.q}</span>
            <span className="bmh-faq-toggle" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </span>
          </button>
          {item.html ? (
            <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} className="bmh-faq-a" dangerouslySetInnerHTML={{ __html: item.html }} />
          ) : (
            <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} className="bmh-faq-a">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  )
}
