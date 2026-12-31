import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { fetchAllListings } from '@/lib/notion'
import type { Listing } from '@/lib/sampleListings'
import FeaturableReviews from '@/components/FeaturableReviews'
import GoogleReviewLinks from '@/components/GoogleReviewLinks'
import JsonLd from '@/components/JsonLd'
import { graph, WEBSITE_ID, ORG_ID } from '@/lib/schema'
import { SITE_ORIGIN } from '@/lib/launch'
import PaymentFootnote, { showsMonthlyPayment } from '@/components/PaymentFootnote'
import { isTinyHome } from '@/lib/tinyHomes'
import { LAUNCH_CITY_SLUGS, cityPath } from '@/lib/launch'
import { getCityBySlug } from '@/lib/cities'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import HomeCard from '@/components/ui/HomeCard'
import HomeSearchForm from '@/components/home/HomeSearchForm'
import DealNotice from '@/components/DealNotice'
import SiteLeadForm from '@/components/SiteLeadForm'

export const revalidate = 3000

export const metadata: Metadata = {
 // Absolute so the layout title template cannot append a second brand suffix.
 // This is the live homepage title; the canonical stays the no-slash homepage URL.
 title: {
 absolute: 'Texas Mobile Home Co | Manufactured Homes Across Texas',
 },
 description:
 'The best prices on manufactured homes in Texas. Singlewides and doublewides — delivered and set up anywhere we serve. Family-owned & faith-based.',
 alternates: { canonical: `${SITE_ORIGIN}/` },
 openGraph: {
 title: 'Texas Mobile Home Co | Manufactured Homes Across Texas',
 description:
 'The best prices on manufactured homes in Texas. Singlewides and doublewides — delivered and set up anywhere we serve. Family-owned & faith-based.',
 url: `${SITE_ORIGIN}/`,
 },
}

