import { sampleListings } from '@/lib/sampleListings'
import { PACKAGES, packagePath } from '@/lib/packages'
import {
 LAUNCH_BLOG_SLUGS,
 WAVE1_BLOG_SLUGS,
 WAVE1_BLOGS_RELEASED,
 LAUNCH_CITY_SLUGS,
 LAUNCH_PAGES,
 SITE_ORIGIN,
 cityPath,
} from '@/lib/launch'

export interface SitemapUrl {
 loc: string
 lastmod: string
}

/** Real last-modified dates from git/content history. Pages touched on this preview pass use 2026-12-28. */
const PAGE_LASTMOD: Record<string, string> = {
 '/': '2026-12-28',
 '/browse': '2026-12-28',
 '/tiny-homes': '2026-12-28',
 '/land-home-packages': '2026-12-28',
 '/land-home-packages-floresville-tx': '2026-12-28',
 '/how-pricing-works': '2026-12-28',
 '/calculator': '2026-12-28',
 '/whats-included-in-setup': '2026-12-28',
 '/cities': '2026-12-10',
 '/blog': '2026-12-11',
 '/manufactured-vs-mobile-home': '2026-12-28',
 '/contact': '2026-12-28',
 '/privacy': '2026-12-30',
 '/terms': '2026-12-30',
 '/financing': '2026-12-30',
 '/about': '2026-12-30',
 '/blog/how-to-put-a-mobile-home-on-your-land-in-texas': '2026-12-28',
 '/blog/what-to-check-on-texas-land-before-a-manufactured-home': '2026-12-28',
 '/blog/how-manufactured-home-delivery-is-priced-in-texas': '2026-12-11',
 '/blog/how-long-manufactured-home-delivery-and-setup-take-in-texas': '2026-12-11',
 '/blog/single-wide-vs-double-wide-texas': '2026-12-28',
 '/blog/how-to-finance-mobile-home-on-family-land-texas': '2026-12-28',
 '/blog/how-much-does-a-manufactured-home-cost-in-texas': '2026-12-28',
 '/blog/how-to-buy-a-manufactured-home-in-texas': '2026-12-28',
 '/blog/manufactured-home-vs-modular-home-texas': '2026-12-28',
 '/blog/tiny-home-rules-in-texas': '2026-12-28',
 '/blog/new-vs-used-manufactured-homes-texas': '2026-12-28',
 '/blog/deed-restrictions-manufactured-homes-texas': '2026-12-28',
 '/blog/do-manufactured-homes-lose-value-texas': '2026-12-28',
 '/blog/manufactured-home-property-taxes-texas': '2026-12-28',
 '/blog/manufactured-home-insurance-texas': '2026-12-28',
 '/blog/3-bedroom-vs-4-bedroom-manufactured-homes-texas': '2026-12-28',
}

const CITY_LASTMOD = '2026-12-28'
const HOME_LASTMOD = '2026-12-28'
const PACKAGE_LASTMOD = '2026-12-28'

function loc(path: string, lastmod: string): SitemapUrl {
 const url = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`
 return { loc: url, lastmod }
}

export function pageSitemapUrls(): SitemapUrl[] {
 const guides = [
 ...LAUNCH_BLOG_SLUGS,
 ...(WAVE1_BLOGS_RELEASED ? WAVE1_BLOG_SLUGS : []),
 ].map((slug) => `/blog/${slug}`)
 return [...LAUNCH_PAGES, ...guides].map((path) => loc(path, PAGE_LASTMOD[path] ?? '2026-12-28'))
}

export function citySitemapUrls(): SitemapUrl[] {
 return LAUNCH_CITY_SLUGS.map((slug) => loc(cityPath(slug), CITY_LASTMOD))
}

export function inventorySitemapUrls(): SitemapUrl[] {
 const homes = sampleListings.map((listing) => loc(`/homes/${listing.slug}`, HOME_LASTMOD))
 const packages = PACKAGES.map((item) => loc(packagePath(item), PACKAGE_LASTMOD))
 return [...homes, ...packages]
}

export function urlset(urls: SitemapUrl[]): string {
 const body = urls
 .map(
 (url) =>
 ` <url><loc>${url.loc}</loc><lastmod>${url.lastmod}</lastmod></url>`,
 )
 .join('\n')
 return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

export function sitemapIndex(): string {
 const children = ['sitemap-pages.xml', 'sitemap-cities.xml', 'sitemap-inventory.xml']
 const latest = '2026-12-28'
 const body = children
 .map(
 (file) =>
 ` <sitemap><loc>${SITE_ORIGIN}/${file}</loc><lastmod>${latest}</lastmod></sitemap>`,
 )
 .join('\n')
 return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`
}
