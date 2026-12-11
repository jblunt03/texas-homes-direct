import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/FaqAccordion'
import { REGION_ORDER, TEXAS_CITIES, type Region } from '@/lib/cities'
import { cityPath, isLaunchCity, SITE_ORIGIN } from '@/lib/launch'
import JsonLd from '@/components/JsonLd'
import { breadcrumb, faqPage, graph, orgRef } from '@/lib/schema'
import {
 BUYING_STEPS,
 CITIES_DESCRIPTION,
 CITIES_FAQS,
 CITIES_LEAD_HTML,
 CITIES_TITLE,
 METRO_QUICK_LINKS,
 REGION_ANCHORS,
 type CopyPart,
} from '@/lib/seoBatch4'

const TITLE = CITIES_TITLE
const DESCRIPTION = CITIES_DESCRIPTION
const CANONICAL = `${SITE_ORIGIN}/cities`

export const metadata: Metadata = {
 title: { absolute: TITLE },
 description: DESCRIPTION,
 // Own openGraph (Next replaces the layout's object, so the shared fields are repeated).
 openGraph: {
 title: TITLE,
 description: DESCRIPTION,
 url: CANONICAL,
 siteName: 'Texas Mobile Home Co',
 locale: 'en_US',
 type: 'website',
 },
 twitter: {
 card: 'summary_large_image',
 title: TITLE,
 description: DESCRIPTION,
 },
 alternates: {
 canonical: CANONICAL,
 },
}


function ProseParts({ parts }: { parts: CopyPart[] }) {
 return (
 <>
 {parts.map((part, i) =>
 part.href ? (
 <Link
 key={i}
 href={part.href}
 style={{ color: 'var(--color-primary)', fontWeight: 500 }}
 >
 {part.text}
 </Link>
 ) : (
 <span key={i}>{part.text}</span>
 ),
 )}
 </>
 )
}

function CtaRow() {
 return (
 <div
 style={{
 display: 'flex',
 flexWrap: 'wrap',
 gap: 16,
 alignItems: 'center',
 }}
 >
 <Link href="/contact" className="bmh-btn bmh-btn-primary bmh-btn-lg">
 Get My Delivery Quote →
 </Link>
 <a
 href="tel:+18303811309"
 style={{ color: 'var(--color-primary)', fontWeight: 500, textDecoration: 'none' }}
 >
 Or call (830) 381-1309
 </a>
 </div>
 )
}

