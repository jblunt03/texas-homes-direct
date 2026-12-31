import Image from 'next/image'
import Link from 'next/link'
import type { Listing } from '@/lib/sampleListings'
import ListingPrice from '@/components/ListingPrice'
import Badge from '@/components/ui/Badge'
import { CLEARANCE_LABEL, isClearance } from '@/lib/badges'
import { isFeatured } from '@/lib/featured'
import { isTinyHome } from '@/lib/tinyHomes'
import { bedBathLine } from '@/lib/specs'
import { cardObjectPosition, isFloorplanFront } from '@/lib/cardImage'

/**
 * Inventory card shared by the homepage (and, in later passes, /browse).
 * Price comes from the existing ListingPrice component, unchanged.
 * Not a nested-link card: the title link's ::after covers the card (.bmh-card-link).
 */
export default function HomeCard({
  listing,
  priority = false,
  alt,
  cashOnly = false,
}: {
  listing: Listing
  priority?: boolean
  alt?: string
  cashOnly?: boolean
}) {
  const type = isTinyHome(listing) ? 'Tiny Home' : listing.wideType === 'Double Wide' ? 'Double-Wide' : 'Single-Wide'
  const floorplanOnly = isFloorplanFront(listing)
  const objectPosition = cardObjectPosition(listing.slug)
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-shadow hover:shadow-card-hover">
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-50">
        {listing.images[0] && (
          <Image
            src={listing.images[0]}
            alt={alt ?? `${listing.title} exterior`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 25vw"
            className={floorplanOnly ? 'object-contain p-3' : 'object-cover transition-transform duration-500 group-hover:scale-105'}
            style={floorplanOnly || !objectPosition ? undefined : { objectPosition }}
          />
        )}
        <div className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-1.5">
          <Badge>{type}</Badge>
          {isClearance(listing.slug) ? <Badge tone="red">{CLEARANCE_LABEL}</Badge> : isFeatured(listing.slug) ? <Badge tone="red">Featured</Badge> : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="m-0 text-xl font-bold text-navy">
          <Link href={`/homes/${listing.slug}`} className="bmh-card-link">
            {listing.title}
          </Link>
        </h3>
        <p className="mb-4 mt-1 text-sm text-slate-600">
          {bedBathLine(listing.beds, listing.baths)} • {listing.sqft.toLocaleString()} sq ft • {type}
        </p>
        <div className="mt-auto flex flex-col gap-3 border-t border-slate-200 pt-4">
          <span className="min-w-0 text-lg font-bold leading-snug text-navy sm:text-xl">
            <ListingPrice price={listing.price} monthlyPayment={listing.monthlyPayment} cashOnly={cashOnly} />
          </span>
          <span className="inline-flex shrink-0 items-center whitespace-nowrap text-sm font-semibold text-red">
            View details →
          </span>
        </div>
      </div>
    </article>
  )
}
