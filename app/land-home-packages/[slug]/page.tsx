import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { graph, offerNode, orgRef } from '@/lib/schema'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import FaqAccordion from '@/components/FaqAccordion'
import PageHero from '@/components/ui/PageHero'
import PageSection from '@/components/ui/PageSection'
import GoogleReviewLinks from '@/components/GoogleReviewLinks'
import PriceModeToggle from '@/components/PriceModeToggle'
import PaymentFootnote from '@/components/PaymentFootnote'
import { LandHomeDelivery, LandHomeFinancing, LandHomeLinkRow } from '@/components/landHome/LandHomeExtras'
import PackagePrice from '@/components/landHome/PackagePrice'
import PackageCtas from '@/components/landHome/PackageCtas'
import { PackageGallery } from '@/components/landHome/LandHomeGallery'
import PackageDescription from '@/components/landHome/PackageDescription'
import TrackedLink from '@/components/landHome/TrackedLink'
import { PACKAGE_PAYMENT_DISCLOSURE } from '@/lib/disclaimers'
import { LAND_HOME_PACKAGES } from '@/lib/features'
import { withFaqHtml } from '@/lib/flaggedCopy'
import {
 FLORESVILLE_PACKAGES_PATH,
 LAND_HOME_DATE_MODIFIED,
 LAND_HOME_HUB_PATH,
 LAND_HOME_KEYWORDS,
 PACKAGES,
 SITE_URL,
 type LandHomePackage,
 findPackage,
 packageGallery,
 packageName,
 packagePath,
} from '@/lib/packages'

// One Floresville land-home package (CLAUDE.md "Land-Home Packages"). Short on
// purpose: the shared detail lives on the Floresville page. Each page's title
// and first sentence differ by acreage.
const INTRO: Record<string, string> = {
 '1.20':
 'The largest of our three Floresville lots, this 1.20-acre land-home package comes with all utilities.',
 '1.05':
 'This 1.05-acre land-home package in Floresville, Texas includes all utilities.',
 '0.75':
 'At 0.75 acres, this is the most compact of the three Floresville land-home packages, sold with all utilities.',
}

function packageFaq(acres: string, home: { beds: number; baths: number }) {
 return [
 {
 q: `What is included in this ${acres}-acre package?`,
 a: `A brand new ${home.beds} bed, ${home.baths} bath home and ${acres} acres of land, sold together, with a gravel driveway and parking pad, skirting installed, a front porch and all utilities connected to the house. It's move-in ready. You can choose a different home instead of the one shown.`,
 },
 {
 q: `How is this ${acres}-acre package financed?`,
 a: `Financing is available. Texas Mobile Home Co can talk through financing for this ${acres}-acre package with you. Call (830) 381-1309 or send a request through the contact form, and we will go over what financing could look like for you before you decide anything. This page is a home-and-lot package, so the lot is part of the purchase.`,
 },
 {
 q: `How is delivery priced for this ${acres}-acre package, and how long does it take?`,
 a: 'Delivery is priced per mile. Texas Mobile Home Co delivers all over Texas with its own crew. We do not publish a per-mile rate.',
 },
 {
 q: `Can I use land I already own instead of this ${acres}-acre package?`,
 a: 'Yes. You can buy a home for land you already have, and Texas Mobile Home Co sells homes that way too. This page is for a home-and-lot package, where the lot comes with the home. To buy a home for your own land instead, call (830) 381-1309 or send a request through the contact form.',
 },
 ]
}

const DESCRIPTION: Record<string, string> = {
 '1.20': 'The largest Floresville land-home package: 1.20 acres and a home, with all utilities. Shown with a 4-bed, 2-bath double wide, or choose your own.',
 '1.05': 'A 1.05-acre Floresville, Texas lot sold together with a home and all utilities. The home shown is a 3-bed, 2-bath double wide; you can choose your own.',
 '0.75': 'The most compact Floresville land-home package: 0.75 acres plus a home, with all utilities. Shown with a 4-bed, 2-bath double wide, or pick your own home.',
}

export function generateStaticParams() {
 return LAND_HOME_PACKAGES ? PACKAGES.map((p) => ({ slug: p.slug })) : []
}

