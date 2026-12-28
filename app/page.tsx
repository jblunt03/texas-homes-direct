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
import { isFeatured, featuredRank } from '@/lib/featured'
import { LAUNCH_CITY_SLUGS, cityPath } from '@/lib/launch'
import { getCityBySlug } from '@/lib/cities'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import HomeCard from '@/components/ui/HomeCard'
import FeaturedStrip from '@/components/home/FeaturedStrip'
import DealNotice from '@/components/DealNotice'

export const revalidate = 3000

export const metadata: Metadata = {
 // Absolute so the layout title template cannot append a second brand suffix.
 // This is the live homepage title; the canonical stays the no-slash homepage URL.
 title: {
 absolute: 'Texas Mobile Home Co — Quality manufactured homes across Texas',
 },
 description:
 'The best prices on manufactured homes in Texas. Singlewides and doublewides — delivered and set up anywhere we serve. Family-owned & faith-based.',
 alternates: { canonical: `${SITE_ORIGIN}/` },
 openGraph: {
 title: 'Texas Mobile Home Co — Quality manufactured homes across Texas',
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
 const featured = allListings
 .filter((l) => l.status === 'Active' && l.id !== 'BMH-92' && (isFeatured(l.slug) || hasPhoto(l)))
 .sort((a, b) => featuredRank(a.slug) - featuredRank(b.slug))
 .slice(0, 8)
 const typeOf = (l: Listing): 'single' | 'double' => (l.wideType === 'Double Wide' ? 'double' : 'single')
 const stripItems = featured.map((l, i) => ({
 id: l.id,
 type: typeOf(l),
 node: <HomeCard listing={l} priority={i < 4} />,
 }))
 const tileImage = (t: 'single' | 'double') => featured.find((l) => typeOf(l) === t && hasPhoto(l))?.images[0] ?? '/pearl.jpg'
 const tinyImage = allListings.find((l) => l.beds === 1 && hasPhoto(l))?.images[0] ?? '/pearl.jpg'
 const launchCities = LAUNCH_CITY_SLUGS.map((slug) => getCityBySlug(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c))
 const pricedHomes = allListings.filter((l) => (l.status === 'Active' || l.status === 'Repo Deal') && l.price > 0)
 const homeCount = pricedHomes.length
 const homeMin = Math.min(...pricedHomes.map((l) => l.price))
 const homeMax = Math.max(...pricedHomes.map((l) => l.price))
 const money = (n: number) => `$${n.toLocaleString('en-US')}`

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
 const fieldLabel = 'mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600'
 const field =
 'h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-[15px] text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-red'

 return (
 <>
 <JsonLd data={homeGraph} />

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
 <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/90 via-navy/70 to-navy/30" aria-hidden="true" />
 <div className={`${wrap} pb-28 pt-16 sm:pb-32 sm:pt-24 lg:pb-40 lg:pt-32`}>
 <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Family-owned · Faith-based</p>
 <h1 className="m-0 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
 The Dealership We Refused to Become.
 </h1>
 <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
 We&rsquo;re faith-based, family-owned, and built this company to bring honest, factory-direct pricing to Texas
 families — without the games other dealerships play.
 </p>
 </div>
 </section>

 {/* Search card overlaps the hero's bottom edge. */}
 <section aria-label="Search homes" className={`${wrap} relative z-10 -mt-20 sm:-mt-24`}>
 {/* Query params for /browse: type (all|single|double), beds (1-4), max (max cash price, dollars). */}
 <form action="/browse" method="get" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card-hover sm:p-6">
 <fieldset className="m-0 border-0 p-0">
 <legend className={fieldLabel}>Home type</legend>
 <div className="inline-flex w-full rounded-full bg-navy-50 p-1 sm:w-auto">
 {[
 { v: 'all', l: 'Any type' },
 { v: 'single', l: 'Single-Wide' },
 { v: 'double', l: 'Double-Wide' },
 ].map((o, i) => (
 <label key={o.v} className="flex-1 sm:flex-none">
 <input type="radio" name="type" value={o.v} defaultChecked={i === 0} className="peer sr-only" />
 <span className="block cursor-pointer whitespace-nowrap rounded-full px-2 py-2.5 text-center text-[13px] font-semibold sm:text-sm text-navy transition-colors peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-red sm:px-5">
 {o.l}
 </span>
 </label>
 ))}
 </div>
 </fieldset>
 <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
 <div>
 <label htmlFor="h-bed" className={fieldLabel}>Bedrooms</label>
 <select id="h-bed" name="beds" defaultValue="" className={field}>
 <option value="">Any</option>
 <option value="1">1 bedroom</option>
 <option value="2">2 bedrooms</option>
 <option value="3">3 bedrooms</option>
 <option value="4">4+ bedrooms</option>
 </select>
 </div>
 <div>
 <label htmlFor="h-max" className={fieldLabel}>Max price</label>
 <select id="h-max" name="max" defaultValue="" className={field}>
 <option value="">Any price</option>
 <option value="80000">Up to $80,000</option>
 <option value="100000">Up to $100,000</option>
 <option value="130000">Up to $130,000</option>
 <option value="200000">Up to $200,000</option>
 </select>
 </div>
 <button
 type="submit"
 className="h-12 self-end rounded-full bg-red px-8 text-[15px] font-semibold text-white transition-colors hover:bg-red-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red sm:col-span-2 lg:col-span-1"
 >
 Search homes
 </button>
 </div>
 </form>
 </section>

 {/* ============ FEATURED INVENTORY ============ */}
 <section className="py-16 sm:py-20">
 <div className={wrap}>
 <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
 <SectionHeading
 eyebrow="Inventory"
 title="Featured homes this week."
 lead={`All ${homeCount} homes listed here are priced at ${money(homeMax)} or less, from ${money(homeMin)}. Every current standalone home is under $200,000.`}
 />
 <div className="flex flex-wrap gap-3">
 <Button href="/browse?max=200000" variant="outline">Homes up to $200,000</Button>
 <Button href="/browse" variant="outline">Browse all homes</Button>
 </div>
 </div>
 <FeaturedStrip items={stripItems} />
 {featured.some(showsMonthlyPayment) && <PaymentFootnote />}
 </div>
 </section>

 {/* ============ DEALS ============ */}
 <section aria-label="Current deals" className="bg-red text-white">
 <div className={`${wrap} py-5`}>
 <DealNotice />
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
 pricing, financing built into the process from day one, and delivery and setup handled for you. Same quality
 home you&rsquo;d find at a dealership. Just the price it should actually be.
 </p>
 <p className="mt-4 text-lg leading-relaxed text-slate-600">
 We can handle the utilities too — septic, water, electric, whatever your lot needs — so the home is truly
 turnkey.
 </p>
 </div>
 <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
 <Image
 src="/homes/the-mallard/213CCA81-EDC0-4C8C-8804-8B2ACE3E4731.jpg.jpeg"
 alt="Texas Mobile Home Co The Mallard — black board-and-batten doublewide with cedar shutters on a Texas lot"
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
 title="Four steps from here to home."
 lead="No surprises. We walk Texas families through every step from first conversation to the day your home is set on its foundation."
 />
 <ol className="m-0 mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
 {[
 ['Talk to us', 'Call (830) 381-1309 or send us a note. Tell us about your situation and we’ll talk through your budget and what kind of home fits it.'],
 ['Pick your home', 'Browse our homes or order from the factory. See the floor plan, choose your colors and features.'],
 ['Prep the land', 'We’ll review your land or help you find a lot. Permits, pad, utilities — we make it turnkey and stress-free.'],
 ['Delivery & set-up', 'Transport, blocking, leveling, tie-down, skirting, and final walk-through. Then it’s keys-and-coffee day.'],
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
 kind of home is in reach. We can even roll utilities and other land improvements right into your loan — one
 payment, no separate bills to juggle.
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
 { href: '/browse?max=200000', label: 'Homes up to $200,000', img: tileImage('double'), alt: 'Manufactured homes priced up to $200,000' },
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

 {/* ============ FINAL CTA ============ */}
 <section className="bg-navy py-14 text-center text-white">
 <div className={wrap}>
 <h2 className="m-0 text-3xl font-bold tracking-tight sm:text-4xl">Ready to talk it through?</h2>
 <div className="mt-6 flex flex-wrap justify-center gap-3">
 <Button href="/contact#get-info" size="lg">Get info</Button>
 <Button href="tel:+18303811309" size="lg" variant="white">Call (830) 381-1309</Button>
 </div>
 </div>
 </section>
 </>
 )
}
