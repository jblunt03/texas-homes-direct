/**
 * SEO batch 4 preview copy (Nov 28, 2026 specs).
 * Financing sentences render without the bracket tag. The HTML comment
 * sits immediately before each one. FAQPage JSON-LD uses the plain text.
 */
import type { Metadata } from 'next'
import type { CityFact } from '@/lib/cityFacts'
import { escapeHtml } from '@/lib/flaggedCopy'

/**
 * Preview date for Article dateModified, the blog "Updated" line, and the
 * four metro WebPage dates. Replace with the day Justin approves this batch
 * before any production merge. Visible date and schema date stay the same.
 */
export const BATCH4_MODIFIED = '2026-11-28'

/** Exact comment the Nov 28 specs require in the rendered HTML. */
export const WORDING_CHECK = '<!-- NEEDS JUSTIN WORDING CHECK -->'

const LENDERS =
  'Texas Homes Direct works with lenders including 21st Mortgage, Cascade, and Triad.'
const CREDIT_DOWN =
  'Buyers with 680+ credit may qualify for 0 down; in the mid-500s, the down payment is about 5%.'
const LAND_COLLATERAL = 'Land you already own can stand in for a down payment.'
const ANALYSIS =
  'The free mortgage analysis (normally $75) does not pull your credit. Start it on the free mortgage analysis page, or call (830) 381-1309.'

export const FINANCE_FLAGGED = [LENDERS, CREDIT_DOWN, LAND_COLLATERAL, ANALYSIS]
export const FINANCE_PLAIN = `${LENDERS} ${CREDIT_DOWN} ${LAND_COLLATERAL} ${ANALYSIS}`

const DELIVERY_PRICE_ANSWER =
  'Delivery is priced per mile and quoted separately from the home\'s cash price. We do not publish a per-mile rate. Send us the property address and we will confirm the plan and the number for that site.'

const LAND_BLOG = '/blog/what-to-check-on-texas-land-before-a-manufactured-home'
const DELIVERY_BLOG = '/blog/how-manufactured-home-delivery-is-priced-in-texas'
const TDHCA = 'Texas Department of Housing and Community Affairs'

export type CopyPart = { text: string; href?: string }

export type BatchFaq = { q: string; a: string; html?: string }

type LinkFix = {
  /** Exact substring of the plain answer. Replaced once. */
  phrase: string
  href: string
  /** Part of `phrase` to wrap. Defaults to the whole phrase. */
  linked?: string
  external?: boolean
}

function answerHtml(
  plain: string,
  opts: { flagged?: string[]; links?: LinkFix[]; mode?: 'city' | 'blog' },
): string {
  let html = escapeHtml(plain)
  const flagged = [...(opts.flagged ?? [])].sort((a, b) => b.length - a.length)
  for (const sentence of flagged) {
    const escaped = escapeHtml(sentence)
    if (!html.includes(escaped)) {
      throw new Error(`Flagged sentence missing from answer: ${sentence}`)
    }
    html = html.replace(escaped, `${WORDING_CHECK}${escaped}`)
  }
  const links = [...(opts.links ?? [])].sort((a, b) => b.phrase.length - a.phrase.length)
  for (const link of links) {
    const escaped = escapeHtml(link.phrase)
    if (!html.includes(escaped)) {
      throw new Error(`Link phrase missing from answer: ${link.phrase}`)
    }
    const linked = link.linked ?? link.phrase
    const at = link.phrase.indexOf(linked)
    if (at < 0) throw new Error(`Linked text is not in the phrase: ${linked}`)
    const extra = link.external ? ' target="_blank" rel="noopener noreferrer"' : ''
    const open =
      opts.mode === 'blog'
        ? `<a class="text-gold-700 font-semibold" href="${link.href}"${extra}>`
        : `<a href="${link.href}" style="color:var(--color-primary);font-weight:500"${extra}>`
    const before = escapeHtml(link.phrase.slice(0, at))
    const after = escapeHtml(link.phrase.slice(at + linked.length))
    html = html.replace(escaped, `${before}${open}${escapeHtml(linked)}</a>${after}`)
  }
  const phone = escapeHtml('(830) 381-1309')
  const phoneOpen =
    opts.mode === 'blog'
      ? '<a class="text-gold-700 font-semibold" href="tel:+18303811309">'
      : '<a href="tel:+18303811309" style="color:var(--color-primary);font-weight:500">'
  html = html.replace(phone, `${phoneOpen}${phone}</a>`)
  return html
}