export const dynamicParams = false

function pageUrl(p: LandHomePackage) {
 return `${SITE_URL}${packagePath(p)}`
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
 const p = findPackage(params.slug)
 if (!LAND_HOME_PACKAGES || !p) return {}
 const title = packageName(p)
 return {
 title: { absolute: title },
 description: DESCRIPTION[p.acres],
 keywords: LAND_HOME_KEYWORDS,
 openGraph: {
 title: `${title} | Texas Mobile Home Co`,
 description: DESCRIPTION[p.acres],
 url: pageUrl(p),
 siteName: 'Texas Mobile Home Co',
 locale: 'en_US',
 type: 'website',
 },
 // Own twitter block: the layout's says "manufactured homes", which these pages must not.
 twitter: { card: 'summary', title, description: DESCRIPTION[p.acres] },
 alternates: { canonical: pageUrl(p) },
 }
}

export default function PackagePage({ params }: { params: { slug: string } }) {
 const p = findPackage(params.slug)
 if (!LAND_HOME_PACKAGES || !p) notFound()
 const S = p.home
 const others = PACKAGES.filter((o) => o.slug !== p.slug)
 const page = `package-${p.acres}`

 const breadcrumbJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 itemListElement: [
 { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
 { '@type': 'ListItem', position: 2, name: 'Land-Home Packages', item: `${SITE_URL}${LAND_HOME_HUB_PATH}` },
 { '@type': 'ListItem', position: 3, name: packageName(p), item: pageUrl(p) },
 ],
 }
 const webPageJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'WebPage',
 '@id': pageUrl(p),
 url: pageUrl(p),
 name: `${packageName(p)} | Texas Mobile Home Co`,
 description: DESCRIPTION[p.acres],
 dateModified: LAND_HOME_DATE_MODIFIED,
 speakable: {
 '@type': 'SpeakableSpecification',
 cssSelector: ['.bmh-faq-speakable', '.bmh-explainer-lead'],
 },
 }
 const faq = withFaqHtml(packageFaq(p.acres, p.home))
 const faqJsonLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: faq.map((item) => ({
 '@type': 'Question',
 name: item.q,
 acceptedAnswer: { '@type': 'Answer', text: item.a },
 })),
 }

 const productJsonLd = {
 '@type': 'Product',
 '@id': `${pageUrl(p)}#product`,
 name: packageName(p),
 description: DESCRIPTION[p.acres],
 image: [`${SITE_URL}${p.image.src}`],
 sku: p.slug,
 category: 'Land-home package',
 offers: offerNode(pageUrl(p), p.price),
 }

 return (
 <>
 <JsonLd data={graph([orgRef(), { ...webPageJsonLd, '@context': undefined }, { ...breadcrumbJsonLd, '@context': undefined }, { ...faqJsonLd, '@context': undefined }, productJsonLd])} />

 <PageHero
 eyebrow={`${p.locationLabel} · Land-Home Package`}
 title={packageName(p)}
 crumbs={[
 { label: 'Home', href: '/' },
 { label: 'Land-Home Packages', href: LAND_HOME_HUB_PATH },
 { label: packageName(p) },
 ]}
 >
 <p>{INTRO[p.acres]}</p>
 </PageHero>

 <PageSection>
 <PackageGallery items={packageGallery(p)} />
 <div className="mt-8 grid gap-6 lg:grid-cols-2">
 <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
 <h2 className="m-0 text-xl font-bold text-navy">Package details</h2>
 <dl className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-700">
 <div><dt className="font-semibold text-navy">Lot</dt><dd className="m-0">{p.acres} acres</dd></div>
 <div><dt className="font-semibold text-navy">Bedrooms</dt><dd className="m-0">{S.beds}</dd></div>
 <div><dt className="font-semibold text-navy">Bathrooms</dt><dd className="m-0">{S.baths}</dd></div>
 <div><dt className="font-semibold text-navy">Square feet</dt><dd className="m-0">{S.sqft.toLocaleString('en-US')}</dd></div>
 <div><dt className="font-semibold text-navy">Home</dt><dd className="m-0">{S.wideType}</dd></div>
 <div><dt className="font-semibold text-navy">Utilities</dt><dd className="m-0">All utilities connected to the house</dd></div>
 </dl>
 </div>
 <div className="rounded-2xl border border-slate-200 bg-navy-50 p-5">
 <PriceModeToggle placement="land-home" />
 <div className="mt-4">
 <PackagePrice price={p.price} monthlyPayment={p.monthlyPayment} variant="detail" />
 </div>
 <PaymentFootnote disclosure={PACKAGE_PAYMENT_DISCLOSURE} style={{ marginTop: 12 }} />
 </div>
 </div>
 </PageSection>

 <PageSection tone="soft" width="prose">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">About this lot</h2>
 <div className="mt-4">
 <PackageDescription facts={p.facts} lots={[{ acres: p.acres, home: p.home }]} />
 </div>
 </PageSection>

 <PageSection width="prose">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">This package</h2>
 <p className="mt-4 text-base leading-relaxed text-slate-600">
 Sold by Texas Mobile Home Co. This {p.acres}-acre lot and a home are sold together, with all utilities.
 The home shown is a {S.beds}-bed, {S.baths}-bath double wide with {S.sqft.toLocaleString('en-US')} square feet.
 You can choose a different home. The cash price is ${p.price.toLocaleString('en-US')}. The estimated monthly
 payment is ${p.monthlyPayment.toLocaleString('en-US')} per month. The payment note under the price explains the estimate.
 </p>
 <div className="mt-10">
 <LandHomeFinancing />
 </div>
 <div className="mt-10">
 <LandHomeDelivery floresville />
 </div>
 </PageSection>

 <PageSection tone="soft" width="prose">
 <div className="bmh-faq-speakable">
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Package questions</h2>
 <div className="mt-5">
 <FaqAccordion items={faq} defaultOpen={0} />
 </div>
 </div>
 <div className="mt-6">
 <LandHomeLinkRow
 links={[
 { href: '/browse', label: 'Browse homes' },
 { href: '/blog/how-to-put-a-mobile-home-on-your-land-in-texas', label: 'Putting a home on land you already own' },
 { href: '/contact', label: 'Contact' },
 { href: '/whats-included-in-setup', label: 'What’s included in setup' },
 ]}
 />
 </div>
 </PageSection>

 <GoogleReviewLinks />

 <PageSection>
 <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Choose your own home</h2>
 <p className="mt-4 text-base leading-relaxed text-slate-600">
 The package shown has a {S.beds}-bed, {S.baths}-bath home. You can choose your own home instead.
 </p>
 <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
 <TrackedLink href="/browse" event="land_home_cta" params={{ cta: 'browse_homes', page }} className="text-navy underline-offset-2 hover:underline">
 Browse homes
 </TrackedLink>
 <TrackedLink href="tel:+18303811309" event="land_home_cta" params={{ cta: 'phone_choose_home', page }} className="text-navy underline-offset-2 hover:underline">
 Call (830) 381-1309
 </TrackedLink>
 </div>
 </PageSection>

 <section aria-labelledby="lh-cta-heading" className="bg-navy">
 <div className="mx-auto w-full max-w-[1240px] px-5 py-12 text-center sm:py-14 lg:px-8">
 <h2 id="lh-cta-heading" className="m-0 text-2xl font-bold tracking-tight text-white sm:text-3xl">
 Talk to us about the {p.acres}-acre package
 </h2>
 <div className="mt-6">
 <PackageCtas page={page} center onDark />
 </div>
 </div>
 </section>

 <PageSection>
 <Link href={FLORESVILLE_PACKAGES_PATH} className="font-semibold text-navy underline-offset-2 hover:underline">
 All three Floresville packages
 </Link>
 <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
 {others.map((o) => (
 <Link key={o.slug} href={packagePath(o)} className="text-navy underline-offset-2 hover:underline">
 {packageName(o)}
 </Link>
 ))}
 <Link href={LAND_HOME_HUB_PATH} className="text-navy underline-offset-2 hover:underline">Land-Home Packages in Texas</Link>
 </div>
 </PageSection>
 </>
 )
}
