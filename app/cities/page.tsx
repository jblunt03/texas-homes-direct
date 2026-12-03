import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/FaqAccordion'
import { REGION_ORDER, citiesByRegion } from '@/lib/cities'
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
import { SINGLE_DOUBLE_PATH } from '@/lib/seoBatch5'

const TITLE = CITIES_TITLE
const DESCRIPTION = CITIES_DESCRIPTION
const CANONICAL = 'https://www.texashomesdirect.com/cities'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  // Own openGraph (Next replaces the layout's object, so the shared fields are repeated).
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'Texas Homes Direct',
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

const CIRRUS_URL =
  'https://creditapp.cirrussolutions.com/GeneratedLink/Index/ae6a6bcb-8358-f111-a334-005056b4717b'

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
      <a
        href={CIRRUS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bmh-btn bmh-btn-primary bmh-btn-lg"
      >
        Get My Free 3-Minute Mortgage Analysis →
      </a>
      <Link href="/contact" className="bmh-btn bmh-btn-secondary bmh-btn-lg">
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
  const grouped = citiesByRegion()
  const regionsWithCities = REGION_ORDER.filter((region) => (grouped[region]?.length ?? 0) > 0)

  const allPublished = REGION_ORDER.flatMap((region) => grouped[region] ?? [])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: allPublished.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `https://www.texashomesdirect.com/mobile-homes-${c.slug}-tx`,
        name: `Mobile Homes for Sale in ${c.name}, TX`,
      })),
    },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.texashomesdirect.com' },
      { '@type': 'ListItem', position: 2, name: 'Cities', item: CANONICAL },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CITIES_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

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
            {METRO_QUICK_LINKS.map((metro) => (
              <Link key={metro.href} href={metro.href} className="bmh-city-link">
                {`Mobile homes in ${metro.name}`}
              </Link>
            ))}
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
            <p className="bmh-lead" style={{ marginTop: 12 }}>
              Not sure which size fits? See{' '}
              <Link href={SINGLE_DOUBLE_PATH} style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
                single-wide and double-wide homes
              </Link>
              .
            </p>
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
                  {grouped[region]!.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/mobile-homes-${c.slug}-tx`}
                      className="bmh-city-link"
                    >
                      {c.name}
                    </Link>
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
