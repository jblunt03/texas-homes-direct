import type { Metadata } from 'next'
import { SITE_ORIGIN } from '@/lib/launch'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Texas Mobile Home Co handles information you send when you call or use the contact form.',
  alternates: { canonical: `${SITE_ORIGIN}/privacy` },
  openGraph: {
    title: 'Privacy Policy',
    description: 'How Texas Mobile Home Co handles information you send when you call or use the contact form.',
    url: `${SITE_ORIGIN}/privacy`,
  },
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-14 lg:px-8">
      <h1 className="m-0 text-3xl font-bold tracking-tight text-navy">Privacy Policy</h1>
      <p className="mt-5 text-base leading-relaxed text-slate-700">
        Texas Mobile Home Co uses the information you send to answer your home inquiry. That can include your name, phone number, email, the home you asked about, and anything you write in the message.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        We use that information to contact you about the inquiry. We do not sell it.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        The contact form on this site is provided by a form service. Text-message consent boxes on that form explain how those messages work, including how to reply STOP or HELP.
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        Questions: call <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a>.
      </p>
    </main>
  )
}
