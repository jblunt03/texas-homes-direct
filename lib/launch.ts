/**
 * One allowlist for routes, sitemap, and nav.
 * Releasing a page means adding it here in the same deploy as its sitemap entry.
 * Held pages stay in the repo and 404. The lot-town city page is cut.
 */

export const SITE_ORIGIN = 'https://texasmobilehomeco.com'
export const LAUNCH_DATE = '2026-12-10'

export const LAUNCH_PAGES = [
 '/',
 '/browse',
 '/tiny-homes',
 '/land-home-packages',
 '/land-home-packages-floresville-tx',
 '/how-pricing-works',
 '/calculator',
 '/whats-included-in-setup',
 '/cities',
 '/blog',
 '/manufactured-vs-mobile-home',
 '/contact',
 '/privacy',
 '/terms',
 '/financing',
 '/about',
] as const

export const LAUNCH_CITY_SLUGS = [
 'new-braunfels',
 'houston',
 'austin',
 'dallas',
 'san-antonio',
 'el-paso',
 'lubbock',
 'corpus-christi',
 'amarillo',
 'mcallen',
 'laredo',
 'waco',
 'fort-worth',
] as const

export const LAUNCH_BLOG_SLUGS = [
 'how-to-put-a-mobile-home-on-your-land-in-texas',
 'what-to-check-on-texas-land-before-a-manufactured-home',
 'how-manufactured-home-delivery-is-priced-in-texas',
 'how-long-manufactured-home-delivery-and-setup-take-in-texas',
 'single-wide-vs-double-wide-texas',
 'how-to-finance-mobile-home-on-family-land-texas',
] as const

/**
 * Wave 1 articles. Preview keeps this true so every draft is inspectable.
 * Set to false to hold the wave for a later rollout. Internal links to a
 * held slug must be removed in the same change, or those links 404.
 */
export const WAVE1_BLOGS_RELEASED = true

export const WAVE1_BLOG_SLUGS = [
 'how-much-does-a-manufactured-home-cost-in-texas',
 'how-to-buy-a-manufactured-home-in-texas',
 'manufactured-home-vs-modular-home-texas',
 'tiny-home-rules-in-texas',
 'new-vs-used-manufactured-homes-texas',
 'deed-restrictions-manufactured-homes-texas',
 'do-manufactured-homes-lose-value-texas',
 'manufactured-home-property-taxes-texas',
 'manufactured-home-insurance-texas',
 '3-bedroom-vs-4-bedroom-manufactured-homes-texas',
] as const

const LAUNCH_PAGE_SET = new Set<string>(LAUNCH_PAGES)
const LAUNCH_CITY_SET = new Set<string>(LAUNCH_CITY_SLUGS)
const LAUNCH_BLOG_SET = new Set<string>([
 ...LAUNCH_BLOG_SLUGS,
 ...(WAVE1_BLOGS_RELEASED ? WAVE1_BLOG_SLUGS : []),
])

export function isLaunchCity(slug: string): boolean {
 return LAUNCH_CITY_SET.has(slug)
}

export function isLaunchBlog(slug: string): boolean {
 return LAUNCH_BLOG_SET.has(slug)
}

export function cityPath(slug: string): string {
 return `/mobile-homes-${slug}-tx`
}

/** True when this path is served at launch (pages, inventory, files, APIs). */
export function isServedPath(pathname: string): boolean {
 const path = pathname.split('?')[0].replace(/\/+$/, '') || '/'
 if (path.startsWith('/_next')) return true
 if (path.startsWith('/api/')) return true
 if (path === '/sitemap.xml' || path.startsWith('/sitemap-')) return true
 if (path === '/robots.txt' || path === '/llms.txt' || path === '/manifest.webmanifest' || path === '/favicon.ico') return true
 if (/\.[a-z0-9]+$/i.test(path)) return true
 if (LAUNCH_PAGE_SET.has(path)) return true
 if (path.startsWith('/homes/')) return true
 if (path.startsWith('/land-home-packages/')) return true
 const city = path.match(/^\/mobile-homes-(.+)-tx$/)
 if (city) return LAUNCH_CITY_SET.has(city[1])
 const post = path.match(/^\/blog\/(.+)$/)
 if (post) return LAUNCH_BLOG_SET.has(post[1])
 return false
}
