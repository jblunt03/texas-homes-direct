/**
 * Per-listing promo badges are off. The only offer lines are the two
 * sentences in components/DealNotice.tsx. This module stays so card code
 * compiles without rendering another offer.
 */
export const PROMO = {
 label: '',
 slugs: [] as string[],
 endsAt: '2000-01-01T00:00:00Z',
}

export function isPromoActive(_now: number = Date.now()): boolean {
 return false
}

export function isPromoListing(slug: string): boolean {
 return PROMO.slugs.includes(slug)
}
