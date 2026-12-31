import type { Metadata } from 'next'
import Link from 'next/link'
import FaqAccordion from '@/components/FaqAccordion'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/ui/PageHero'
import PageSection from '@/components/ui/PageSection'
import CtaBand from '@/components/ui/CtaBand'
import Button from '@/components/ui/Button'
import { SITE_ORIGIN } from '@/lib/launch'
import { breadcrumb, faqPage, graph, orgRef } from '@/lib/schema'
import { paymentAssumptionText } from '@/lib/paymentFormula'

const PAGE_URL = `${SITE_ORIGIN}/financing`
const TITLE = 'Manufactured Home Financing in Texas | Texas Mobile Home Co'
const DESCRIPTION =
  'Lenders Texas Mobile Home Co works with for manufactured home financing in Texas. Call (830) 381-1309 or use the contact form. A lender decides approval and terms.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Texas Mobile Home Co',
    locale: 'en_US',
    type: 'website',
  },
}

const LENDERS = [
  '21st Mortgage Corporation',
  'Cascade Financial Services',
  'Triad Financial Services',
  'Porch Pass',
  'FirstBank',
]

const FAQ = [
  {
    q: 'Which lenders does Texas Mobile Home Co work with?',
    a: 'Texas Mobile Home Co works with 21st Mortgage Corporation, Cascade Financial Services, Triad Financial Services, Porch Pass, and FirstBank. A lender decides approval, rate, and terms.',
  },
  {
    q: 'How do I start a financing conversation?',
    a: 'Call (830) 381-1309 or send the contact form. Tell us the home you are looking at and whether you already have land. We can talk through the next step with you.',
  },
  {
    q: 'What down payment do your homes use?',
    a: 'Down payments for our homes are 0–5% down. 0% down is available with 680+ credit. The listed monthly estimate assumes 5% down.',
  },
  {
    q: 'What does the estimated monthly payment assume?',
    a: paymentAssumptionText(),
  },
  {
    q: 'Are delivery and setup in the listed monthly estimate?',
    a: 'No. Delivery and setup are quoted separately and are not included in the listed monthly estimate. Call for a delivery and setup quote.',
  },
]

export default function FinancingPage() {
  return (
    <>
      <JsonLd
        data={graph([
          orgRef(),
          {
            '@type': 'WebPage',
            '@id': PAGE_URL,
            url: PAGE_URL,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: '2026-12-30',
            about: orgRef(),
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.bmh-faq-speakable'] },
          },
          faqPage(FAQ),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Financing', path: '/financing' },
          ]),
        ])}
      />
      <PageHero
        eyebrow="Financing"
        title="Manufactured home financing in Texas"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Financing' },
        ]}
        actions={
          <>
            <Button href="/contact#get-info" size="lg">Contact us</Button>
            <Button href="tel:+18303811309" variant="white" size="lg">Call (830) 381-1309</Button>
          </>
        }
      >
        <p>
          Texas Mobile Home Co works with the lenders below. A lender decides approval, rate, and terms.
          Call or send the contact form to talk through financing for a home.
        </p>
      </PageHero>

      <PageSection>
        <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Lenders we work with</h2>
        <ul className="mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {LENDERS.map((name) => (
            <li key={name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <p className="m-0 text-lg font-bold text-navy">{name}</p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection tone="soft" width="prose">
        <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">How to get started</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Call <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a> or use the{' '}
          <Link href="/contact" className="font-semibold text-navy">contact form</Link>. You can also try the{' '}
          <Link href="/calculator" className="font-semibold text-navy">payment calculator</Link>.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The cash price covers the home. Delivery and setup are quoted separately and are not included in the listed monthly estimate.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Down payments for our homes are 0–5% down. 0% down is available with 680+ credit or when land is used as collateral. The listed monthly estimate assumes 5% down, a 25-year term, and a 9.64% APR. The 680+ credit or own land tier uses 0% down, a 25-year term, and a 7.89% APR.
        </p>
      </PageSection>

      <PageSection width="prose">
        <div className="bmh-faq-speakable">
          <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Financing questions</h2>
          <div className="mt-5">
            <FaqAccordion items={FAQ} defaultOpen={0} />
          </div>
        </div>
      </PageSection>

      <CtaBand heading="Talk through financing for a home." />
    </>
  )
}
