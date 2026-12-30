import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_ORIGIN } from '@/lib/launch'

export const metadata: Metadata = {
  title: 'Financing',
  description: 'Lenders Texas Mobile Home Co works with. Call (830) 381-1309 to talk through financing for a home.',
  alternates: { canonical: `${SITE_ORIGIN}/financing` },
  robots: { index: false, follow: false },
}

const LENDERS = [
  '21st Mortgage',
  'Cascade Financial',
  'Triad Financial Services',
  'PorchPass',
  'FirstBank',
]

export default function FinancingPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-14 lg:px-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Financing</p>
      <h1 className="m-0 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Financing a home</h1>
      <p className="mt-5 text-base leading-relaxed text-slate-700">
        Texas Mobile Home Co works with these lenders. A lender decides approval, rate, and terms. This page does not quote a rate or promise approval.
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-5 text-base text-navy">
        {LENDERS.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <p className="mt-6 text-base leading-relaxed text-slate-700">
        The cash price covers the home. Delivery and setup are quoted separately. If you finance, delivery and setup are included in your estimated monthly payment.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        Call <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a> or use the <Link href="/contact" className="font-semibold text-navy">contact form</Link>. You can also try the <Link href="/calculator" className="font-semibold text-navy">payment calculator</Link>.
      </p>
    </main>
  )
}
