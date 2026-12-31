import type { Metadata } from 'next'
import { fetchAllListings } from '@/lib/notion'
import JsonLd from '@/components/JsonLd'
import { SITE_ORIGIN } from '@/lib/launch'
import { breadcrumb, graph, orgRef } from '@/lib/schema'
import { Suspense } from 'react'
import CalculatorClient from './CalculatorClient'

const TITLE = 'Payment and Affordability Calculator | Texas Mobile Home Co'
const DESCRIPTION =
  'Estimate a manufactured home price and monthly payment. Call for a delivery and setup quote. Site improvements are quoted separately.'
const CANONICAL = `${SITE_ORIGIN}/calculator`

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

export default async function CalculatorPage() {
  const listings = (await fetchAllListings())
    .filter((l) => l.status === 'Active' || l.status === 'Repo Deal')
    .map(({ region: _region, notionId: _notion, ...listing }) => listing)

  return (
    <>
      <JsonLd
        data={graph([
          orgRef(),
          {
            '@type': 'WebPage',
            name: TITLE,
            description: DESCRIPTION,
            url: CANONICAL,
          },
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Calculator', path: '/calculator' },
          ]),
        ])}
      />
      <Suspense fallback={<p className="px-5 py-10 text-navy">Loading calculator…</p>}>
        <CalculatorClient listings={listings} />
      </Suspense>
    </>
  )
}
