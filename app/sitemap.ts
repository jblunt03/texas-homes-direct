import { MetadataRoute } from 'next'
import { sampleListings } from '@/lib/sampleListings'
import { blogPosts } from '@/lib/blogPosts'
import { CITY_UPDATED, publishedCities } from '@/lib/cities'
import { isArchivedPath } from '@/lib/archived'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import {
  FLORESVILLE_PACKAGES_PATH,
  FLORESVILLE_UPDATED,
  LAND_HOME_HUB_PATH,
  LAND_HOME_HUB_UPDATED,
  PACKAGES,
  packagePath,
} from '@/lib/packages'
import { STATIC_LASTMOD, latestDate } from '@/lib/lastmod'

const BASE = 'https://www.texashomesdirect.com'

function entry(
  url: string,
  lastModified: string | undefined,
  changeFrequency: 'weekly' | 'monthly',
  priority: number,
): MetadataRoute.Sitemap[number] {
  return {
    url,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  }
}

function postLastMod(post: { date: string; dateModified?: string }): string {
  return post.dateModified ?? post.date
}

export default function sitemap(): MetadataRoute.Sitemap {
  const cityDates = publishedCities().map((c) => CITY_UPDATED[c.slug])
  const blogDates = blogPosts.map(postLastMod)
  const staticPages = [
    '',
    'browse',
    'calculator',
    'cities',
    'commercial',
    'contact',
    'blog',
    'testimonials',
    'manufactured-vs-mobile-home',
    'how-pricing-works',
    'whats-included-in-setup',
    'tiny-homes',
  ]
    .filter((p) => !isArchivedPath(`/${p}`)) // see lib/archived.ts
    .map((p) => {
      const path = p ? `/${p}` : '/'
      // /cities and /blog can move because a city or a post changed,
      // even when the index route file did not.
      const lastModified =
        path === '/cities'
          ? latestDate([STATIC_LASTMOD['/cities'], ...cityDates])
          : path === '/blog'
            ? latestDate([STATIC_LASTMOD['/blog'], ...blogDates])
            : STATIC_LASTMOD[path]
      return entry(p ? `${BASE}/${p}` : BASE, lastModified, 'weekly', p === '' ? 1 : 0.8)
    })
  // No per-listing last-edited timestamp is stored on the listing or written
  // by scripts/sync-listings.ts, so lastmod is omitted. Do not use the build time.
  const listings = sampleListings.map((l) => entry(`${BASE}/homes/${l.slug}`, undefined, 'weekly', 0.7))
  // Driven by publishedCities() so a new city page appears here automatically
  // the moment its `published` flag flips to true in lib/cities.ts.
  const cityPages = publishedCities().map((c) =>
    entry(`${BASE}/mobile-homes-${c.slug}-tx`, CITY_UPDATED[c.slug], 'monthly', 0.9),
  )
  const blogPages = blogPosts.map((p) => entry(`${BASE}/blog/${p.slug}`, postLastMod(p), 'monthly', 0.6))
  // Land-Home Packages only while lib/features.json "landHomePackages" is on.
  const landHomePages = LAND_HOME_PACKAGES
    ? [LAND_HOME_HUB_PATH, FLORESVILLE_PACKAGES_PATH, ...PACKAGES.map(packagePath)].map((path) => {
        const lastModified =
          path === LAND_HOME_HUB_PATH
            ? LAND_HOME_HUB_UPDATED
            : path === FLORESVILLE_PACKAGES_PATH
              ? FLORESVILLE_UPDATED
              : PACKAGES.find((pkg) => packagePath(pkg) === path)?.updated
        return entry(`${BASE}${path}`, lastModified, 'weekly', 0.8)
      })
    : []
  return [...staticPages, ...listings, ...landHomePages, ...cityPages, ...blogPages]
}
