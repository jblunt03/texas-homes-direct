import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/ui/PageHero'
import PageSection from '@/components/ui/PageSection'
import CtaBand from '@/components/ui/CtaBand'
import Button from '@/components/ui/Button'
import { SITE_ORIGIN } from '@/lib/launch'
import { breadcrumb, graph, orgRef } from '@/lib/schema'

const PAGE_URL = `${SITE_ORIGIN}/about`
const TITLE = 'About Texas Mobile Home Co | Manufactured Homes in Texas'
const DESCRIPTION =
  'Texas Mobile Home Co is a family-owned, faith-based business selling new manufactured homes across Texas. Hours are Monday through Saturday, 8:00 AM to 6:00 PM CST.'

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

export default function AboutPage() {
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
          },
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ])}
      />
      <PageHero
        eyebrow="About"
        title="About Texas Mobile Home Co"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        actions={
          <>
            <Button href="/contact#get-info" size="lg">Contact us</Button>
            <Button href="tel:+18303811309" variant="white" size="lg">Call (830) 381-1309</Button>
          </>
        }
      >
        <p>
          Texas Mobile Home Co is a small, family-owned, faith-based business. We sell new manufactured homes across Texas.
        </p>
      </PageHero>

      <PageSection width="prose">
        <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">What we sell</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          We sell new single wide and double wide manufactured homes, and the park-model homes listed as{' '}
          <Link href="/tiny-homes" className="font-semibold text-navy">tiny homes</Link>. We also sell{' '}
          <Link href="/land-home-packages" className="font-semibold text-navy">land-home packages</Link>, where a home and its lot are sold together.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          We deliver anywhere in Texas. Every listing shows its cash price. The cash price covers the home. Delivery and setup are quoted separately and are not included in the listed monthly estimate.
        </p>
      </PageSection>

      <PageSection tone="soft" width="prose">
        <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">How buying works</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-slate-600">
          <li>Pick a floor plan from <Link href="/browse" className="font-semibold text-navy">browse our homes</Link>.</li>
          <li>Tell us the property address so delivery can be quoted for that site.</li>
          <li>Utility hookups are estimated by phone, then bid after a contractor visits the land. You approve that bid before it is final.</li>
          <li>Call <a href="tel:+18303811309" className="font-semibold text-navy">(830) 381-1309</a> or use the <Link href="/contact" className="font-semibold text-navy">contact form</Link> to talk through the home, the land, and financing.</li>
        </ol>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Hours are Monday through Saturday, 8:00 AM to 6:00 PM CST.
        </p>
      </PageSection>

      <CtaBand heading="Talk with Texas Mobile Home Co." />
    </>
  )
}
