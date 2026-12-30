import type { Metadata } from 'next'
import { fetchAllListings } from '@/lib/notion'
import BrowseClient from './BrowseClient'
import JsonLd from '@/components/JsonLd'
import { isPromoActive } from '@/lib/promo'
import { SITE_ORIGIN } from '@/lib/launch'
import { breadcrumb, graph, orgRef } from '@/lib/schema'

export const revalidate = 3000

const TITLE = 'Manufactured Homes for Sale in Texas | Texas Mobile Home Co'
const DESCRIPTION =
 'Browse singlewides, doublewides, and tiny homes. Every home priced to give Texas families more for their money. Delivered anywhere in Texas.'
const CANONICAL = `${SITE_ORIGIN}/browse`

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

export default async function BrowsePage({
 searchParams,
}: {
 searchParams: { type?: string; max?: string; beds?: string; baths?: string; sqft?: string; mfr?: string; sort?: string }
}) {
 const allListings = await fetchAllListings()
 const listings = allListings
 .filter((l) => l.status === 'Active' || l.status === 'Repo Deal')
 .map(({ region: _region, legacySlugs: _legacy, notionId: _notion, ...listing }) => listing)

 return (
 <>
 <JsonLd data={graph([
 orgRef(),
 { '@type': 'CollectionPage', name: TITLE, description: DESCRIPTION, url: CANONICAL },
 breadcrumb([{ name: 'Home', path: '/' }, { name: 'Inventory', path: '/browse' }]),
 ])} />
 <BrowseClient
 initialType={searchParams.type ?? 'all'}
 initialMax={searchParams.max ?? ''}
 initialBeds={searchParams.beds ?? ''}
 initialBaths={searchParams.baths ?? ''}
 initialSqft={searchParams.sqft ?? ''}
 initialMfr={searchParams.mfr ?? ''}
 initialSort={searchParams.sort ?? ''}
 listings={listings}
 promoActiveAtRender={isPromoActive()}
 />
 </>
 )
}
