import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/FaqAccordion'
import {
  BATCH5_MODIFIED,
  CHOOSE_FOLLOW,
  DELIVERY_FOLLOW,
  DELIVERY_STATEWIDE,
  DOUBLE_WIDE_BODY,
  DOUBLE_WIDE_LABEL,
  MODULAR_CLOSE,
  MODULAR_LEAD,
  READY_LINE,
  SINGLE_DOUBLE_CRUMB,
  SINGLE_DOUBLE_DESCRIPTION,
  SINGLE_DOUBLE_FAQS,
  SINGLE_DOUBLE_H1,
  SINGLE_DOUBLE_LEAD,
  SINGLE_DOUBLE_PATH,
  SINGLE_DOUBLE_TITLE,
  SINGLE_WIDE_BODY,
  SINGLE_WIDE_LABEL,
  WHY_NEW_FOLLOW,
  WHY_NEW_LEAD,
  type CopyPart,
} from '@/lib/seoBatch5'

const SITE_URL = 'https://www.texashomesdirect.com'
const PAGE_URL = `${SITE_URL}${SINGLE_DOUBLE_PATH}`
const CIRRUS_URL =
  'https://creditapp.cirrussolutions.com/GeneratedLink/Index/ae6a6bcb-8358-f111-a334-005056b4717b'

export const metadata: Metadata = {
  title: { absolute: SINGLE_DOUBLE_TITLE },
  description: SINGLE_DOUBLE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: SINGLE_DOUBLE_TITLE,
    description: SINGLE_DOUBLE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Texas Homes Direct',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SINGLE_DOUBLE_TITLE,
    description: SINGLE_DOUBLE_DESCRIPTION,
  },
}

function Parts({ parts }: { parts: CopyPart[] }) {
  return (
    <>
      {parts.map((part, i) =>
        part.href ? (
          <Link key={i} href={part.href} style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
            {part.text}
          </Link>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  )
}

export default function SingleAndDoubleWidePage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: SINGLE_DOUBLE_CRUMB, item: PAGE_URL },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SINGLE_DOUBLE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': PAGE_URL,
    url: PAGE_URL,
    name: SINGLE_DOUBLE_H1,
    description: SINGLE_DOUBLE_DESCRIPTION,
    inLanguage: 'en-US',
    isPartOf: { '@type': 'WebSite', name: 'Texas Homes Direct', url: SITE_URL },
    about: { '@id': `${SITE_URL}/#business` },
    dateModified: BATCH5_MODIFIED,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.bmh-faq-speakable', '.bmh-explainer-lead'],
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />

      <nav aria-label="Breadcrumb" style={{ background: 'var(--color-canvas)', padding: '16px 0 0' }}>
        <div className="bmh-container" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--color-muted, #6b7280)' }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <span aria-hidden="true">/</span>
          <span>{SINGLE_DOUBLE_CRUMB}</span>
        </div>
      </nav>

      <section style={{ background: 'var(--color-canvas)', padding: '24px 0 32px' }}>
        <div className="bmh-container">
          <h1 className="bmh-city-h1">{SINGLE_DOUBLE_H1}</h1>
          <p className="bmh-lead bmh-explainer-lead">{SINGLE_DOUBLE_LEAD}</p>
          <div className="bmh-spacer-md" />
          <div className="bmh-city-cta-row">
            <div className="bmh-city-cta-item">
              <Link href="/browse?type=single" className="bmh-btn bmh-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Browse single-wides
              </Link>
            </div>
            <div className="bmh-city-cta-item">
              <Link href="/browse?type=double" className="bmh-btn bmh-btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                Browse double-wides
              </Link>
            </div>
            <div className="bmh-city-cta-item bmh-city-cta-phone">
              <a href="tel:+18303811309" style={{ color: 'var(--color-primary)', fontWeight: 500, textDecoration: 'none', fontSize: 15 }}>
                Or call (830) 381-1309
              </a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
        <div className="bmh-container">
          <div className="bmh-city-prose">
            <h2 className="bmh-city-h2">Single-wide or double-wide? How to choose</h2>
            <p className="bmh-lead" style={{ marginTop: 12 }}>
              <strong>{SINGLE_WIDE_LABEL}</strong> {SINGLE_WIDE_BODY}
            </p>
            <p className="bmh-lead" style={{ marginTop: 12 }}>
              <strong>{DOUBLE_WIDE_LABEL}</strong> {DOUBLE_WIDE_BODY}
            </p>
            <p className="bmh-lead" style={{ marginTop: 12 }}>
              <Parts parts={CHOOSE_FOLLOW} />
            </p>
          </div>

          <div className="bmh-spacer-lg" />

          <div className="bmh-city-prose">
            <h2 className="bmh-city-h2">Delivered across Texas</h2>
            <p className="bmh-lead" style={{ marginTop: 12 }}>{DELIVERY_STATEWIDE}</p>
            <p className="bmh-lead" style={{ marginTop: 12 }}>
              <Parts parts={DELIVERY_FOLLOW} />
            </p>
          </div>

          <div className="bmh-spacer-lg" />

          <div className="bmh-city-prose">
            <h2 className="bmh-city-h2">Why buy new</h2>
            <p className="bmh-lead" style={{ marginTop: 12 }}>{WHY_NEW_LEAD}</p>
            <p className="bmh-lead" style={{ marginTop: 12 }}>
              <Parts parts={WHY_NEW_FOLLOW} />
            </p>
          </div>

          <div className="bmh-spacer-lg" />

          <div className="bmh-city-prose">
            <h2 className="bmh-city-h2">Manufactured homes vs. modular homes</h2>
            <p className="bmh-lead" style={{ marginTop: 12 }}>{MODULAR_LEAD}</p>
            <p className="bmh-lead" style={{ marginTop: 12 }}>{MODULAR_CLOSE}</p>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '48px 0' }}>
        <div className="bmh-container" style={{ textAlign: 'center' }}>
          <h2 className="bmh-city-h2" style={{ maxWidth: 700, margin: '0 auto' }}>
            Ready to start?
          </h2>
          <p className="bmh-lead" style={{ marginTop: 12 }}>{READY_LINE}</p>
          <div className="bmh-spacer-lg" />
          <div className="bmh-city-cta-row bmh-city-cta-row-center">
            <div className="bmh-city-cta-item">
              <a href={CIRRUS_URL} target="_blank" rel="noopener noreferrer" className="bmh-btn bmh-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Get My Free 3-Minute Mortgage Analysis →
              </a>
            </div>
            <div className="bmh-city-cta-item">
              <Link href="/contact" className="bmh-btn bmh-btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                Get My Delivery Quote →
              </Link>
            </div>
            <div className="bmh-city-cta-item bmh-city-cta-phone">
              <a href="tel:+18303811309" style={{ color: 'var(--color-primary)', fontWeight: 500, textDecoration: 'none', fontSize: 15 }}>
                Or call (830) 381-1309
              </a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--color-canvas)', padding: '40px 0' }}>
        <div className="bmh-container">
          <div className="bmh-city-prose bmh-faq-speakable">
            <h2 className="bmh-city-h2">Frequently asked questions</h2>
            <div className="bmh-spacer-sm" />
            <FaqAccordion items={SINGLE_DOUBLE_FAQS} defaultOpen={0} />
          </div>
        </div>
      </section>
    </>
  )
}
