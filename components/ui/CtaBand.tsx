import type { ReactNode } from 'react'
import Button from '@/components/ui/Button'

/** Bottom-of-page call-to-action band. "Get info" goes to the form (default /contact#get-info). */
export default function CtaBand({
  heading,
  children,
  getInfoHref = '/contact#get-info',
}: {
  heading: ReactNode
  children?: ReactNode
  getInfoHref?: string
}) {
  return (
    <section aria-labelledby="cta-band-heading" className="bg-navy">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-6 px-5 py-12 sm:py-14 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 id="cta-band-heading" className="m-0 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            {heading}
          </h2>
          {children && <div className="mt-3 text-base leading-relaxed text-white/80">{children}</div>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={getInfoHref} size="lg">Get info</Button>
          <Button href="tel:+18303811309" variant="white" size="lg">Call (830) 381-1309</Button>
        </div>
      </div>
    </section>
  )
}
