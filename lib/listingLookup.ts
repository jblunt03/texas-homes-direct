import { sampleListings, type Listing } from '@/lib/sampleListings'

const BY_SLUG = new Map(sampleListings.map((l) => [l.slug, l]))

export function findListingByAnySlug(slug: string): Listing | undefined {
  return BY_SLUG.get(slug)
}

export function currentListingSlug(slug: string): string | undefined {
  return BY_SLUG.get(slug)?.slug
}

/** The site's slug for a Notion page, matched by notionId (never Notion's own Slug field). */
const BY_NOTION_ID = new Map(sampleListings.filter((l) => l.notionId).map((l) => [l.notionId!, l]))

export function listingForNotionPage(notionId: string): Listing | undefined {
  return BY_NOTION_ID.get(notionId)
}
