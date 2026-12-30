import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_ORIGIN } from '@/lib/launch'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Texas Mobile Home Co is a family-owned, faith-based business selling manufactured homes across Texas. Call (830) 381-1309.',
  alternates: { canonical: `${SITE_ORIGIN}/about` },
  robots: { index: false, follow: false },
}

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-14 lg:px-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">About</p>
      <h1 className="m-0 text-3xl font-bold tracking-tight text-navy sm:text-4xl">About Texas Mobile Home Co</h1>
      <p className="mt-5 text-base leading-relaxed text-slate-700">
        Texas Mobile Home Co is a small, family-owned, faith-based business. We sell new single wide and double wide manufactured homes, and we deliver anywhere in Texas.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        Every listing shows its cash price. The cash price covers the home. Delivery and setup are quoted separately. If you finance, delivery and setup are included in your estimated monthly payment.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        Call <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a> or <Link href="/contact" className="font-semibold text-navy">contact us</Link>.
      </p>
    </main>
  )
}
