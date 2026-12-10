/**
 * Sitemap lastmod for static pages (YYYY-MM-DD).
 *
 * Seeded once from git by scripts/seed-lastmod.mjs (the last non-merge
 * commit that changed that route file). Hand-bump the entry in any PR
 * that changes the page's visible content. These are not build times.
 *
 * In the sitemap, /cities is the newer of this entry and the newest
 * CITY_UPDATED value. /blog is the newer of this entry and the newest
 * post date (dateModified, or date when a post has no dateModified).
 */
// STATIC_LASTMOD_START
export const STATIC_LASTMOD: Record<string, string> = {
  '/': '2026-11-24',
  '/browse': '2026-11-24',
  '/calculator': '2026-11-24',
  '/contact': '2026-11-24',
  '/testimonials': '2026-11-24',
  '/manufactured-vs-mobile-home': '2026-11-20',
  '/how-pricing-works': '2026-11-20',
  '/whats-included-in-setup': '2026-11-20',
  '/tiny-homes': '2026-11-11',
  '/cities': '2026-11-28',
  '/blog': '2026-11-24',
}
// STATIC_LASTMOD_END

export function latestDate(dates: Array<string | undefined>): string | undefined {
  let best: string | undefined
  for (const date of dates) {
    if (!date) continue
    if (!best || date > best) best = date
  }
  return best
}
