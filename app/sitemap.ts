import { MetadataRoute } from 'next'
import { sampleListings } from '@/lib/sampleListings'
import { blogPosts } from '@/lib/blogPosts'
import { publishedCities } from '@/lib/cities'
import { isArchivedPath } from '@/lib/archived'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import { FLORESVILLE_PACKAGES_PATH, LAND_HOME_HUB_PATH, PACKAGES, packagePath } from '@/lib/packages'
import { BATCH5_MODIFIED } from '@/lib/seoBatch5'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.texashomesdirect.com'
  const staticPages = [
    '',
    'browse',
    'calculator',
    'cities',
    'single-wide-and-double-wide-mobile-homes-texas',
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
    .map((p) => ({
    url: p ? `${base}/${p}` : base,
    lastModified: p === 'single-wide-and-double-wide-mobile-homes-texas' ? BATCH5_MODIFIED : new Date(),
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.8,
  }))
  const listings = sampleListings.map((l) => ({
    url: `${base}/homes/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))
  // Driven by publishedCities() so a new city page appears here automatically
  // the moment its `published` flag flips to true in lib/cities.ts.
  const cityPages = publishedCities().map((c) => ({
    url: `${base}/mobile-homes-${c.slug}-tx`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))
  const blogPages = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))
  // Land-Home Packages only while lib/features.json "landHomePackages" is on.
  const landHomePages = LAND_HOME_PACKAGES
    ? [LAND_HOME_HUB_PATH, FLORESVILLE_PACKAGES_PATH, ...PACKAGES.map(packagePath)].map((path) => ({
        url: `${base}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }))
    : []
  return [...staticPages, ...listings, ...landHomePages, ...cityPages, ...blogPages]
}
