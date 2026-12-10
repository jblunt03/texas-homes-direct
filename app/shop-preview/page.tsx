import type { Metadata } from 'next'
import { fetchAllListings } from '@/lib/notion'
import {
  BRAND_PLACEHOLDER,
  applyShopQuery,
  bedOptions,
  parseShopQuery,
  toShopHomes,
} from '@/lib/shopPreview'
import ShopView from './ShopView'
import './shop-preview.css'

const TITLE = `Shop | ${BRAND_PLACEHOLDER}`
const DESCRIPTION = 'Private preview of new single-wide and double-wide homes.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  keywords: [],
  authors: [{ name: BRAND_PLACEHOLDER }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: BRAND_PLACEHOLDER,
    url: '/shop-preview',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default async function ShopPreviewPage({
  searchParams,
}: {
  searchParams: {
    price?: string | string[]
    stock?: string | string[]
    wide?: string | string[]
    beds?: string | string[]
    sort?: string | string[]
  }
}) {
  const catalog = toShopHomes(await fetchAllListings())
  const query = parseShopQuery(searchParams)
  const homes = applyShopQuery(catalog, query)

  return (
    <ShopView homes={homes} total={catalog.length} query={query} beds={bedOptions(catalog)} />
  )
}
