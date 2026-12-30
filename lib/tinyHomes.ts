import type { Listing } from '@/lib/sampleListings'

/**
 * Tiny homes are the listings whose URL ends in `-tiny-home`.
 * Bedroom count is not the rule: The Smithville and The Coldspring have one
 * bedroom and are single wides. URLs stay unchanged.
 */
export function isTinyHome(listing: Pick<Listing, 'slug'>): boolean {
  return listing.slug.endsWith('-tiny-home')
}
