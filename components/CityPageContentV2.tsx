import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { isLaunchCity } from '@/lib/launch'
import { breadcrumb, faqPage, graph, orgRef } from '@/lib/schema'
import Image from 'next/image'
import type { CityEntry } from '@/lib/cities'
import type { CityContent } from '@/lib/cityContent'
import { cityDeliveryParagraph, cityFact, cityFactsLine } from '@/lib/cityFacts'
import { cityDeepening } from '@/lib/cityDeepening'
import { escapeHtml, faqAnswerHtml, withFaqHtml } from '@/lib/flaggedCopy'
import { cityPolish } from '@/lib/cityPolish'
import {
 cityPopulationCaption,
 metroFaqItems,
 metroPage,
 type CopyPart,
} from '@/lib/seoBatch4'
import { inScopeImageAlt } from '@/lib/inScopeImageAlt'
import { nearbyFor } from '@/lib/nearbyCities'
import { findListingByAnySlug } from '@/lib/listingLookup'
import {
 TURNKEY_ITEMS,
 CASH_PRICE_ITEMS,
 CASH_PRICE_HEADING,
 PRICE_RULE_STATEMENT,
 SETUP_FINANCE_CAPTION,
} from '@/lib/setupItems'
import FaqAccordion from '@/components/FaqAccordion'
import ListingPrice from '@/components/ListingPrice'
import { isTinyHome } from '@/lib/tinyHomes'
import PaymentFootnote from '@/components/PaymentFootnote'
import Button from '@/components/ui/Button'
import HomeCard from '@/components/ui/HomeCard'
import PageHero from '@/components/ui/PageHero'
import CtaBand from '@/components/ui/CtaBand'

const SITE_URL = 'https://texasmobilehomeco.com'

function plainMarkdown(text: string): string {
 return text.replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, '$1')
}

function MarkdownLinks({ text }: { text: string }) {
 const parts = text.split(/(\[[^\]]+\]\(\/[^)]+\))/g)
 return (
 <>
 {parts.map((part, i) => {
 const match = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/)
 if (!match) return <span key={i}>{part}</span>
 return (
 <Link key={i} href={match[2]} style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
 {match[1]}
 </Link>
 )
 })}
 </>
 )
}

function polishFaqHtml(answer: string): string {
 let html = escapeHtml(answer)
 html = html.replace(
 /\[([^\]]+)\]\((\/[^)]+)\)/g,
 (_all, label: string, href: string) =>
 `<a href="${href}" style="color:var(--color-primary);font-weight:500">${label}</a>`,
 )
 return html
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

const CheckIcon = () => (
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 <polyline points="20 6 9 17 4 12" />
 </svg>
)

function CtaRow() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <div>
        <Button href="/contact" size="lg">Get My Delivery Quote →</Button>
        <p className="bmh-caption" style={{ marginTop: 8 }}>
          Quick form — tell us what you&rsquo;re looking for.
        </p>
      </div>
      <a href="tel:+18303811309" className="text-[15px] font-semibold text-red no-underline hover:underline">
        Or call (830) 381-1309
      </a>
    </div>
  )
}

