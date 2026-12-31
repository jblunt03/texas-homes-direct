/**
 * Per-listing promo badges are off. The only offer lines are the two
 * offer lines. Promos are off. This module stays so card code
 * compiles without rendering another offer.
 */
export const PROMO = {
 label: '',
 slugs: [] as string[],
}

export function isPromoActive(): boolean {
 return false
}

export function isPromoListing(slug: string): boolean {
 return PROMO.slugs.includes(slug)
}