function faq(
  q: string,
  a: string,
  links?: LinkFix[],
  opts?: { flagged?: string[]; mode?: 'city' | 'blog' },
): BatchFaq {
  const needsHtml = (links && links.length > 0) || (opts?.flagged && opts.flagged.length > 0) || a.includes('(830) 381-1309')
  return {
    q,
    a,
    html: needsHtml ? answerHtml(a, { flagged: opts?.flagged, links, mode: opts?.mode }) : undefined,
  }
}

function financeFaq(q: string, mode: 'city' | 'blog' = 'city'): BatchFaq {
  return faq(
    q,
    FINANCE_PLAIN,
    [{ phrase: 'free mortgage analysis page', href: '/calculator', linked: 'free mortgage analysis' }],
    { flagged: FINANCE_FLAGGED, mode },
  )
}

const ANALYSIS_LINKS: LinkFix[] = [
  { phrase: 'free mortgage analysis page', href: '/calculator', linked: 'free mortgage analysis' },
]

export const CITIES_TITLE = 'Mobile & Manufactured Homes for Sale in Texas | Texas Homes Direct'
export const CITIES_DESCRIPTION =
  'Texas Homes Direct sells new manufactured homes and land-home packages and delivers to almost every city in Texas. Find your city, then get a free quote.'

export const CITIES_LEAD =
  'Texas Homes Direct sells new manufactured homes and land-home packages and delivers to almost every city in Texas. Delivery is priced per mile, and we quote it once we have your property address. Find your city below, or call (830) 381-1309 if you do not see it.'

export const CITIES_LEAD_HTML = answerHtml(CITIES_LEAD, { mode: 'city' })

export const METRO_QUICK_LINKS: { name: string; href: string }[] = [
  { name: 'Houston', href: '/mobile-homes-houston-tx' },
  { name: 'Dallas', href: '/mobile-homes-dallas-tx' },
  { name: 'Fort Worth', href: '/mobile-homes-fort-worth-tx' },
  { name: 'San Antonio', href: '/mobile-homes-san-antonio-tx' },
  { name: 'Austin', href: '/mobile-homes-austin-tx' },
  { name: 'El Paso', href: '/mobile-homes-el-paso-tx' },
  { name: 'Corpus Christi', href: '/mobile-homes-corpus-christi-tx' },
  { name: 'Lubbock', href: '/mobile-homes-lubbock-tx' },
  { name: 'Amarillo', href: '/mobile-homes-amarillo-tx' },
  { name: 'McAllen', href: '/mobile-homes-mcallen-tx' },
  { name: 'Laredo', href: '/mobile-homes-laredo-tx' },
  { name: 'Waco', href: '/mobile-homes-waco-tx' },
]

export const REGION_ANCHORS: Record<string, string> = {
  'Hill Country': 'hill-country',
  'Central Texas': 'central-texas',
  'East Texas': 'east-texas',
  'West Texas': 'west-texas',
  'South Texas': 'south-texas',
  Panhandle: 'panhandle',
  'Gulf Coast': 'gulf-coast',
  DFW: 'dfw',
  'Greater Houston': 'greater-houston',
}

