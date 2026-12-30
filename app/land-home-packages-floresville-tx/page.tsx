import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FaqAccordion from '@/components/FaqAccordion'
import PageHero from '@/components/ui/PageHero'
import PageSection from '@/components/ui/PageSection'
import GoogleReviewLinks from '@/components/GoogleReviewLinks'
import PriceModeToggle from '@/components/PriceModeToggle'
import { LandHomeDelivery, LandHomeFinancing, LandHomeLinkRow } from '@/components/landHome/LandHomeExtras'
import PackageGrid from '@/components/landHome/PackageGrid'
import PackageCtas from '@/components/landHome/PackageCtas'
import { ParcelAerials } from '@/components/landHome/LandHomeGallery'
import PackageDescription from '@/components/landHome/PackageDescription'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import {
 DELIVERY_ANSWER,
 withFaqHtml,
} from '@/lib/flaggedCopy'
import {
 FLORESVILLE_PACKAGES_PATH,
 LAND_HOME_DATE_MODIFIED,
 LAND_HOME_HUB_PATH,
 LAND_HOME_KEYWORDS,
 SITE_URL,
 packageName,
 packagePath,
 packagesIn,
} from '@/lib/packages'

// The Floresville land-home packages (CLAUDE.md "Land-Home Packages"). The
// detail shared by all three packages lives here, so the package pages stay
// short and distinct. No county (lib/cities.ts doesn't record one).
const PAGE_URL = `${SITE_URL}${FLORESVILLE_PACKAGES_PATH}`
const TITLE = 'Floresville Land-Home Packages | Texas Mobile Home Co'
const DESCRIPTION =
 'Three Floresville, Texas land-home packages on 0.75 to 1.20 acres, each with all utilities and a 3- or 4-bed, 2-bath home shown.'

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

const FLORESVILLE = packagesIn('Floresville')

const FAQ = [
 {
 q: 'How many land-home packages does Texas Mobile Home Co have in Floresville?',
 a: 'Three, one per lot: 1.20 acres, 1.05 acres and 0.75 acres. Each comes with a brand new 3 or 4 bed, 2 bath home and all utilities connected to the house. The cards above show each one’s cash price by default, or its estimated monthly payment if you switch views.',
 },
 {
 q: 'Which homes are shown with the Floresville packages?',
 a: 'Each lot shows its own home, all 2-bathroom double wides: 4 bedrooms and 2,280 square feet on 1.20 acres, 3 bedrooms and 1,680 square feet on 1.05 acres, and 4 bedrooms and 1,493 square feet on 0.75 acres. The buyer can choose their own home instead, or call (830) 381-1309.',
 },
 {
 q: 'Do the Floresville packages come with utilities?',
 a: 'Yes. Each Floresville land-home package comes with all utilities connected to the house. If you have questions about the utilities on a particular lot, call Texas Mobile Home Co at (830) 381-1309 or request a free quote, tell us which package you’re looking at, and we’ll go over it with you.',
 },
 {
 q: 'Where can I compare cash prices and monthly estimates for these packages?',
 a: 'Right on this page. Each package card shows its cash price by default; switch the view to Est. monthly payment to see the estimate instead, and tap the (i) beside any estimate to read what it means. Your choice carries over to the rest of the Texas Mobile Home Co site.',
 },
 {
 q: 'How do I finance a Floresville land-home package?',
 a: 'Financing is available. Texas Mobile Home Co can talk through financing for a Floresville package with you. Call (830) 381-1309 or send a request through the contact form, and we will go over what financing could look like for you before you decide anything. On a Floresville package, the lot is part of the purchase.',
 },
 {
 q: 'How is delivery priced for the Floresville packages, and how long does it take?',
 a: DELIVERY_ANSWER,
 },
]

const FAQ_ITEMS = withFaqHtml(FAQ)

export default function FloresvillePackagesPage() {
 if (!LAND_HOME_PACKAGES) notFound()

 const breadcrumbJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 itemListElement: [
 { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
 { '@type': 'ListItem', position: 2, name: 'Land-Home Packages', item: `${SITE_URL}${LAND_HOME_HUB_PATH}` },
 { '@type': 'ListItem', position: 3, name: 'Floresville, TX', item: PAGE_URL },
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
 const itemListJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'ItemList',
 name: 'Land-home packages in Floresville, Texas',
 itemListElement: FLORESVILLE.map((p, i) => ({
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

 <PageHero
 eyebrow="Floresville, Texas"
 title="Land and Home Packages in Floresville, TX"
 crumbs={[
 { label: 'Home', href: '/' },
 { label: 'Land-Home Packages', href: LAND_HOME_HUB_PATH },
 { label: 'Floresville, TX' },
 ]}
 >
 <p className="bmh-explainer-lead">
 Texas Mobile Home Co has three land-home packages in Floresville, Texas, each a home and its lot
 sold together, with all utilities. The lots are 1.20, 1.05 and 0.75 acres. Each package
 shows a 2-bathroom double wide with 3 or 4 bedrooms and 1,493 to 2,280 square feet, and you can choose your own home
 instead.
 </p>
 </PageHero>

 <PageSection data-section="parcels">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">The Parcels</h2>
 <div className="mt-6">
 <ParcelAerials />
 </div>
 </PageSection>

 <PageSection tone="soft">
 <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">The Three Packages</h2>
 <PriceModeToggle placement="land-home" />
 </div>
 <PackageGrid packages={FLORESVILLE} />
 </PageSection>

 <PageSection width="prose">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">What Every Floresville Package Has in Common</h2>
 <div className="mt-4">
 <PackageDescription facts={FLORESVILLE[0].facts} lots={FLORESVILLE.map((p) => ({ acres: p.acres, home: p.home }))} />
 </div>
 </PageSection>

 <PageSection tone="soft">
 <LandHomeFinancing />
 <div className="mt-10">
 <LandHomeDelivery floresville />
 </div>
 </PageSection>

 <PageSection width="prose">
 <div className="bmh-faq-speakable">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Floresville Package Questions</h2>
 <div className="mt-5">
 <FaqAccordion items={FAQ_ITEMS} defaultOpen={0} />
 </div>
 </div>
 </PageSection>

 <PageSection>
 <h3 className="m-0 text-xl font-bold text-navy">Keep Exploring</h3>
 <div className="mt-4">
 <LandHomeLinkRow
 links={[
 { href: LAND_HOME_HUB_PATH, label: 'Land-Home Packages in Texas' },
 ...FLORESVILLE.map((p) => ({ href: packagePath(p), label: packageName(p) })),
 ]}
 />
 </div>
 </PageSection>

 <GoogleReviewLinks />

 <section className="bg-navy">
 <div className="mx-auto w-full max-w-[1240px] px-5 py-12 text-center sm:py-14 lg:px-8">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-white sm:text-3xl">
 Interested in a Floresville package?
 </h2>
 <div className="mt-6">
 <PackageCtas page="floresville" center onDark />
 </div>
 </div>
 </section>
 </div>
 )
}
