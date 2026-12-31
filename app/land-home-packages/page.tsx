import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FaqAccordion from '@/components/FaqAccordion'
import PageSection from '@/components/ui/PageSection'
import GoogleReviewLinks from '@/components/GoogleReviewLinks'
import { LandHomeDelivery, LandHomeFinancing, LandHomeLinkRow } from '@/components/landHome/LandHomeExtras'
import PackageCtas from '@/components/landHome/PackageCtas'
import PackageGrid from '@/components/landHome/PackageGrid'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import {
 DELIVERY_ANSWER,
 withFaqHtml,
} from '@/lib/flaggedCopy'
import {
 LAND_HOME_DATE_MODIFIED,
 LAND_HOME_HUB_PATH,
 LAND_HOME_KEYWORDS,
 PACKAGES,
 SITE_URL,
 packageName,
 packagePath,
} from '@/lib/packages'

// Land-Home Packages pillar page (CLAUDE.md "Land-Home Packages"). Statewide:
// Floresville appears only as current inventory (cards, location labels), in
// the comparison's example column, and in one FAQ about the current packages.
// Order: H1 → strip → Current Inventory → definition → how it works → FAQ →
// CTAs → comparison (last). No prices or payments in the FAQ, title,
// description or schema.
const PAGE_URL = `${SITE_URL}${LAND_HOME_HUB_PATH}`
const TITLE = 'Land and Home Packages in Texas | Texas Mobile Home Co'
const DESCRIPTION =
 'Land-home packages across Texas: a home and its land sold together. See current packages and how to get started with Texas Mobile Home Co.'

export const metadata: Metadata = {
 title: { absolute: TITLE },
 description: DESCRIPTION,
 keywords: LAND_HOME_KEYWORDS,
 openGraph: {
 title: TITLE,
 description: DESCRIPTION,
 url: PAGE_URL,
 siteName: 'Texas Mobile Home Co',
 locale: 'en_US',
 type: 'website',
 },
 // Own twitter block: the layout's says "manufactured homes", which these pages must not.
 twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
 alternates: { canonical: PAGE_URL },
}

const FAQ = [
 {
 q: 'What is a land-home package?',
 a: 'A land-home package is a home and its lot sold together as one purchase, so you aren’t shopping for land and a home separately. Texas Mobile Home Co sells land-home packages across Texas, and each package in our current inventory includes all utilities.',
 },
 {
 q: 'What comes with each Floresville land-home package?',
 a: 'Each one is a single lot and a home, sold together with all utilities. The three lots measure 1.1, 1.1 and 0.75 acres. Every package shows a 2-bathroom double wide with 3 or 4 bedrooms, and the buyer has the option to choose their own home instead.',
 },
 {
 q: 'Where in Texas does Texas Mobile Home Co offer land-home packages?',
 a: 'Across Texas. Texas Mobile Home Co sells land-home packages statewide, and every package available right now is listed in the current inventory on this page. If you’re looking in another part of the state, call (830) 381-1309 or request a free quote and tell us where you’d like to be.',
 },
 {
 q: 'Can I pick my own home instead of the one shown?',
 a: 'Yes. Each package shows an example home, and you have the option to choose your own home instead. To talk through which home you have in mind, call Texas Mobile Home Co at (830) 381-1309 or request a free quote, and we’ll go over it with you.',
 },
 {
 q: 'How do I get started on a land-home package?',
 a: 'Pick whichever is easiest: request a free quote with our short form, send us a note, or call Texas Mobile Home Co at (830) 381-1309. Let us know which package in our current inventory caught your eye, or where in Texas you’d like a land-home package, and we’ll take it from there.',
 },
 {
 q: 'How is a land-home package different from buying a home for my own land?',
 a: 'When you buy a home alone, you provide the land, and utilities are estimated by phone, then bid exactly after our contractor visits your property. With a package from our current inventory, the lot comes with the home and all utilities. Texas Mobile Home Co sells both ways of buying.',
 },
 {
 q: 'How do I finance a land-home package?',
 a: 'Financing is available. Texas Mobile Home Co can talk through financing for a land-home package with you. Call (830) 381-1309 or send a request through the contact form, and we will go over what financing could look like for you before you decide anything. On a package, the lot is part of the purchase.',
 },
 {
 q: 'How is delivery priced, and how long does it take?',
 a: DELIVERY_ANSWER,
 },
]

const FAQ_ITEMS = withFaqHtml(FAQ)