export const BUYING_STEPS: { title: string; parts: CopyPart[] }[] = [
  {
    title: 'Pick a home or a land-home package.',
    parts: [
      { text: 'Browse the ' },
      { text: 'inventory', href: '/browse' },
      { text: ' or the ' },
      { text: 'land-home packages', href: '/land-home-packages' },
      { text: '.' },
    ],
  },
  {
    title: 'Send us the property address.',
    parts: [
      {
        text: 'Whether you own the land, are still buying it, or plan to use family land. We confirm the delivery and setup plan for that site.',
      },
    ],
  },
  {
    title: 'We quote delivery.',
    parts: [
      {
        text: 'Delivery is priced per mile and quoted separately from the home\'s cash price. We do not publish a per-mile rate. See ',
      },
      { text: 'how pricing works', href: '/how-pricing-works' },
      { text: ' and ' },
      { text: 'how delivery is priced in Texas', href: DELIVERY_BLOG },
      { text: '.' },
    ],
  },
  {
    title: 'Check permits with your county or city.',
    parts: [
      {
        text: 'Placement rules, septic and permits come from them, and we do not list permit fees. See ',
      },
      { text: 'what to check on Texas land', href: LAND_BLOG },
      { text: ' and ' },
      { text: 'what\'s included in setup', href: '/whats-included-in-setup' },
      { text: '.' },
    ],
  },
]

export const CITIES_FAQS: BatchFaq[] = [
  faq(
    'Does Texas Homes Direct deliver manufactured homes all over Texas?',
    'Texas Homes Direct delivers new manufactured homes to almost every city in Texas with its own crew. Find your city in the list above. If it is not listed, call (830) 381-1309 and we will tell you.',
  ),
  faq('How is delivery priced?', DELIVERY_PRICE_ANSWER),
  faq(
    'What does Texas Homes Direct sell?',
    'New manufactured homes, single wide and double wide, and land-home packages. See the inventory and the land-home packages.',
    [
      { phrase: 'the inventory', href: '/browse', linked: 'inventory' },
      { phrase: 'and the land-home packages', href: '/land-home-packages', linked: 'land-home packages' },
    ],
  ),
  faq(
    'Do I have to own land to buy a home from Texas Homes Direct?',
    'No. Buyers come to us with land they already own, a lot they are still buying, or family property. A land-home package includes the land as part of the purchase. See land-home packages.',
    [{ phrase: 'land-home packages', href: '/land-home-packages' }],
  ),
  faq(
    'Who do I check with about permits and placement for a manufactured home in Texas?',
    'Placement, septic and permit rules come from the city or county where the property sits, and they vary. In Texas, a new manufactured home must be installed by a licensed installer following the manufacturer\'s installation instructions, under rules from the Texas Department of Housing and Community Affairs. We do not list permit fees because those come from the city or county. See what to check on Texas land before a manufactured home.',
    [{ phrase: 'what to check on Texas land before a manufactured home', href: LAND_BLOG }],
  ),
  faq(
    'Is there a free way to start?',
    `Yes. ${ANALYSIS}`,
    ANALYSIS_LINKS,
    { flagged: [ANALYSIS] },
  ),
  financeFaq('How can I finance a manufactured home in Texas?'),
]

const ZONING_PARAGRAPH: CopyPart[] = [
  {
    text: 'The rules depend on where the land sits. Inside a city that has zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification. That does not clear every lot, and a valid deed restriction can still say no. Call the city and ask about your lot, then read the recorded restrictions.',
  },
]

const SITE_VISIT = (extraBlog: boolean): CopyPart[] => [
  {
    text: 'Texas Homes Direct looks at the specific site with you: what is already run to it, how the home will get in, and what still needs to happen. Send us the address and we will confirm the delivery and setup plan. For a longer checklist, see ',
  },
  { text: 'what to check on Texas land before a manufactured home', href: LAND_BLOG },
  ...(extraBlog
    ? [
        { text: ' and ' },
        { text: 'how delivery is priced in Texas', href: DELIVERY_BLOG },
        { text: '.' },
      ]
    : [{ text: '.' }]),
]