export default async function HomePage() {
 const allListings = await fetchAllListings()
 // Featured strip: FEATURED (lib/featured.ts) first, in list order, then other Active homes
 // that have real photos. BMH-92 is held out of featured slots on purpose.
 const hasPhoto = (l: Listing) => Boolean(l.images[0]) && !(l.floorplanUrl && l.images[0] === l.floorplanUrl)
 const active = allListings.filter((l) => l.status === 'Active' && hasPhoto(l))
 const bestSellers = [
 allListings.find((l) => l.beds === 4 && l.price === 89000),
 allListings.find((l) => l.beds === 3 && l.price === 59000),
 allListings.find((l) => l.beds === 5 && l.price === 119000),
 ].filter((l): l is Listing => Boolean(l))
 const typeOf = (l: Listing): 'single' | 'double' => (l.wideType === 'Double Wide' ? 'double' : 'single')
 const tileImage = (t: 'single' | 'double') => active.find((l) => typeOf(l) === t && !isTinyHome(l))?.images[0] ?? '/pearl.jpg'
 const tinyImage = allListings.find((l) => isTinyHome(l) && hasPhoto(l))?.images[0] ?? '/pearl.jpg'
 const launchCities = LAUNCH_CITY_SLUGS.map((slug) => getCityBySlug(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c))

 const homeGraph = graph([
 {
 '@type': 'WebSite',
 '@id': WEBSITE_ID,
 url: `${SITE_ORIGIN}/`,
 name: 'Texas Mobile Home Co',
 publisher: { '@id': ORG_ID },
 },
 {
 '@type': 'WebPage',
 '@id': `${SITE_ORIGIN}/#webpage`,
 url: `${SITE_ORIGIN}/`,
 name: 'Texas Mobile Home Co — Quality manufactured homes across Texas',
 isPartOf: { '@id': WEBSITE_ID },
 about: { '@id': ORG_ID },
 },
 ])

 const wrap = 'mx-auto w-full max-w-[1240px] px-5 lg:px-8'

 return (
 <>
 <JsonLd data={homeGraph} />
 <DealNotice />

 {/* ============ HERO ============ */}
 <section className="relative isolate overflow-hidden bg-navy">
 <Image
 src="/hero-pearl.jpg"
 alt="Doublewide manufactured home with wraparound porch at sunset in Texas"
 fill
 priority
 sizes="100vw"
 className="-z-20 object-cover object-[center_65%]"
 />
 <div className="absolute inset-0 -z-10 bg-navy/70" aria-hidden="true" />
 <div className={`${wrap} pb-28 pt-16 text-center sm:pb-32 sm:pt-24 lg:pb-40 lg:pt-28`}>
 <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white sm:text-base">Real People, Real Prices</p>
 <h1 className="mx-auto m-0 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
 Texas Mobile Home Co.
 </h1>
 <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
 Family owned and faith-based, with the cash price shown on every listing.
 </p>
 </div>
 </section>

 {/* Search card overlaps the hero's bottom edge. */}
 <section aria-label="Search homes" className={`${wrap} relative z-10 -mt-20 sm:-mt-24`}>
 <HomeSearchForm />
 </section>

 {/* ============ FEATURED INVENTORY ============ */}
 <section className="py-16 sm:py-20">
 <div className={wrap}>
 <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
 <SectionHeading eyebrow="Inventory" title="Best Sellers" />
 <Button href="/browse" variant="outline">Browse all homes</Button>
 </div>
 <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-3">
 {bestSellers.map((listing, i) => (
 <li key={listing.id}>
 <HomeCard listing={listing} priority={i < 3} />
 </li>
 ))}
 </ul>
 {bestSellers.some(showsMonthlyPayment) && <PaymentFootnote />}
 </div>
 </section>

 {/* ============ WHAT MAKES US DIFFERENT ============ */}
 <section className="bg-navy-50 py-16 sm:py-20">
 <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-14`}>
 <div>
 <SectionHeading eyebrow="Family-owned · Faith-based" title="What Makes Texas Mobile Home Co Different?" />
 <p className="mt-5 text-lg leading-relaxed text-slate-600">
 We&rsquo;re real people, not salesmen trying to max out your budget. So why are we so inexpensive? We sell
 homes directly from our factory to your lot — no middleman, no markup stacked on markup, no games. Just real
 pricing, and financing explained in plain terms. Delivery and setup are quoted separately. Same quality
 home you&rsquo;d find at a dealership. Just the price it should actually be.
 </p>
 <p className="mt-4 text-lg leading-relaxed text-slate-600">
 We can handle the utilities too — septic, water, electric, whatever your lot needs. Utility costs are estimated by phone, then bid on site.
 </p>
 </div>
 <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
 <Image
 src="/homes/san-saba-texas-4-bed-2-bath-double-wide/photo-01.jpeg"
 alt="Texas Mobile Home Co The San Saba — black board-and-batten doublewide with cedar shutters on a Texas lot"
 fill
 sizes="(max-width: 1024px) 100vw, 50vw"
 className="object-cover"
 />
 </div>
 </div>
 </section>

 {/* ============ HOW IT WORKS ============ */}
 <section className="py-16 sm:py-20">
 <div className={wrap}>
 <SectionHeading
 eyebrow="How it works"
 title="Three steps from here to home."
 lead="A clear Texas-wide path from the floor plan you pick to delivery and setup on your land."
 />
 <ol className="m-0 mt-10 grid list-none gap-5 p-0 sm:grid-cols-3">
 {[
 ['Pick your floor plan & options', 'Browse homes, choose the floor plan, and add the options that fit the way you want to live.'],
 ['Confirm delivery, site work & financing', 'We confirm delivery, the site work your land needs, and financing options with our lending partners.'],
 ['Delivered & set up anywhere in Texas', 'Your home is delivered and set up on family land, land you already own, or a lot you are purchasing separately.'],
 ].map(([title, text], i) => (
 <li key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
 <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-white" aria-hidden="true">
 {i + 1}
 </span>
 <h3 className="m-0 text-lg font-bold text-navy">{title}</h3>
 <p className="mb-0 mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>
 </li>
 ))}
 </ol>
 </div>
 </section>

 {/* ============ FINANCING / TALK CTA ============ */}
 <section className="bg-navy text-white">
 <div className="grid lg:grid-cols-2">
 <div className="relative min-h-[260px] lg:min-h-[420px]">
 <Image src="/lifestyle-kitchen.jpg" alt="Bright kitchen inside a manufactured home" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
 </div>
 <div className="px-5 py-14 sm:px-10 lg:px-14 lg:py-20">
 <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Talk to a real person</p>
 <h2 className="m-0 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
 Find a home that fits your budget — before you fall in love with it.
 </h2>
 <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
 No obligation. Call or send us a note, and we&rsquo;ll talk through your budget, your monthly payment, and what
 kind of home is in reach. <strong>Site improvements not included.</strong> Site prep, utilities, septic/well, and permits are quoted separately.
 </p>
 <div className="mt-8 flex flex-wrap gap-3">
 <Button href="/contact#get-info" size="lg">Get info</Button>
 <Button href="tel:+18303811309" size="lg" variant="white">Call (830) 381-1309</Button>
 </div>
 </div>
 </div>
 </section>

 {/* ============ BROWSE YOUR WAY ============ */}
 <section className="py-16 sm:py-20">
 <div className={wrap}>
 <SectionHeading eyebrow="Browse your way" title="Find the right fit." />
 <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-3">
 {[
 { href: '/browse?type=single', label: 'Single-Wide', img: tileImage('single'), alt: 'Single-wide manufactured home' },
 { href: '/browse?type=double', label: 'Double-Wide', img: tileImage('double'), alt: 'Double-wide manufactured home' },
 { href: '/tiny-homes', label: 'Tiny Homes', img: tinyImage, alt: 'One-bedroom tiny home' },
 { href: '/land-home-packages', label: 'Land-Home Packages', img: '/lifestyle-hillcountry.jpg', alt: 'Texas land and home package setting' },
 { href: '/cities', label: 'Cities', img: '/pearl.jpg', alt: 'Manufactured home in Texas' },
 ].map((t) => (
 <li key={t.label}>
 <Link
 href={t.href}
 className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
 >
 <Image src={t.img} alt={t.alt} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
 <span className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy/20 to-transparent" aria-hidden="true" />
 <span className="relative p-4 text-lg font-bold text-white">{t.label} →</span>
 </Link>
 </li>
 ))}
 </ul>
 </div>
 </section>

 {/* ============ CITIES ============ */}
 <section className="bg-navy-50 py-14 sm:py-16">
 <div className={wrap}>
 <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
 <SectionHeading eyebrow="Serving all of Texas" title="Cities we deliver to" />
 <Button href="/cities" variant="outline">See every city</Button>
 </div>
 <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
 {launchCities.map((c) => (
 <li key={c.slug}>
 <Link
 href={cityPath(c.slug)}
 className="inline-flex h-12 items-center rounded-full border border-slate-200 bg-white px-6 text-[15px] font-semibold text-navy no-underline transition-colors hover:border-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
 >
 {c.name}, TX
 </Link>
 </li>
 ))}
 </ul>
 <nav aria-label="On this site" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
 <Link href="/how-pricing-works" className="text-navy">How pricing works</Link>
 <Link href="/whats-included-in-setup" className="text-navy">What&rsquo;s included in setup</Link>
 <Link href="/tiny-homes" className="text-navy">Tiny homes</Link>
 <Link href="/blog" className="text-navy">Buyer&rsquo;s blog</Link>
 </nav>
 </div>
 </section>

 {/* ============ REVIEWS ============ */}
 {/* The Featurable widget renders nothing while reviews are not connected, so the section is just the Google review link. */}
 <FeaturableReviews lazy />
 <GoogleReviewLinks />

 <section id="get-info" className="scroll-mt-28 bg-white py-12 sm:py-14" aria-labelledby="home-form-heading">
 <div className="mx-auto w-full max-w-3xl px-5 lg:px-8">
 <h2 id="home-form-heading" className="m-0 mb-6 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Get a quote</h2>
 <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-8">
 <SiteLeadForm />
 </div>
 </div>
 </section>

 {/* ============ FINAL CTA ============ */}
 <section className="bg-navy py-14 text-center text-white">
 <div className={wrap}>
 <h2 className="m-0 text-3xl font-bold tracking-tight sm:text-4xl">Ready to talk it through?</h2>
 <div className="mt-6 flex flex-wrap justify-center gap-3">
 <Button href="/contact#get-info" size="lg">Get info</Button>
 <Button href="https://api.leadconnectorhq.com/widget/booking/YKiwcPqlAyeY1dWG9HBJ" size="lg" variant="white" target="_blank" rel="noopener noreferrer">Schedule a call</Button>
 <Button href="tel:+18303811309" size="lg" variant="white">Call (830) 381-1309</Button>
 </div>
 </div>
 </section>
 </>
 )
}
