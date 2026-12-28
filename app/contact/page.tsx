import type { Metadata } from 'next'
import Button from '@/components/ui/Button'
import PageHero from '@/components/ui/PageHero'
import PageSection from '@/components/ui/PageSection'
import ContactForm from '@/components/ContactForm'
import JsonLd from '@/components/JsonLd'
import { SITE_ORIGIN } from '@/lib/launch'
import { breadcrumb, faqPage, graph, orgRef } from '@/lib/schema'
import FaqAccordion from '@/components/FaqAccordion'

const TITLE = 'Contact Texas Mobile Home Co'
const DESCRIPTION =
 'Drop us a note or give us a call. We answer the phone ourselves. Serving all of Texas.'
const CANONICAL = 'https://texasmobilehomeco.com/contact'

export const metadata: Metadata = {
 title: { absolute: TITLE },
 description: DESCRIPTION,
 alternates: { canonical: CANONICAL },
 openGraph: {
 title: TITLE,
 description: DESCRIPTION,
 url: CANONICAL,
 siteName: 'Texas Mobile Home Co',
 locale: 'en_US',
 type: 'website',
 },
 twitter: {
 card: 'summary_large_image',
 title: TITLE,
 description: DESCRIPTION,
 },
}

const FAQ_ITEMS = [
 {
 q: 'Do you really deliver to all of Texas?',
 a: 'Yes — every corner of the state. Our crews coordinate transport, blocking, leveling, tie-down, and skirting. The cash price covers the home and delivery and setup are quoted separately — or included in your estimated monthly payment if you finance.',
 },
 {
 q: 'Do I need to own land before I can buy?',
 a: "No. We can finance the home alone. We can also help you scope out a piece of land before you commit if you'd like.",
 },
 {
 q: 'What credit score do I need to qualify?',
 a: 'We work with lenders that approve buyers with scores as low as 400 — sometimes lower with a co-signer or larger down payment.',
 },
 {
 q: 'What about warranties and after-the-sale support?',
 a: "New homes carry the manufacturer's structural warranty (typically 1–2 years) plus appliance and systems coverage. We handle warranty claims for you for the life of the home — call us, not the factory.",
 },
]

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph([
        orgRef(),
        {
          '@type': 'ContactPage',
          url: `${SITE_ORIGIN}/contact`,
          name: 'Contact Texas Mobile Home Co',
        },
        faqPage(FAQ_ITEMS),
        breadcrumb([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]),
      ])} />

      <PageHero
        eyebrow="Get in touch"
        title="Let’s find your forever home."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      >
        <p>
          Whether you&rsquo;ve already picked out a floor plan or you&rsquo;re just kicking the
          tires — drop us a note or give us a call. We answer the phone, and
          we answer it ourselves.
        </p>
      </PageHero>

      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-[1240px] items-start gap-8 px-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12 lg:px-8">
          {/* LEFT: form (first on mobile) */}
          <section id="get-info" aria-labelledby="contact-form-heading" className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-red">Send us a note</p>
            <h2 id="contact-form-heading" className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Tell us what you&rsquo;re looking for.
            </h2>
            <p className="mb-6 mt-3 text-base leading-relaxed text-slate-600">
              Quick questions about a listing or financing — drop a line and
              we&rsquo;ll get back the same day, often within the hour.
            </p>
            <ContactForm />
          </section>

          {/* RIGHT: phone + hours */}
          <aside aria-label="Phone and hours" className="flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-navy p-6 text-white shadow-card sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <h2 className="m-0 mt-4 text-lg font-semibold text-white">Call us</h2>
              <a href="tel:+18303811309" className="mt-1 block text-3xl font-bold tracking-tight text-white no-underline hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                (830) 381-1309
              </a>
              <p className="mb-5 mt-2 text-sm text-white/80">Mon–Sat, 8:00 AM–6:00 PM CST</p>
              <Button href="tel:+18303811309" variant="white" size="lg" className="w-full">Call</Button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-navy-50 p-6 sm:p-8">
              <h2 className="m-0 mb-4 text-lg font-semibold text-navy">Hours</h2>
              <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[15px] text-slate-700">
                <dt className="text-slate-600">Mon–Fri</dt>
                <dd className="m-0">8:00 AM – 6:00 PM</dd>
                <dt className="text-slate-600">Saturday</dt>
                <dd className="m-0">9:00 AM – 5:00 PM</dd>
                <dt className="text-slate-600">Sunday</dt>
                <dd className="m-0">By appointment</dd>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <PageSection tone="soft" width="prose">
        <h2 className="bmh-city-h2">Common questions.</h2>
        <div className="bmh-spacer-sm" />
        <FaqAccordion items={FAQ_ITEMS} defaultOpen={0} />
      </PageSection>
    </>
  )
}