function deliveryParagraph(city: string, counties: string): string {
  return `Texas Homes Direct delivers new manufactured homes to almost every city in Texas with its own crew. That includes ${city}. Delivery is priced per mile. We do not publish a per-mile rate. Send us the property address and we will confirm the plan for that site. For permits and placement rules, check with ${counties}. We do not list permit fees or timelines because those come from the county.`
}

export interface MetroPage {
  title: string
  description: string
  intro: string
  delivery: string
  placementHeading: string
  placement: CopyPart[][]
  replaceAnswer?: { q: string; a: string }
  extraFaq: BatchFaq[]
  prependNearby?: { slug: string; name: string; url: string }
}

const METROS: Record<string, MetroPage> = {
  houston: {
    title: 'Manufactured Homes for Sale in Houston, TX | Texas Homes Direct',
    description:
      'New manufactured and mobile homes delivered to Houston and the greater Houston area. Free mortgage analysis, no credit pull. Call (830) 381-1309.',
    intro:
      'Texas Homes Direct sells new manufactured homes and delivers them to Houston and the greater Houston area with its own crew. Delivery is priced per mile and quoted once we have your property address. You can start with a free mortgage analysis (normally $75) that does not pull your credit.',
    delivery: deliveryParagraph(
      'Houston',
      'Harris County, Fort Bend County, and Montgomery County',
    ),
    placementHeading: 'Placing a home in Harris County and the Houston area',
    placement: [
      [
        {
          text: 'Start with where the property sits. The City of Houston has no zoning ordinance, so land use there is governed by recorded deed restrictions where a subdivision has them. Those restrictions are in the county\'s real property records and they differ by subdivision. Read the ones for your property before you buy a home.',
        },
      ],
      [
        {
          text: 'Outside the city limits, in unincorporated Harris County, development needs a permit from the Harris County Office of the County Engineer, and a property in a mapped floodplain has added requirements. Harris County has an address lookup that shows floodplain information for a property. Fort Bend County and Montgomery County set their own rules, so ask the county where the property sits. We do not list permit fees because those come from the county.',
        },
      ],
      SITE_VISIT(true),
    ],
    replaceAnswer: {
      q: 'Do you deliver throughout the greater Houston area?',
      a: 'Yes. Texas Homes Direct delivers to almost every city in Texas, including Houston and the greater Houston area. Send us your address and we will spell out what delivery and setup involve at your location.',
    },
    extraFaq: [
      faq(
        'Do deed restrictions affect where I can put a manufactured home in Houston?',
        'They can. The City of Houston has no zoning, so land use is governed by recorded deed restrictions where a subdivision has them. They sit in the county\'s real property records and they differ by subdivision. Read the restrictions for your property before you buy a home. We cannot tell you what a particular subdivision allows.',
      ),
      faq(
        'Do I need a permit in unincorporated Harris County?',
        'Harris County requires a permit from its Office of the County Engineer for development in the unincorporated county, and a property in a mapped floodplain has added requirements. Fort Bend County and Montgomery County have their own rules. We do not list permit fees because those come from the county. Call the office for the county where the property sits.',
      ),
      faq('How is delivery priced for a home in the Houston area?', DELIVERY_PRICE_ANSWER),
      financeFaq('How can I finance a manufactured home in the Houston area?'),
    ],
  },
  austin: {
    title: 'Mobile Homes for Sale in Austin, TX | Texas Homes Direct',
    description:
      'New manufactured and mobile homes delivered to Austin and Travis County. Single and double wides, free mortgage analysis, no credit pull. (830) 381-1309.',
    intro:
      'Texas Homes Direct sells new single wide and double wide manufactured homes and delivers them to Austin and the rest of Travis County with its own crew. Delivery is priced per mile and quoted once we have your property address. You can start with a free mortgage analysis (normally $75) that does not pull your credit.',
    delivery: deliveryParagraph('Austin', 'Travis County, Williamson County, and Hays County'),
    placementHeading: 'Placing a home in Travis County and the Austin area',
    placement: [
      ZONING_PARAGRAPH,
      [
        {
          text: 'Outside a city, the county matters. In unincorporated Travis County, a septic system needs a permit from Travis County Transportation and Natural Resources before it is installed. Williamson County and Hays County have their own offices, so ask the county where the lot sits. We do not list permit fees because those come from the county.',
        },
      ],
      SITE_VISIT(false),
    ],
    extraFaq: [
      faq(
        'Which rules apply to a manufactured home on land in Travis County?',
        'It depends on where the land sits. Inside a city that has zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification. That does not clear every lot, and a valid deed restriction can still say no. Outside a city, in unincorporated Travis County, a septic system needs a permit from Travis County Transportation and Natural Resources before it is installed. Ask the city or county about your specific lot.',
      ),
      faq(
        'Do you deliver outside Austin, in Williamson and Hays counties too?',
        'Yes. Texas Homes Direct delivers new manufactured homes to almost every city in Texas, and the Austin area is no exception. Send us the property address and we will confirm the plan for that site. See also our Georgetown page.',
        [{ phrase: 'Georgetown', href: '/mobile-homes-georgetown-tx' }],
      ),
      faq('How is delivery priced for a home in the Austin area?', DELIVERY_PRICE_ANSWER),
      financeFaq('How can I finance a manufactured home in the Austin area?'),
    ],
  },
  'san-antonio': {
    title: 'Manufactured Homes for Sale in San Antonio, TX | Texas Homes Direct',
    description:
      'New manufactured and mobile homes delivered to San Antonio and Bexar County. Free mortgage analysis, no credit pull. Call (830) 381-1309.',
    intro:
      'Texas Homes Direct sells new manufactured homes and delivers them to San Antonio and the rest of Bexar County with its own crew. Delivery is priced per mile and quoted once we have your property address. You can start with a free mortgage analysis (normally $75) that does not pull your credit.',
    delivery: deliveryParagraph('San Antonio', 'Bexar County'),
    placementHeading: 'Placing a home in Bexar County and the San Antonio area',
    placement: [
      ZONING_PARAGRAPH,
      [
        {
          text: 'A septic system in Bexar County needs a permit through Bexar County Public Works. Part of the county sits over the Edwards Aquifer recharge zone, where state rules add septic requirements, so ask Bexar County which rules apply to your lot before you plan a septic system. We do not list permit fees because those come from the county.',
        },
      ],
      SITE_VISIT(false),
    ],
    extraFaq: [
      faq(
        'What should I check before putting a manufactured home on land in Bexar County?',
        'Start with where the land sits. Inside a city that has zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification, but a valid deed restriction can still say no. A septic system in Bexar County needs a permit through Bexar County Public Works, and part of the county sits over the Edwards Aquifer recharge zone, where state rules add septic requirements. Ask the city or county about your specific lot.',
      ),
      faq(
        'Do you deliver outside Bexar County around San Antonio?',
        'Yes. Texas Homes Direct delivers new manufactured homes to almost every city in Texas. See our pages for New Braunfels, Castroville, Floresville, Devine and Pleasanton, or send us the property address and we will confirm the plan for that site.',
        [
          { phrase: 'New Braunfels', href: '/mobile-homes-new-braunfels-tx' },
          { phrase: 'Castroville', href: '/mobile-homes-castroville-tx' },
          { phrase: 'Floresville', href: '/mobile-homes-floresville-tx' },
          { phrase: 'Devine', href: '/mobile-homes-devine-tx' },
          { phrase: 'Pleasanton', href: '/mobile-homes-pleasanton-tx' },
        ],
      ),
      faq('How is delivery priced for a home in the San Antonio area?', DELIVERY_PRICE_ANSWER),
      financeFaq('How can I finance a manufactured home in the San Antonio area?'),
    ],
  },
  dallas: {
    title: 'Manufactured Homes for Sale in Dallas, TX | Texas Homes Direct',
    description:
      'New manufactured and mobile homes delivered to Dallas and the DFW area. Free mortgage analysis, no credit pull. Call (830) 381-1309.',
    intro:
      'Texas Homes Direct sells new manufactured homes and delivers them to Dallas and the DFW area with its own crew. Delivery is priced per mile and quoted once we have your property address. You can start with a free mortgage analysis (normally $75) that does not pull your credit.',
    delivery: deliveryParagraph('Dallas', 'Dallas County, Collin County, and Denton County'),
    placementHeading: 'Placing a home in Dallas County and the DFW area',
    placement: [
      [
        {
          text: 'Rules differ across DFW because many suburbs are cities of their own. If the land is inside a city that has zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification. That does not clear every lot, and a valid deed restriction can still say no. Call the city where the lot sits and ask, then read the recorded restrictions.',
        },
      ],
      [
        {
          text: 'Outside a city, the county matters. Dallas County, Collin County and Denton County each handle septic permits in their unincorporated areas, so ask the county where the lot sits. We do not list permit fees because those come from the county.',
        },
      ],
      SITE_VISIT(false),
    ],
    extraFaq: [
      faq(
        'Which rules apply to a manufactured home on land in the DFW area?',
        'It depends on where the land sits. Many DFW suburbs are cities of their own, and each sets its own rules. Inside a city that has zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification, but a valid deed restriction can still say no. Outside a city, Dallas County, Collin County and Denton County each handle septic permits in their unincorporated areas. Ask the city or county about your specific lot.',
      ),
      faq(
        'Do you deliver to Fort Worth and the rest of DFW?',
        'Yes. Texas Homes Direct delivers new manufactured homes to almost every city in Texas. See our pages for Fort Worth, Arlington, Rockwall and Weatherford, or send us the property address and we will confirm the plan for that site.',
        [
          { phrase: 'Fort Worth', href: '/mobile-homes-fort-worth-tx' },
          { phrase: 'Arlington', href: '/mobile-homes-arlington-tx' },
          { phrase: 'Rockwall', href: '/mobile-homes-rockwall-tx' },
          { phrase: 'Weatherford', href: '/mobile-homes-weatherford-tx' },
        ],
      ),
      faq('How is delivery priced for a home in the DFW area?', DELIVERY_PRICE_ANSWER),
      financeFaq('How can I finance a manufactured home in the DFW area?'),
    ],
    prependNearby: {
      slug: 'fort-worth',
      name: 'Fort Worth',
      url: '/mobile-homes-fort-worth-tx',
    },
  },
}

