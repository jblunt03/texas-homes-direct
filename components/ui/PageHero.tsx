import Link from 'next/link'
import type { ReactNode } from 'react'

export type Crumb = { label: string; href?: string }

/**
 * Shared navy page hero band: small red-on-light eyebrow, the page's only H1, intro.
 * `children` is the intro (rendered in a <div> so it can hold several paragraphs).
 */
export default function PageHero({
  eyebrow,
  title,
  children,
  crumbs,
  actions,
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  crumbs?: Crumb[]
  actions?: ReactNode
  className?: string
}) {
  return (
    <section className={`relative isolate overflow-hidden bg-navy ${className}`}>
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-dark via-navy to-navy-900" aria-hidden="true" />
      <div className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-white/75">
            <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href ? (
                    <Link href={c.href} className="text-white/85 underline-offset-2 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff8fa8]">{eyebrow}</p>}
        <h1 className="m-0 max-w-4xl text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg [&_p]:m-0 [&_p+p]:mt-3">{children}</div>}
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  )
}
