import type { Listing } from '@/lib/sampleListings'

/**
 * Card photo treatment for a listing's front image.
 * Floor-plan-only fronts use contain so the plan isn't cropped.
 * A few exterior fronts sit off-center in a 16:10 cover crop.
 */
const OBJECT_POSITION: Record<string, string> = {
  'bullard-texas-3-bed-2-bath-single-wide': '32% center',
  'greenville-texas-3-bed-2-bath-single-wide': '42% center',
  'woodville-texas-1-bed-1-bath-tiny-home': '38% center',
  'sealy-texas-3-bed-2-bath-double-wide': 'center 58%',
}

export function isFloorplanFront(listing: Pick<Listing, 'images' | 'floorplanUrl'>): boolean {
  const src = listing.images[0]
  if (!src || !listing.floorplanUrl) return false
  if (src === listing.floorplanUrl) return true
  // Photography-pending homes keep a floor-plan copy as their only image.
  // Coldspring is the exception: its only photo is a real exterior JPEG.
  return listing.images.length === 1 && !/\.jpe?g$/i.test(src)
}

export function cardObjectPosition(slug: string): string | undefined {
  return OBJECT_POSITION[slug]
}
