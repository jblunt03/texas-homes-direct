import { inventorySitemapUrls, urlset } from '@/lib/sitemapData'

export function GET() {
 return new Response(urlset(inventorySitemapUrls()), {
 headers: { 'Content-Type': 'application/xml; charset=utf-8' },
 })
}
