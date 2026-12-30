import type { Metadata } from 'next'
import { SITE_ORIGIN } from '@/lib/launch'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for using the Texas Mobile Home Co website.',
  alternates: { canonical: `${SITE_ORIGIN}/terms` },
  openGraph: {
    title: 'Terms of Service',
    description: 'Terms for using the Texas Mobile Home Co website.',
    url: `${SITE_ORIGIN}/terms`,
  },
}

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-14 lg:px-8">
      <h1 className="m-0 text-3xl font-bold tracking-tight text-navy">Terms of Service</h1>
      <p className="mt-5 text-base leading-relaxed text-slate-700">
        This website is operated by Texas Mobile Home Co. Listings, cash prices, and estimated monthly payments can change. An estimate is not a loan offer.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        The cash price covers the home. Delivery and setup are quoted separately and are not included in the listed monthly estimate.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        Sending a contact form or calling us does not reserve a home or create a sale. A sale happens only when both sides agree to written terms.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        Questions: call <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a>.
      </p>
    </main>
  )
}
