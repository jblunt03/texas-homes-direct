import { MetadataRoute } from 'next'
import { SHOP_PREVIEW_PATH } from '@/lib/shopPreview'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', SHOP_PREVIEW_PATH] },
    sitemap: 'https://www.texashomesdirect.com/sitemap.xml',
  }
}
