import { LAUNCH_DATE, SITE_ORIGIN } from '@/lib/launch'

export const ORG_ID = `${SITE_ORIGIN}/#org`
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`

export function absUrl(path: string): string {
 if (path.startsWith('http://') || path.startsWith('https://')) return path
 const p = path.startsWith('/') ? path : `/${path}`
 if (p === '/') return `${SITE_ORIGIN}/`
 return `${SITE_ORIGIN}${p}`
}

/**
 * Full Organization + HomeAndConstructionBusiness node.
 * Texas-wide areaServed only — no street address, ZIP, geo, or sameAs.
 * Hours: Monday–Saturday 08:00–18:00.
 */
export function organizationNode() {
 return {
 '@type': ['Organization', 'HomeAndConstructionBusiness'],
 '@id': ORG_ID,
 name: 'Texas Mobile Home Co',
 url: `${SITE_ORIGIN}/`,
 logo: `${SITE_ORIGIN}/brand/tmhc-logo-stacked.png`,
 description:
 'Texas Mobile Home Co sells new single-wide and double-wide manufactured homes and land-home packages, delivered anywhere in Texas.',
 telephone: '+1-830-381-1309',
 priceRange: '$$',
 areaServed: { '@type': 'State', name: 'Texas' },
 contactPoint: [
 {
 '@type': 'ContactPoint',
 contactType: 'sales',
 telephone: '+1-830-381-1309',
 areaServed: 'US-TX',
 availableLanguage: 'English',
 },
 ],
 openingHoursSpecification: [
 {
 '@type': 'OpeningHoursSpecification',
 dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
 opens: '08:00',
 closes: '18:00',
 },
 ],
 }
}

export function websiteNode() {
 return {
 '@type': 'WebSite',
 '@id': WEBSITE_ID,
 url: `${SITE_ORIGIN}/`,
 name: 'Texas Mobile Home Co',
 publisher: { '@id': ORG_ID },
 }
}

export function orgRef() {
 return { '@id': ORG_ID }
}

export function breadcrumb(items: { name: string; path: string }[]) {
 return {
 '@type': 'BreadcrumbList',
 itemListElement: items.map((item, i) => ({
 '@type': 'ListItem',
 position: i + 1,
 name: item.name,
 item: absUrl(item.path),
 })),
 }
}

export function faqPage(items: { q: string; a: string }[]) {
 return {
 '@type': 'FAQPage',
 mainEntity: items.map((item) => ({
 '@type': 'Question',
 name: item.q,
 acceptedAnswer: { '@type': 'Answer', text: item.a },
 })),
 }
}

export function graph(nodes: object[]) {
 return { '@context': 'https://schema.org', '@graph': nodes }
}

export function offerNode(url: string, price: number) {
 return {
 '@type': 'Offer',
 url,
 priceCurrency: 'USD',
 price: String(price),
 itemCondition: 'https://schema.org/NewCondition',
 availability: 'https://schema.org/InStock',
 seller: orgRef(),
 }
}

export const LAUNCH_MODIFIED = LAUNCH_DATE