export default function CityPageContentV2({
 city,
 content,
}: {
 city: CityEntry
 content: CityContent
}) {
 if (!isLaunchCity(city.slug)) notFound()
 const pageUrl = `${SITE_URL}/mobile-homes-${city.slug}-tx`
 const heroUrl = `${SITE_URL}${content.heroImage}`
 const secondaryUrl = `${SITE_URL}${content.secondaryImage}`
 const heroAlt = inScopeImageAlt(content.heroImage, content.heroAlt)
 const fact = cityFact(city.slug)
 const deepening = cityDeepening(city.slug)
 const metro = metroPage(city.slug)
 const polish = cityPolish(city.slug)
 const faqItems = polish
 ? polish.faq.map((item) => ({
 q: item.q,
 a: plainMarkdown(item.a),
 html: polishFaqHtml(item.a),
 }))
 : deepening
 ? withFaqHtml(deepening.faq)
 : withFaqHtml(metro ? metroFaqItems(city.slug, content.faq) : content.faq)
 // Six linked city pages from the batch file. No unlinked names.
 // Dallas adds Fort Worth first; the original six stay in their order.
 const nearbyCities = [...(metro?.prependNearby ? [metro.prependNearby] : []), ...nearbyFor(city.slug)]

 const popular = content.popularHomes
 // popularHomes in lib/cityContent.ts may hold legacy slugs; resolve each
 // to its listing so cards always link to the current URL.
 .map((slug) => findListingByAnySlug(slug))
 .filter((l): l is NonNullable<typeof l> => Boolean(l))

 const pageGraph = graph([
 orgRef(),
 {
 '@type': 'WebPage',
 '@id': pageUrl,
 url: pageUrl,
 name: `Mobile Homes for Sale in ${city.name}, TX`,
 isPartOf: { '@id': `${SITE_URL}/#website` },
 about: orgRef(),
 mentions: {
 '@type': 'City',
 name: city.name,
 containedInPlace: { '@type': 'State', name: 'Texas' },
 },
 dateModified: polish ? '2026-12-28' : (content.lastModified ?? '2026-12-10'),
 speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.bmh-faq-speakable'] },
 image: [heroUrl, secondaryUrl],
 },
 faqPage(faqItems),
 breadcrumb([
 { name: 'Home', path: '/' },
 { name: 'Cities', path: '/cities' },
 { name: `${city.name}, TX`, path: `/mobile-homes-${city.slug}-tx` },
 ]),
 ])

 return (
 <>
 <JsonLd data={pageGraph} />

 <PageHero
        eyebrow={`${content.county} County, Texas`}
        title={`Mobile Homes for Sale in ${city.name}, TX`}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Cities', href: '/cities' }, { label: `${city.name}, TX` }]}
      >
        <p>{polish ? polish.intro : metro ? metro.intro : content.intro}</p>
      </PageHero>

      {/* ── HERO IMAGE ───────────────────────────────────────────── */}
      <section className="bg-white pt-8">
        <div className="bmh-container">
          <div className="bmh-ratio-16x9 shadow-card" style={{ position: 'relative', borderRadius: '1rem', overflow: 'hidden' }}>
            <Image src={content.heroImage} alt={heroAlt} fill sizes="(max-width: 1240px) 100vw, 1240px" style={{ objectFit: 'cover' }} priority />
          </div>
        </div>
      </section>

      {polish && polish.sections.map((section) => (
        <section key={section.heading} style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
          <div className="bmh-container">
            <div className="bmh-city-prose">
              <h2 className="bmh-city-h2">{section.heading}</h2>
              <p className="bmh-lead" style={{ marginTop: 12 }}>
                <MarkdownLinks text={section.body} />
              </p>
            </div>
          </div>
        </section>
      ))}

      {/* ── GETTING STARTED ──────────────────────────────────────── */}
 {!polish && content.gettingStarted && (
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">Getting Started in {content.county} County</h2>
 {content.gettingStarted.map((paragraph, i) => (
 <p key={i} className="bmh-lead" style={{ marginTop: 12 }}>{paragraph}</p>
 ))}
 {fact && (
 <p className="bmh-caption" style={{ marginTop: 12 }}>
 {metro ? cityPopulationCaption(fact) : cityFactsLine(fact)}
 </p>
 )}
 </div>
 </div>
 </section>
 )}

 {!polish && deepening ? (
 <>
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">{`Getting a home delivered to ${city.name}`}</h2>
 {deepening.delivery.map((paragraph) => (
 <p key={paragraph.slice(0, 48)} className="bmh-lead" style={{ marginTop: 12 }}>{paragraph}</p>
 ))}
 </div>
 </div>
 </section>
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">{`Land and placement in ${city.name}`}</h2>
 <p
 className="bmh-lead"
 style={{ marginTop: 12 }}
 dangerouslySetInnerHTML={{ __html: faqAnswerHtml(deepening.placement, []) }}
 />
 </div>
 </div>
 </section>
 </>
 ) : !polish && fact ? (
 <>
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">{`Getting a home delivered to ${city.name}`}</h2>
 <p className="bmh-lead" style={{ marginTop: 12 }}>
 {metro ? metro.delivery : cityDeliveryParagraph(fact)}
 </p>
 </div>
 </div>
 </section>
 {metro && (
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">{metro.placementHeading}</h2>
 {metro.placement.map((parts, i) => (
 <p key={i} className="bmh-lead" style={{ marginTop: 12 }}>
 <ProseParts parts={parts} />
 </p>
 ))}
 </div>
 </div>
 </section>
 )}
 </>
 ) : null}

 {/* ── BUYING SECTION + CHECKLIST ───────────────────────────── */}
 {!polish && (
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">{content.buyingHeading}</h2>
 {content.buying.map((paragraph, i) => (
 <p key={i} className="bmh-lead" style={{ marginTop: 12 }}>{paragraph}</p>
 ))}
 </div>

 <div className="bmh-spacer-md" />

 <div className="bmh-city-checklist">
 <h3 className="bmh-city-h3">We Handle It All</h3>
 <p className="bmh-caption" style={{ marginBottom: 16 }}>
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
 </div>
 </div>
 </section>
 )}

 {polish && (
 <section style={{ background: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <p className="bmh-lead" style={{ marginTop: 0 }}>
 Setup and site work. Setup covers the pad, blocking, anchoring, underpinning, and skirting. A/C is included and installed, and trim out is included in the home price. Site prep, utilities, septic/well, and permits are quoted separately. See{' '}
 <Link href="/whats-included-in-setup" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>what&apos;s included in setup</Link>
 {' '}for each item.
 </p>
 </div>
 </div>
 </section>
 )}

 {/* ── CASH PRICE + UTILITIES ───────────────────────────────── */}
 {content.pricingExplainer && (
 <section className="bmh-surface-card" style={{ padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h2 className="bmh-city-h2">Your Price, Explained</h2>
 <p className="bmh-lead" style={{ marginTop: 12 }}>{content.pricingExplainer[0]}</p>
 </div>

 {polish ? (
 <div className="bmh-city-prose" style={{ marginTop: 16 }}>
 <p className="bmh-lead">
 Included in the cash price: the cash price covers the home. Delivery and setup are quoted separately. See{' '}
 <Link href="/how-pricing-works" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>how pricing works</Link>.
 </p>
 </div>
 ) : (
 <>
 <div className="bmh-spacer-md" />

 <div className="bmh-city-checklist">
 <h3 className="bmh-city-h3">{CASH_PRICE_HEADING}</h3>
 <p className="bmh-caption" style={{ marginBottom: 16 }}>
 {PRICE_RULE_STATEMENT}
 </p>
 <div className="bmh-city-checklist-grid">
 {CASH_PRICE_ITEMS.map((item) => (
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
 </div>

 <div className="bmh-spacer-md" />

 <div className="bmh-city-prose">
 <h3 className="bmh-city-h3">How Utility Costs Work</h3>
 <p className="bmh-lead" style={{ marginTop: 12 }}>{content.pricingExplainer[1]}</p>
 </div>
 </>
 )}
 </div>
 </section>
 )}

 {/* ── FINANCING + CTAs ─────────────────────────────────────── */}
 <section style={{ padding: '40px 0' }}>
 <div className="bmh-container">
 <h2 className="bmh-city-h2">Financing Made Simple</h2>
 <div className="bmh-spacer-md" />
 <div className="bmh-city-financing-grid">
 <div className="bmh-city-financing-item">
 <h4 className="bmh-city-h4">Financing Options Available</h4>
 <p className="bmh-body-sm">We work with lending partners so you have financing options to review — one point of contact, start to finish.</p>
 </div>
 <div className="bmh-city-financing-item">
 <h4 className="bmh-city-h4">Public Lenders</h4>
 <p className="bmh-body-sm">We also work with several public lending programs to fit different budgets.</p>
 </div>
 <div className="bmh-city-financing-item">
 <h4 className="bmh-city-h4">Private Lending</h4>
 <p className="bmh-body-sm">A handful of private lending partners for buyers who don&rsquo;t fit a standard loan profile.</p>
 </div>
 </div>
 <div className="bmh-spacer-lg" />
 <CtaRow />
 </div>
 </section>

 {/* ── HOMES TO GET YOU STARTED (fit-based selection, not */}
 {/* popularity — see scripts/assign_popular_homes.py) ───────── */}
 {popular.length > 0 && (
        <section style={{ background: 'var(--color-canvas)', padding: '40px 0' }}>
          <div className="bmh-container">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h2 className="bmh-city-h2" style={{ margin: 0 }}>Homes to Get You Started</h2>
              <Button href="/browse" variant="outline">View our full inventory →</Button>
            </div>
            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((listing) => (
                <li key={listing.slug}>
                  <HomeCard listing={listing} cashOnly={isTinyHome(listing)} alt={inScopeImageAlt(listing.images[0], `${listing.title} exterior`)} />
                </li>
              ))}
            </ul>
            {popular.some((l) => l.monthlyPayment > 0) && <PaymentFootnote />}
          </div>
        </section>
      )}

      {/* ── LOCAL PROOF ──────────────────────────────────────────── */}
 <section className="bmh-surface-card" style={{ padding: '32px 0' }}>
 <div className="bmh-container">
 {!polish && <p className="bmh-lead bmh-city-prose" style={{ margin: 0 }}>{content.localProof}</p>}
 </div>
 </section>

 {/* ── FAQ ──────────────────────────────────────────────────── */}
 <section style={{ background: 'var(--color-canvas)', padding: '40px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose bmh-faq-speakable">
 <h2 className="bmh-city-h2">Frequently Asked Questions</h2>
 <div className="bmh-spacer-sm" />
 <FaqAccordion items={faqItems} defaultOpen={0} />
 </div>

 <div className="bmh-spacer-md" />

 <div className="bmh-city-prose">
 <p className="bmh-caption" style={{ marginBottom: 10 }}>Want the fuller picture?</p>
 <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
 <Link href="/manufactured-vs-mobile-home" className="bmh-pill bmh-pill-static">
 Mobile Home vs. Manufactured Home →
 </Link>
 <Link href="/how-pricing-works" className="bmh-pill bmh-pill-static">
 How Pricing Works →
 </Link>
 <Link href="/whats-included-in-setup" className="bmh-pill bmh-pill-static">
 What&rsquo;s Included in Setup →
 </Link>
 </div>
 </div>
 </div>
 </section>

 {/* ── NEARBY AREAS ─────────────────────────────────────────── */}
 <section className="bmh-surface-card" style={{ padding: '32px 0' }}>
 <div className="bmh-container">
 <div className="bmh-city-prose">
 <h3 className="bmh-city-h3">Also Serving Nearby Areas</h3>
 <div className="bmh-spacer-sm" />
 <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
 {nearbyCities.filter((c) => c.slug && c.slug !== '').map((c) =>
 isLaunchCity(c.slug) ? (
 <Link key={c.slug} href={c.url.startsWith('http') ? c.url : c.url} className="bmh-pill bmh-pill-static">
 {c.name}
 </Link>
 ) : (
 <span key={c.slug} className="bmh-pill bmh-pill-static">{c.name}</span>
 ),
 )}
 <Link href="/cities" className="bmh-pill bmh-pill-static">
 See all cities we serve →
 </Link>
 </div>
 </div>
 </div>
 </section>

 <CtaBand heading={`Ready to see what fits your budget in ${city.name}?`} />
    </>
 )
}
