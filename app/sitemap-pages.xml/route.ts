import { pageSitemapUrls, urlset } from '@/lib/sitemapData'

export function GET() {
 return new Response(urlset(pageSitemapUrls()), {
 headers: { 'Content-Type': 'application/xml; charset=utf-8' },
 })
}
