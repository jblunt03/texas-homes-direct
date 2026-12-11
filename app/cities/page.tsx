import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/FaqAccordion'
import Button from '@/components/ui/Button'
import PageHero from '@/components/ui/PageHero'
import PageSection from '@/components/ui/PageSection'
import CtaBand from '@/components/ui/CtaBand'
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

      <PageHero
        eyebrow="Cities we serve"
        title="Mobile Homes for Sale Across Texas, Delivered to Your City"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Cities' }]}
      >
        <p className="[&_a]:!text-white [&_a]:underline" dangerouslySetInnerHTML={{ __html: CITIES_LEAD_HTML }} />
        <div className="mt-6">
          <Button href="/contact" size="lg">Get My Delivery Quote →</Button>
        </div>
      </PageHero>

      <PageSection>
        <div className="bmh-city-prose">
          <h2 className="bmh-city-h2">Largest Texas metros</h2>
          <p className="bmh-lead" style={{ marginTop: 12 }}>
            Start with the metro closest to your property. We deliver well beyond them.
          </p>
        </div>
        <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {METRO_QUICK_LINKS.map((metro) => {
            const slug = metro.href.replace('/mobile-homes-', '').replace('-tx', '')
            const label = `Mobile homes in ${metro.name}`
            const card = 'flex h-full min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-[15px] font-semibold text-navy shadow-card'
            return (
              <li key={metro.href}>
                {isLaunchCity(slug) ? (
                  <Link href={metro.href} className={`${card} no-underline transition-shadow hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-red`}>
                    {label}
                    <span aria-hidden="true" className="text-red">→</span>
                  </Link>
                ) : (
                  <span className={`${card} text-navy/70`}>{label}</span>
                )}
              </li>
            )
          })}
        </ul>
      </PageSection>

      <PageSection tone="soft">
        <div className="bmh-city-prose">
          <h2 className="bmh-city-h2">How buying and delivery works across Texas</h2>
          {BUYING_STEPS.map((step) => (
            <p key={step.title} className="bmh-lead" style={{ marginTop: 12 }}>
              <strong className="text-navy">{step.title}</strong>{' '}
              <ProseParts parts={step.parts} />
            </p>
          ))}
        </div>
      </PageSection>

      {/* ── CITY DIRECTORY ──────────────────────────────────────── */}
      <PageSection>
        <h2 className="bmh-city-h2">Find your city.</h2>
        {regionsWithCities.length > 0 && (
          <p className="bmh-lead" style={{ marginTop: 16, marginBottom: 28 }}>
            Jump to:{' '}
            <span className="inline-flex flex-wrap gap-2 align-middle">
              {regionsWithCities.map((region) => (
                <a key={region} href={`#${REGION_ANCHORS[region]}`} className="bmh-pill">
                  {region}
                </a>
              ))}
            </span>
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
              <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-4">
                {grouped[region]!.map((c) => {
                  const card = 'flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[15px] font-semibold'
                  return (
                    <li key={c.slug}>
                      {isLaunchCity(c.slug) ? (
                        <Link href={cityPath(c.slug)} className={`${card} text-navy no-underline shadow-card transition-shadow hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-red`}>
                          {c.name}
                          <span aria-hidden="true" className="text-red">→</span>
                        </Link>
                      ) : (
                        <span className={`${card} border-transparent bg-navy-50 font-medium text-navy/70`}>{c.name}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))
        )}
      </PageSection>

      <PageSection tone="soft" width="prose">
        <div className="bmh-faq-speakable">
          <h2 className="bmh-city-h2">Frequently asked questions</h2>
          <div className="bmh-spacer-sm" />
          <FaqAccordion items={CITIES_FAQS} defaultOpen={0} />
        </div>
      </PageSection>

      <CtaBand heading="Don’t see your city yet? Call us anyway.">
        We&rsquo;re adding new cities all the time, and there&rsquo;s a good chance we
        already deliver to your area even if it&rsquo;s not listed above.
      </CtaBand>
    </>
  )
}
