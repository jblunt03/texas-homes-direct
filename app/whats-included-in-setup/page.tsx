import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/FaqAccordion'
import PageHero from '@/components/ui/PageHero'
import CtaBand from '@/components/ui/CtaBand'
import { TURNKEY_ITEMS, SETUP_FINANCE_CAPTION, INCLUDED_IN_HOME_NOTE, SITE_WORK_SEPARATE_NOTE } from '@/lib/setupItems'

const SITE_URL = 'https://texasmobilehomeco.com'
const PAGE_URL = `${SITE_URL}/whats-included-in-setup`

export const metadata: Metadata = {
 title: 'What’s Included in Setup?',
 description:
 'What happens on your property between delivery and move-in: base pad, blocking, tie-down, underpinning, and skirting, item by item.',
 alternates: {
 canonical: PAGE_URL,
 },
 openGraph: {
 title: 'What’s Included in Setup?',
 description:
 'What happens on your property between delivery and move-in: base pad, blocking, tie-down, underpinning, and skirting, item by item.',
 url: PAGE_URL,
 siteName: 'Texas Mobile Home Co',
 locale: 'en_US',
 type: 'website',
 },
}

const CheckIcon = () => (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 <polyline points="20 6 9 17 4 12" />
 </svg>
)

const ITEM_DETAILS: Record<string, string> = {
 'Base pad': 'A level foundation pad is prepped and set first — everything else in setup builds on top of this.',
 Block: 'The home is leveled and blocked in place on the pad, which is what keeps the floor level and stable long-term.',
 'Tie Down': 'An anchoring system is installed per code, securing the home to the ground beneath it.',
 Underpinning: 'Structural support is installed beneath the home, closing the gap between the floor and the ground.',
 Skirting: 'A finished exterior enclosure goes around the base of the home, covering the underpinning and giving it a finished look.',
}

const FAQ = [
 {
 q: 'What exactly happens during setup, step by step?',
 a: 'Generally: the base pad is prepped and set first, then the home is leveled and blocked in place, then tied down per code. From there, underpinning and skirting close in the base.',
 },
 {
 q: 'Do I need to be present for setup?',
 a: 'That’s something we coordinate with you directly based on your property and schedule — reach out and we can talk through what makes sense for your situation.',
 },
 {
 q: 'Is setup included in the home price, or is it extra?',
 a: 'Not in the cash price — setup is quoted separately and is not included in the listed monthly estimate. A/C is included and installed, and trim out is included in the home price. Site prep, utilities, septic/well, and permits are quoted separately.',
 },
 {
 q: 'What’s the difference between underpinning and skirting?',
 a: 'Underpinning is the structural support installed beneath the home — it’s doing the structural work. Skirting is the finished exterior enclosure that goes around the base afterward, covering the underpinning and giving the home a finished look from the outside. Underpinning is function; skirting is function plus finish.',
 },
 {
 q: 'Does every home get the same setup?',
 a: 'Every property is different, so the pad and the ground under the home can vary. The checklist above is what setup covers. Site prep, utilities, septic/well, and permits are quoted separately.',
 },
]

export default function WhatsIncludedInSetupPage() {
 const breadcrumbJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 itemListElement: [
 { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
 { '@type': 'ListItem', position: 2, name: 'What’s Included in Setup', item: PAGE_URL },
 ],
 }

 const faqJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: FAQ.map((item) => ({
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
 name: 'What’s Included in Setup? Full Site-Work Checklist',
 dateModified: '2026-12-31',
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

 <PageHero
        eyebrow="Buyer’s Guide"
        title={<>What&rsquo;s Included in Setup</>}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'What’s Included in Setup' }]}
      >
        <p className="bmh-explainer-lead">
 &ldquo;Setup&rdquo; covers the pad, blocking, tie-down, underpinning, and skirting that happen on your property between delivery and move-in
 day. It is quoted separately from the cash price and is not included in the listed monthly estimate. {INCLUDED_IN_HOME_NOTE} {SITE_WORK_SEPARATE_NOTE}
 </p>
      </PageHero>

      {/* ── CHECKLIST ────────────────────────────────────────────── */}
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-checklist">
 <h2 className="bmh-city-h2">The Full Setup Checklist</h2>
 <p className="bmh-caption" style={{ margin: '8px 0 16px' }}>
 {SETUP_FINANCE_CAPTION}
 </p>
 <div className="bmh-city-checklist-grid">
 {TURNKEY_ITEMS.map((item) => (
 <div key={item.title} className="bmh-city-checklist-item">
 <span className="bmh-city-check">
 <CheckIcon />
 </span>
 <div>
 <p className="bmh-city-checklist-item-title">{item.title}</p>
 <p className="bmh-city-checklist-item-desc">{item.desc}</p>
 </div>
 </div>
 ))}
 </div>
 <p className="bmh-lead" style={{ marginTop: 16 }}>{INCLUDED_IN_HOME_NOTE}</p>
 <p className="bmh-lead" style={{ marginTop: 8 }}>{SITE_WORK_SEPARATE_NOTE}</p>
 </div>
 </div>
 </section>

 {/* ── ITEM-BY-ITEM DETAIL ──────────────────────────────────── */}
 <section className="bmh-surface-card" style={{ padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">Each Step, Explained</h2>
 <div className="bmh-spacer-md" />
 {TURNKEY_ITEMS.map((item) => (
 <div key={item.title} style={{ marginBottom: 20 }}>
 <h3 className="bmh-city-h4" style={{ marginBottom: 4 }}>{item.title}</h3>
 <p className="bmh-lead">{ITEM_DETAILS[item.title]}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* ── IS IT INCLUDED ───────────────────────────────────────── */}
 <section style={{ background: 'var(--color-canvas)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">Is Setup Included in the Price?</h2>
 <p className="bmh-lead" style={{ marginTop: 12 }}>
 Not in the cash price — setup is quoted separately and is not included in the listed monthly estimate. {INCLUDED_IN_HOME_NOTE} {SITE_WORK_SEPARATE_NOTE} We give a phone estimate for utilities first, then send a contractor to your property for an
 exact bid you approve before it&rsquo;s final. See the full breakdown of how pricing works for
 the details.
 </p>
 </div>
 </div>
 </section>

 {/* ── RELATED GUIDES ──────────────────────────────────────── */}
 <section className="bmh-surface-card" style={{ padding: '32px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h3 className="bmh-city-h3">Related Guides</h3>
 <div className="bmh-spacer-sm" />
 <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
 <Link href="/how-pricing-works" className="bmh-pill bmh-pill-static">
 How Pricing Works →
 </Link>
 <Link href="/manufactured-vs-mobile-home" className="bmh-pill bmh-pill-static">
 Mobile Home vs. Manufactured Home →
 </Link>
 <Link href="/cities" className="bmh-pill bmh-pill-static">
 Find Your City →
 </Link>
 </div>
 </div>
 </div>
 </section>

 {/* ── FAQ ──────────────────────────────────────────────────── */}
 <section style={{ background: 'var(--color-canvas)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose bmh-faq-speakable">
 <h2 className="bmh-city-h2">Frequently Asked Questions</h2>
 <div className="bmh-spacer-sm" />
 <FaqAccordion items={FAQ} defaultOpen={0} />
 </div>
 </div>
 </section>

 <CtaBand heading="Ready to see what fits your budget?" />
    </>
 )
}
