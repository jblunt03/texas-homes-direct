import { citySitemapUrls, urlset } from '@/lib/sitemapData'

export function GET() {
 return new Response(urlset(citySitemapUrls()), {
 headers: { 'Content-Type': 'application/xml; charset=utf-8' },
 })
}
