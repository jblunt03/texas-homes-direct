import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getCityBySlug } from '@/lib/cities'
import { CITY_CONTENT } from '@/lib/cityContent'
import CityPageContentV2 from '@/components/CityPageContentV2'
import { metroMetadata } from '@/lib/seoBatch4'

const SLUG = 'san-antonio'

export function generateMetadata(): Metadata {
  const city = getCityBySlug(SLUG)
  const content = CITY_CONTENT[SLUG]
  if (!city || !content) return { title: 'Not Found' }
  return metroMetadata(SLUG)
}

export default function Page() {
  const city = getCityBySlug(SLUG)
  const content = CITY_CONTENT[SLUG]
  if (!city || !content) notFound()
  return <CityPageContentV2 city={city} content={content} />
}