export default function CitiesPage() {
 const visible = TEXAS_CITIES.filter((c) => c.slug !== '')
 const grouped: Partial<Record<Region, typeof visible>> = {}
 for (const c of visible) {
 if (!grouped[c.region]) grouped[c.region] = []
 grouped[c.region]!.push(c)
 }
 for (const region of Object.keys(grouped) as Region[]) {
 grouped[region]!.sort((a, b) => a.name.localeCompare(b.name))
 }
 const regionsWithCities = REGION_ORDER.filter((region) => (grouped[region]?.length ?? 0) > 0)
 const launchCities = visible.filter((c) => isLaunchCity(c.slug))

 const pageGraph = graph([
 orgRef(),
 {
 '@type': 'CollectionPage',
 name: TITLE,
 description: DESCRIPTION,
 url: CANONICAL,
 mainEntity: {
 '@type': 'ItemList',
 itemListElement: launchCities.map((c, i) => ({
 '@type': 'ListItem',
 position: i + 1,
 url: `${SITE_ORIGIN}${cityPath(c.slug)}`,
 name: `Mobile Homes for Sale in ${c.name}, TX`,
 })),
 },
 },
 faqPage(CITIES_FAQS.map((item) => ({ q: item.q, a: item.a }))),
 breadcrumb([{ name: 'Home', path: '/' }, { name: 'Cities', path: '/cities' }]),
 ])

 return (
 <>
 <JsonLd data={pageGraph} />

 <nav aria-label="Breadcrumb" style={{ background: 'var(--color-canvas)', padding: '16px 0 0' }}>
 <div className="bmh-container" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-muted, #6b7280)' }}>
 <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
 <span aria-hidden="true">/</span>
 <span>Cities</span>
 </div>
 </nav>

 {/* ── PAGE HEADER ─────────────────────────────────────────── */}
 <section className="bmh-page-header" style={{ background: 'var(--color-canvas)' }}>
 <div className="bmh-container">
 <span className="bmh-eyebrow">Cities we serve</span>
 <h1>Mobile Homes for Sale Across Texas, Delivered to Your City</h1>
 <p className="bmh-lead" dangerouslySetInnerHTML={{ __html: CITIES_LEAD_HTML }} />
 </div>
 </section>

 {/* ── CTAs ─────────────────────────────────────────────────── */}
 <section className="bmh-section-sm" style={{ background: 'var(--color-canvas)' }}>
 <div className="bmh-container">
 <CtaRow />
 </div>
 </section>

 <section className="bmh-section" style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">Largest Texas metros</h2>
 <p className="bmh-lead" style={{ marginTop: 12 }}>
 Start with the metro closest to your property. We deliver well beyond them.
 </p>
 </div>
 <div className="bmh-spacer-md" />
 <div className="bmh-city-grid">
 {METRO_QUICK_LINKS.map((metro) => {
 const slug = metro.href.replace('/mobile-homes-', '').replace('-tx', '')
 const label = `Mobile homes in ${metro.name}`
 return isLaunchCity(slug) ? (
 <Link key={metro.href} href={metro.href} className="bmh-city-link">{label}</Link>
 ) : (
 <span key={metro.href} className="bmh-city-link">{label}</span>
 )
 })}
 </div>
 </div>
 </section>

 <section className="bmh-section" style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">How buying and delivery works across Texas</h2>
 {BUYING_STEPS.map((step) => (
 <p key={step.title} className="bmh-lead" style={{ marginTop: 12 }}>
 <span style={{ fontWeight: 500 }}>{step.title}</span>{' '}
 <ProseParts parts={step.parts} />
 </p>
 ))}
 </div>
 </div>
 </section>

 {/* ── CITY DIRECTORY ──────────────────────────────────────── */}
 <section className="bmh-section" style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)' }}>
 <div className="bmh-container">
 <div className="bmh-section-head">
 <h2>
 Find your <em>city.</em>
 </h2>
 </div>
 <div className="bmh-spacer-lg" />
 {regionsWithCities.length > 0 && (
 <p className="bmh-lead" style={{ marginTop: 0, marginBottom: 28 }}>
 Jump to:{' '}
 {regionsWithCities.map((region, i) => (
 <span key={region}>
 {i > 0 ? ' ' : null}
 <a href={`#${REGION_ANCHORS[region]}`} className="bmh-city-link">
 {region}
 </a>
 </span>
 ))}
 </p>
 )}

 {regionsWithCities.length === 0 ? (
 <p className="bmh-lead bmh-muted">
 We&rsquo;re actively publishing city pages — check back soon, or call us and
 we&rsquo;ll tell you right now whether we deliver to your area.
 </p>
 ) : (
 regionsWithCities.map((region) => (
 <div key={region} className="bmh-city-region">
 <h3 id={REGION_ANCHORS[region]} className="bmh-city-region-title" style={{ scrollMarginTop: 160 }}>{region}</h3>
 <div className="bmh-city-grid">
 {grouped[region]!.map((c) => isLaunchCity(c.slug) ? (
 <Link
 key={c.slug}
 href={cityPath(c.slug)}
 className="bmh-city-link"
 >
 {c.name}
 </Link>
 ) : (
 <span key={c.slug} className="bmh-city-link">{c.name}</span>
 ))}
 </div>
 </div>
 ))
 )}
 </div>
 </section>

 <section className="bmh-section" style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose bmh-faq-speakable">
 <h2 className="bmh-city-h2">Frequently asked questions</h2>
 <div className="bmh-spacer-sm" />
 <FaqAccordion items={CITIES_FAQS} defaultOpen={0} />
 </div>
 </div>
 </section>

 {/* ── CLOSING ──────────────────────────────────────────────── */}
 <section className="bmh-section" style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)' }}>
 <div className="bmh-container-narrow" style={{ textAlign: 'center' }}>
 <h2>
 Don&rsquo;t see your city yet? <em>Call us anyway.</em>
 </h2>
 <div className="bmh-spacer-md" />
 <p className="bmh-lead">
 We&rsquo;re adding new cities all the time, and there&rsquo;s a good chance we
 already deliver to your area even if it&rsquo;s not listed above.
 </p>
 <div className="bmh-spacer-lg" />
 <div style={{ display: 'flex', justifyContent: 'center' }}>
 <CtaRow />
 </div>
 </div>
 </section>
 </>
 )
}
