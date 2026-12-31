import Link from 'next/link'
import type { Metadata } from 'next'
import FaqAccordion from '@/components/FaqAccordion'
import SiteLeadForm from '@/components/SiteLeadForm'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/ui/PageHero'
import PageSection from '@/components/ui/PageSection'
import CtaBand from '@/components/ui/CtaBand'
import HomeCard from '@/components/ui/HomeCard'
import Button from '@/components/ui/Button'
import { fetchAllListings } from '@/lib/notion'
import { isTinyHome } from '@/lib/tinyHomes'
import { SITE_ORIGIN } from '@/lib/launch'
import { breadcrumb, faqPage, graph, orgRef } from '@/lib/schema'

// Content limits for this page: call these "tiny homes" or "homes" only —
// never "manufactured homes" or "HUD-code" — and make no financing, setup,
// delivery or placement claims (several are park models). Cash price only.

export const revalidate = 3000

const PAGE_URL = `${SITE_ORIGIN}/tiny-homes`
const TITLE = 'Tiny Homes for Sale in Texas | Texas Mobile Home Co'
const DESCRIPTION =
  'Browse the park-model tiny homes from Texas Mobile Home Co. Five homes, 396 to 399 square feet, with cash prices shown on each listing.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Texas Mobile Home Co',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

const FAQ = [
  {
    q: 'What does Texas Mobile Home Co mean by a tiny home?',
    a: 'A tiny home is one of the park-model homes on this page. The listing address ends in -tiny-home. A one-bedroom single wide is listed with the other single wides, not here. Each listing shows its exact square footage.',
  },
  {
    q: 'How can I see a tiny home’s size and layout?',
    a: 'Open the home’s listing. It shows the square footage, the bedroom and bathroom count, and the floor plan.',
  },
  {
    q: 'Do your tiny homes have photos and 3D tours?',
    a: 'Each listing has a floor plan, and most also have photos. Where a home has a 3D tour, you’ll find it on that home’s listing page, so you can walk through it.',
  },
  {
    q: 'Are park models included on this page?',
    a: 'Yes. The homes on this page are the park-model homes we list as tiny homes. A one-bedroom single wide is listed with the other single wides, not here.',
  },
  {
    q: 'How do I request a quote for a tiny home?',
    a: 'Call (830) 381-1309 or send a request through our contact form.',
  },
]

export default async function TinyHomesPage() {
  const all = await fetchAllListings()
  const homes = all
    .filter((l) => (l.status === 'Active' || l.status === 'Repo Deal') && isTinyHome(l))
    .sort((a, b) => a.sqft - b.sqft)

  const minSqft = homes.length ? Math.min(...homes.map((h) => h.sqft)) : 0
  const maxSqft = homes.length ? Math.max(...homes.map((h) => h.sqft)) : 0
  const minPrice = homes.length ? Math.min(...homes.map((h) => h.price)) : 0
  const maxPrice = homes.length ? Math.max(...homes.map((h) => h.price)) : 0
  const rangeLine =
    homes.length === 0
      ? null
      : `${homes.length} tiny homes, ${minSqft.toLocaleString()} to ${maxSqft.toLocaleString()} square feet, with cash prices from $${minPrice.toLocaleString()} to $${maxPrice.toLocaleString()}.`

  const itemList = {
    '@type': 'ItemList',
    name: 'Tiny homes',
    numberOfItems: homes.length,
    itemListElement: homes.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: l.title,
      url: `${SITE_ORIGIN}/homes/${l.slug}`,
      ...(l.images[0] ? { image: `${SITE_ORIGIN}${l.images[0]}` } : {}),
    })),
  }

  return (
    <>
      <JsonLd
        data={graph([
          orgRef(),
          {
            '@type': 'CollectionPage',
            '@id': PAGE_URL,
            url: PAGE_URL,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: '2026-12-28',
            about: orgRef(),
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['.bmh-faq-speakable'],
            },
            mainEntity: itemList,
          },
          faqPage(FAQ),
          breadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Browse', path: '/browse' },
            { name: 'Tiny Homes', path: '/tiny-homes' },
          ]),
        ])}
      />

      <PageHero
        eyebrow="Tiny homes"
        title="Tiny homes for sale in Texas."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Browse', href: '/browse' },
          { label: 'Tiny Homes' },
        ]}
        actions={
          <>
            <Button href="#get-info" size="lg">Get info</Button>
            <Button href="/browse" variant="white" size="lg">Browse all homes</Button>
          </>
        }
      >
        <p>
          At Texas Mobile Home Co, the tiny homes are the park-model homes on this page. A
          one-bedroom single wide is listed with the other single wides. Every listing below
          shows its exact square footage and floor plan, so you can compare the real size of each
          home before you reach out.
        </p>
        {rangeLine && <p>{rangeLine}</p>}
      </PageHero>

      <PageSection>
        {homes.length > 0 ? (
          <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {homes.map((listing, i) => (
              <li key={listing.id}>
                <HomeCard listing={listing} cashOnly priority={i < 3} alt={`${listing.title} tiny home`} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-navy-50 p-8 text-center">
            <p className="m-0 text-lg text-slate-600">We don&rsquo;t have any tiny homes listed right now.</p>
            <div className="mt-5">
              <Button href="/browse" size="lg">Browse all homes</Button>
            </div>
          </div>
        )}
        <p className="mt-8 text-sm">
          <Link href="/browse" className="font-semibold text-navy">See every home in inventory →</Link>
          {' · '}
          <Link href="/contact" className="font-semibold text-navy">Request a quote →</Link>
        </p>
      </PageSection>

      <PageSection tone="soft" width="prose">
        <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          What does Texas Mobile Home Co call a tiny home?
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          A tiny home is one of the park-model homes on this page. The listing address ends in -tiny-home.
          A one-bedroom single wide is listed with the other single wides. Each listing shows its exact square footage.
        </p>
        <h2 className="mb-0 mt-10 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Are park models included?
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Yes. The homes on this page are the park-model homes we list as tiny homes. A one-bedroom single wide is listed with the other single wides, not here.
        </p>
      </PageSection>

      <PageSection width="prose">
        <div className="bmh-faq-speakable">
          <h2 className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-5">
            <FaqAccordion items={FAQ} defaultOpen={0} />
          </div>
        </div>
      </PageSection>

      <section id="get-info" aria-labelledby="tiny-form-heading" className="scroll-mt-28 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <h2 id="tiny-form-heading" className="m-0 mb-6 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Ask about a tiny home
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-6">
            <SiteLeadForm />
          </div>
        </div>
      </section>

      <CtaBand heading="Found a tiny home you like?" getInfoHref="#get-info">
        Call (830) 381-1309 or send a request and we&rsquo;ll answer your questions.
      </CtaBand>
    </>
  )
}
