import { sampleListings } from '@/lib/sampleListings'
import { PACKAGES, packagePath } from '@/lib/packages'
import {
 LAUNCH_BLOG_SLUGS,
 LAUNCH_CITY_SLUGS,
 LAUNCH_DATE,
 LAUNCH_PAGES,
 SITE_ORIGIN,
 cityPath,
} from '@/lib/launch'

export interface SitemapUrl {
 loc: string
 lastmod: string
}

function loc(path: string, lastmod: string = LAUNCH_DATE): SitemapUrl {
 const url = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`
 return { loc: url, lastmod }
}

export function pageSitemapUrls(): SitemapUrl[] {
 const guides = LAUNCH_BLOG_SLUGS.map((slug) => `/blog/${slug}`)
 return [...LAUNCH_PAGES, ...guides].map((path) => loc(path, path === '/tiny-homes' ? '2026-12-28' : LAUNCH_DATE))
}

export function citySitemapUrls(): SitemapUrl[] {
 return LAUNCH_CITY_SLUGS.map((slug) => loc(cityPath(slug)))
}

export function inventorySitemapUrls(): SitemapUrl[] {
 const homes = sampleListings.map((listing) => loc(`/homes/${listing.slug}`))
 const packages = PACKAGES.map((item) => loc(packagePath(item)))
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
 const body = children
 .map(
 (file) =>
 ` <sitemap><loc>${SITE_ORIGIN}/${file}</loc><lastmod>${LAUNCH_DATE}</lastmod></sitemap>`,
 )
 .join('\n')
 return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`
}