export default function LandHomePackagesPage() {
 if (!LAND_HOME_PACKAGES) notFound()

 // Unique locations in the current inventory, for the "browse by location" links.
 const locations = Array.from(new Map(PACKAGES.map((p) => [p.locationPath, p.locationLabel])).entries())

 const breadcrumbJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 itemListElement: [
 { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
 { '@type': 'ListItem', position: 2, name: 'Land-Home Packages', item: PAGE_URL },
 ],
 }
 const faqJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: FAQ_ITEMS.map((item) => ({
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
 name: TITLE,
 description: DESCRIPTION,
 dateModified: LAND_HOME_DATE_MODIFIED,
 speakable: {
 '@type': 'SpeakableSpecification',
 cssSelector: ['.bmh-faq-speakable', '.bmh-explainer-lead'],
 },
 }
 // Name + url only: no image, even though cards show a stand-in photo.
 const itemListJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'ItemList',
 name: 'Current land-home packages',
 itemListElement: PACKAGES.map((p, i) => ({
 '@type': 'ListItem',
 position: i + 1,
 name: packageName(p),
 url: `${SITE_URL}${packagePath(p)}`,
 })),
 }

 return (
 <div className="bg-white">
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />

 <section className="border-b-4 border-red bg-white">
 <div className="mx-auto w-full max-w-[1240px] px-5 py-12 lg:px-8 lg:py-16">
 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-red">Land-Home Packages</p>
 <h1 className="m-0 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-navy sm:text-5xl">
 Land and Home Packages in Texas
 </h1>
 <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
 Texas Mobile Home Co sells land-home packages across Texas. Our current inventory is in Floresville, Texas.
 </p>
 </div>
 </section>

 <PageSection tone="soft" data-section="intro">
 <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3" data-section="strip">
 {[
 ['Lot and home together', 'M3 11 12 4l9 7'],
 ['All utilities', 'M13 2 4 14h7l-1 8 9-12h-7l1-8z'],
 ['Choose your own home', 'M3 10.5 12 3l9 7.5'],
 ].map(([label]) => (
 <li key={label} className="rounded-2xl border border-slate-200 bg-white p-5 text-center text-base font-semibold text-navy shadow-card">
 {label}
 </li>
 ))}
 </ul>
 </PageSection>

 <PageSection data-section="inventory">
 <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Current Inventory</h2>
 </div>
 <PackageGrid packages={PACKAGES} />
 <p className="mt-6 text-sm text-slate-600">
 Browse by location:{' '}
 {locations.map(([path, label], i) => (
 <span key={path}>
 {i > 0 ? ', ' : ''}
 <Link href={path} className="font-semibold text-navy">{label}</Link>
 </span>
 ))}
 </p>
 </PageSection>

 <PageSection tone="soft" width="prose" data-section="definition">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">What Is a Land-Home Package?</h2>
 <p className="bmh-explainer-lead mt-4 text-base leading-relaxed text-slate-600">
 A land-home package is a home and its lot sold together as one purchase. Texas Mobile Home Co
 sells land-home packages across Texas. Every package in our current inventory includes all utilities
 and shows an example home, and you can choose your own home instead.
 </p>
 <h3 className="mb-0 mt-8 text-xl font-bold text-navy">How It Works</h3>
 <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-slate-600">
 <li>Look through the current inventory above, or tell us where in Texas you&rsquo;d like a land-home package.</li>
 <li>Keep the home shown, or choose your own home instead.</li>
 <li>Request a free quote or call (830) 381-1309.</li>
 </ol>
 </PageSection>

 <PageSection width="prose">
 <div className="bmh-faq-speakable">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Land-Home Package Questions</h2>
 <div className="mt-5">
 <FaqAccordion items={FAQ_ITEMS} defaultOpen={0} />
 </div>
 </div>
 </PageSection>

 <section aria-labelledby="lh-cta-heading" className="bg-navy">
 <div className="mx-auto w-full max-w-[1240px] px-5 py-12 text-center sm:py-14 lg:px-8">
 <h2 id="lh-cta-heading" className="m-0 text-2xl font-bold tracking-tight text-white sm:text-3xl">
 Ready to talk about a land-home package?
 </h2>
 <div className="mt-6">
 <PackageCtas page="hub" center onDark />
 </div>
 <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold">
 <Link href="/browse" className="text-white underline-offset-2 hover:underline">Browse Homes</Link>
 <Link href="/cities" className="text-white underline-offset-2 hover:underline">Cities We Serve</Link>
 </div>
 </div>
 </section>

 <PageSection>
 <LandHomeFinancing />
 <div className="mt-10">
 <LandHomeDelivery />
 </div>
 <h3 className="mb-0 mt-10 text-xl font-bold text-navy">More to read</h3>
 <div className="mt-4">
 <LandHomeLinkRow
 links={[
 { href: '/land-home-packages-floresville-tx', label: 'Floresville land-home packages' },
 { href: '/cities', label: 'Cities we serve' },
 { href: '/contact', label: 'Contact' },
 { href: '/whats-included-in-setup', label: 'What’s included in setup' },
 { href: '/how-pricing-works', label: 'How pricing works' },
 { href: '/blog/how-manufactured-home-delivery-is-priced-in-texas', label: 'How delivery is priced' },
 { href: '/blog/how-long-manufactured-home-delivery-and-setup-take-in-texas', label: 'How long delivery and setup take' },
 ]}
 />
 </div>
 </PageSection>

 <GoogleReviewLinks />

 <PageSection tone="soft" data-section="comparison">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">A Home Alone vs. a Land-Home Package</h2>
 <div className="mt-6 overflow-x-auto">
 <table className="w-full border-collapse text-left text-sm text-slate-700">
 <thead>
 <tr className="bg-navy text-white">
 <th scope="col" className="px-4 py-3 font-semibold text-white"><span className="sr-only">Topic</span></th>
 <th scope="col" className="px-4 py-3 font-semibold text-white">Buying a home alone</th>
 <th scope="col" className="px-4 py-3 font-semibold text-white">Floresville land-home packages</th>
 </tr>
 </thead>
 <tbody>
 <tr className="border-b border-slate-200">
 <th scope="row" className="py-3 pr-4 font-semibold text-navy">Land</th>
 <td className="py-3 pr-4">You provide it</td>
 <td className="py-3">Included, from 0.75 to 1.1 acres</td>
 </tr>
 <tr>
 <th scope="row" className="py-3 pr-4 font-semibold text-navy">Utilities</th>
 <td className="py-3 pr-4">Estimated by phone, then bid exactly after our contractor visits</td>
 <td className="py-3">All utilities</td>
 </tr>
 </tbody>
 </table>
 </div>
 </PageSection>
 </div>
 )
}
