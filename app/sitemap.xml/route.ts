import { sitemapIndex } from '@/lib/sitemapData'

export function GET() {
 return new Response(sitemapIndex(), {
 headers: { 'Content-Type': 'application/xml; charset=utf-8' },
 })
}