export function metroPage(slug: string): MetroPage | undefined {
  return METROS[slug]
}

export function metroMetadata(slug: string): Metadata {
  const page = METROS[slug]
  const url = `https://www.texashomesdirect.com/mobile-homes-${slug}-tx`
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: 'Texas Homes Direct',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
    },
  }
}

export function metroFaqItems(slug: string, existing: { q: string; a: string }[]): BatchFaq[] {
  const page = METROS[slug]
  if (!page) return existing
  const kept = existing.map((item) =>
    page.replaceAnswer && item.q === page.replaceAnswer.q
      ? { q: item.q, a: page.replaceAnswer.a }
      : item,
  )
  return [...kept, ...page.extraFaq]
}

/** City population, not the county. Figures are the Census city estimates already stored on the fact. */
export function cityPopulationCaption(fact: CityFact): string {
  const seats = fact.county_seats.map((item) => `${item.county} (seat ${item.seat})`).join('; ')
  const population = fact.population_july_1_2025.toLocaleString('en-US')
  return `${seats}. ${fact.name} population ${population} (July 1, 2025, U.S. Census Bureau).`
}

export const LAND_POST_SLUG = 'how-to-put-a-mobile-home-on-your-land-in-texas'
export const LAND_POST_UPDATED = BATCH4_MODIFIED
export const LAND_POST_DESCRIPTION =
  'How a new manufactured home gets placed on land in Texas: the licensed-installer rule, who to ask about permits, and what to check first.'
