import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fetchAllListings, fetchListingBySlug } from '@/lib/notion'
import { CITY_CONTENT } from '@/lib/cityContent'
import { publishedCities } from '@/lib/cities'
import ListingDetail from './ListingDetail'
import JsonLd from '@/components/JsonLd'
import { isPromoActive } from '@/lib/promo'
import { isTinyHome } from '@/lib/tinyHomes'
import { currentListingSlug } from '@/lib/listingLookup'
import { isLaunchCity } from '@/lib/launch'
import { absUrl, breadcrumb, graph, offerNode, orgRef } from '@/lib/schema'

const SITE_URL = 'https://texasmobilehomeco.com'

export const revalidate = 3000

/** Published city pages whose "Homes to Get You Started" block features this listing. */
function citiesFeaturing(slug: string) {
 return publishedCities()
 // popularHomes may hold legacy slugs (lib/cityContent.ts isn't edited) —
 // compare by the current slug they resolve to.
 .filter((c) => isLaunchCity(c.slug) && CITY_CONTENT[c.slug]?.popularHomes.some((p) => currentListingSlug(p) === slug))
 .map((c) => ({ name: c.name, slug: c.slug }))
}

export async function generateStaticParams() {
 const listings = await fetchAllListings()
 return listings.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({
 params,
}: {
 params: { slug: string }
}): Promise<Metadata> {
 const listing = await fetchListingBySlug(params.slug)
 if (!listing) return { title: 'Home Not Found' }
 const wideType = listing.wideType ?? 'Manufactured'
 const title = `${listing.title} ${listing.beds} Bed ${isTinyHome(listing) ? 'Tiny Home' : wideType}`
 const description = isTinyHome(listing)
 ? `${listing.title} is a ${listing.sqft.toLocaleString()} sq ft tiny home with ${listing.beds} bed and ${listing.baths} bath.`
 : `${listing.title} is a ${listing.sqft.toLocaleString()} sq ft ${wideType.toLowerCase()} with ${listing.beds} bed${listing.beds === 1 ? '' : 's'} and ${listing.baths} bath${listing.baths === 1 ? '' : 's'}. We deliver anywhere in Texas.`
 const url = `${SITE_URL}/homes/${listing.slug}`
 if (!description.startsWith(listing.title)) {
 throw new Error(`Home meta must start with the listing title: ${listing.slug}`)
 }
 return {
 title,
 description,
 alternates: { canonical: url },
 openGraph: {
 title,
 description,
 url,
 siteName: 'Texas Mobile Home Co',
 ...(listing.images[0] ? { images: [{ url: absUrl(listing.images[0]) }] } : {}),
 },
 twitter: {
 card: 'summary_large_image',
 title,
 description,
 },
 }
}

export default async function HomeListingPage({
 params,
}: {
 params: { slug: string }
}) {
 const [listing, allListings] = await Promise.all([
 fetchListingBySlug(params.slug),
 fetchAllListings(),
 ])

 if (!listing) notFound()

 // Related: deterministic rotation so every listing gets inbound cards.
 // Prefer the same bed count, then the next homes in slug order.
 const catalog = allListings
 .filter((l) => l.status === 'Active' || l.status === 'Repo Deal')
 .slice()
 .sort((a, b) => a.slug.localeCompare(b.slug))
 const start = Math.max(0, catalog.findIndex((l) => l.slug === listing.slug))
 const rotated = catalog.slice(start + 1).concat(catalog.slice(0, start + 1)).filter((l) => l.slug !== listing.slug)
 const related = [
 ...rotated.filter((l) => l.beds === listing.beds),
 ...rotated.filter((l) => l.beds !== listing.beds),
 ].slice(0, 3)

 const url = `${SITE_URL}/homes/${listing.slug}`
 const brandName = listing.manufacturer && listing.manufacturer !== 'Texas Mobile Home Co'
 ? listing.manufacturer
 : undefined
 const showOffer = listing.price > 0 && (listing.status === 'Active' || listing.status === 'Repo Deal')
 const product: Record<string, unknown> = {
 '@type': 'Product',
 '@id': `${url}#product`,
 name: listing.title,
 description: listing.description,
 image: listing.images.map((src) => absUrl(src)),
 sku: listing.id,
 category: 'Manufactured home',
 }
 if (brandName) product.brand = { '@type': 'Brand', name: brandName }
 if (showOffer) product.offers = offerNode(url, listing.price)

 const pageGraph = graph([
 orgRef(),
 product,
 breadcrumb(
 isTinyHome(listing)
 ? [
 { name: 'Home', path: '/' },
 { name: 'Tiny Homes', path: '/tiny-homes' },
 { name: listing.title, path: `/homes/${listing.slug}` },
 ]
 : [
 { name: 'Home', path: '/' },
 { name: 'Inventory', path: '/browse' },
 { name: listing.title, path: `/homes/${listing.slug}` },
 ],
 ),
 ])

 const featuredInCities = citiesFeaturing(listing.slug)

 return (
 <>
 <JsonLd data={pageGraph} />
 <ListingDetail
 listing={(({ region: _region, ...rest }) => rest)(listing)}
 related={related.map(({ region: _region, ...rest }) => rest)}
 featuredInCities={featuredInCities}
 promoActiveAtRender={isPromoActive()}
 />
 </>
 )
}
