import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getCityBySlug } from '@/lib/cities'
import { CITY_CONTENT } from '@/lib/cityContent'
import CityPageContentV2 from '@/components/CityPageContentV2'

const SLUG = 'new-braunfels'

export function generateMetadata(): Metadata {
 const city = getCityBySlug(SLUG)
 const content = CITY_CONTENT[SLUG]
 if (!city || !content) return { title: 'Not Found' }
 const url = `https://texasmobilehomeco.com/mobile-homes-${SLUG}-tx`
 const title = `Mobile Homes for Sale in ${city.name}, TX | Texas Mobile Home Co`
 return {
 title: { absolute: title },
 description: content.metaDescription,
 alternates: { canonical: url },
 openGraph: {
 title,
 description: content.metaDescription,
 url,
 siteName: 'Texas Mobile Home Co',
 locale: 'en_US',
 type: 'website',
 },
 }
}

export default function Page() {
 const city = getCityBySlug(SLUG)
 const content = CITY_CONTENT[SLUG]
 if (!city || !content) notFound()
 return <CityPageContentV2 city={city} content={content} />
}