export const LAND_ANSWER_FIRST =
  'Short answer: in Texas, a new manufactured home must be installed by a licensed installer who follows the manufacturer\'s installation instructions, under rules from the Texas Department of Housing and Community Affairs. Whether your land can hold the home, and what permits it needs, is decided by your city or county, so ask them before you buy. The steps below show the order things usually happen in.'

const blog = 'blog' as const

export const LAND_POST_FAQS: BatchFaq[] = [
  faq(
    'What is Texas law on making a pad for a trailer house?',
    'Texas regulates how a manufactured home is installed, and the pad and foundation are part of that. A new home must be installed by a licensed installer following the manufacturer\'s installation instructions, under rules from the Texas Department of Housing and Community Affairs. Whether your land can hold a home at all, and what permits it needs, comes from your city or county. This page does not state a county\'s rule or a cost.',
    [{ phrase: TDHCA, href: 'https://www.tdhca.texas.gov/', external: true }],
    { mode: blog },
  ),
  faq(
    'Who installs the home, and who reports it to the state?',
    'A licensed installer installs a new manufactured home. After the installation, the installer files a Notice of Installation with the Texas Department of Housing and Community Affairs. A retailer that sells new homes is responsible for the installation even when the work is subcontracted.',
    [{ phrase: TDHCA, href: 'https://www.tdhca.texas.gov/', external: true }],
    { mode: blog },
  ),
  faq(
    'Can I put a manufactured home on land I already own?',
    'Often yes, subject to your city or county rules and any deed restrictions on the land. Land you own, a lot you are still buying, and family land are all starting points. Check the specific tract first. See what to check on Texas land before a manufactured home.',
    [{ phrase: 'what to check on Texas land before a manufactured home', href: LAND_BLOG }],
    { mode: blog },
  ),
  faq(
    'Does Texas Homes Direct deliver to my land, and how is delivery priced?',
    'Texas Homes Direct delivers new manufactured homes to almost every city in Texas with its own crew. Delivery is priced per mile and quoted separately from the home\'s cash price. We do not publish a per-mile rate. Send us the property address and we will confirm the plan for that site. See how delivery is priced and the cities we serve.',
    [
      { phrase: 'how delivery is priced', href: DELIVERY_BLOG },
      { phrase: 'cities we serve', href: '/cities' },
    ],
    { mode: blog },
  ),
  faq(
    'Does the price of the home include the pad, well and septic?',
    'Not automatically. The cash price covers the home. Delivery and setup are quoted separately, and a utility figure is not final until a contractor has visited the land and bid the work. See what\'s included in setup.',
    [{ phrase: 'what\'s included in setup', href: '/whats-included-in-setup' }],
    { mode: blog },
  ),
  faq('Is there a free way to start?', `Yes. ${ANALYSIS}`, ANALYSIS_LINKS, { flagged: [ANALYSIS], mode: blog }),
]

const BANNED = [
  /Seguin/,
  /4580/,
  /FM 2438/,
  /78155/,
  /maps\.google/,
  /goo\.gl\/maps/,
  /day delivery/i,
  /J L Holdings/,
  /Online dealership/i,
  /\bTHD\b/,
  /1–2 day/,
  /1-2 day/,
]

function walk(value: unknown, out: string[]) {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((item) => walk(item, out))
  else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) walk(item, out)
  }
}

const scanned: string[] = []
walk(
  {
    CITIES_LEAD,
    CITIES_DESCRIPTION,
    CITIES_TITLE,
    CITIES_FAQS,
    BUYING_STEPS,
    METROS,
    LAND_ANSWER_FIRST,
    LAND_POST_DESCRIPTION,
    LAND_POST_FAQS,
  },
  scanned,
)
for (const text of scanned) {
  for (const pattern of BANNED) {
    if (pattern.test(text)) {
      throw new Error(`Batch 4 copy contains ${pattern}: ${text.slice(0, 180)}`)
    }
  }
}
