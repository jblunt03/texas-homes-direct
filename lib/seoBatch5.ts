/**
 * SEO batch 5 preview copy (Dec 3, 2026 specs).
 * FAQPage JSON-LD uses the plain `a` text. `html` is the same words with
 * links. Justin approved this copy on 2026-12-03. BATCH5_MODIFIED is the
 * preview date for "Updated", Article/WebPage dateModified, and the new
 * page's sitemap lastModified. Replace it with the go-live date before any
 * production merge. Visible date and schema date stay the same value.
 */
import { escapeHtml } from '@/lib/flaggedCopy'

export const BATCH5_MODIFIED = '2026-12-03'

export const SINGLE_DOUBLE_PATH = '/single-wide-and-double-wide-mobile-homes-texas'

/** Confirmed product fact. Same sentence on the three city FAQs. */
export const USED_HOME_ANSWER =
  'Texas Homes Direct sells new single-wide and double-wide manufactured homes. We do not sell used homes.'

export const SITE_PREP_SEO_TITLE = 'Site Prep in Texas: Well, Septic and Electric'
export const SITE_PREP_DESCRIPTION =
  'What raw Texas land needs before a manufactured home arrives: water, septic and electric, who permits each, and why to get written quotes first.'
export const SITE_PREP_INTRO =
  'Raw Texas land needs three things before a manufactured home can be set: water, a septic system and electric service. Each depends on your county, soil and distance to the nearest utility line, so none has one fixed price. Get written quotes from a well driller, a septic installer and your electric provider before you buy the home.'

export const HUD_TITLE = 'HUD Label vs State Certified Homes in Texas'
export const HUD_DESCRIPTION =
  'A HUD label shows a manufactured home was built to the federal HUD Code; "state certified" is a different question. What to check on the label and paperwork.'
export const HUD_INTRO =
  'A red HUD label on each section shows a manufactured home was built to the federal HUD Code, in effect since June 15, 1976. "State certified" is not a construction standard; some sellers use it to mean the ownership record is in order. Before you buy, ask whether every section has the label and whether the ownership record is current.'

export const TITLE_RETIREMENT_TITLE = 'Title Retirement for Texas Manufactured Homes'
export const TITLE_RETIREMENT_DESCRIPTION =
  'How a Texas manufactured home can be converted from personal property to real property under Occupations Code Chapter 1201: who qualifies and the filing steps.'
export const TITLE_RETIREMENT_INTRO =
  'In Texas, a manufactured home is personal property unless its owner elects real property status under Occupations Code Chapter 1201. The election applies to a home permanently attached to land you own. It is filed with the [Texas Department of Housing and Community Affairs](https://www.tdhca.texas.gov/) and is complete only when recorded with your county. Talk to your lender first.'

export const LAND_CHECK_TITLE = 'Check Texas Land Before a Manufactured Home'

export const MV_TITLE = 'Mobile Home vs Manufactured Home: The Difference'
export const MV_DESCRIPTION =
  'Mobile home or manufactured home? The legal line is June 15, 1976, when the federal HUD Code began. What changed, and what to check in Texas.'

export const LAND_HOME_DESCRIPTION =
  'Land and home packages in Texas: a new manufactured home and its lot sold together. See what is available and start with a free mortgage analysis.'

export const SINGLE_DOUBLE_TITLE = 'New Single-Wide & Double-Wide Homes in Texas | Texas Homes Direct'
export const SINGLE_DOUBLE_DESCRIPTION =
  'New single-wide and double-wide manufactured homes, delivered to almost every city in Texas. Why buy new, how the sizes compare, and how to start.'
export const SINGLE_DOUBLE_H1 = 'New Single-Wide and Double-Wide Manufactured Homes in Texas'
export const SINGLE_DOUBLE_CRUMB = 'Single-Wide & Double-Wide Homes'
export const SINGLE_DOUBLE_LEAD =
  'Texas Homes Direct sells new single-wide and double-wide manufactured homes and delivers them to almost every city in Texas with its own crew. A single-wide ships as one section. A double-wide ships as two sections joined on your property. Browse both below, then start with a free mortgage analysis that does not pull your credit.'

export const SINGLE_WIDE_LABEL = 'Single-wide.'
export const SINGLE_WIDE_BODY =
  'One section, delivered whole. It needs a clear path onto your property for one long section, and it suits a smaller footprint.'
export const DOUBLE_WIDE_LABEL = 'Double-wide.'
export const DOUBLE_WIDE_BODY =
  'Two sections, joined and finished on your property. It offers more total square footage than a single-wide.'

export const DELIVERY_STATEWIDE =
  'Texas Homes Direct delivers new manufactured homes to almost every city in Texas with its own crew. Delivery is priced per mile. We do not publish a per-mile rate. Send us the property address and we will confirm the plan for that site.'

export const READY_LINE = 'Start with the free mortgage analysis. It does not pull your credit.'

export const WHY_NEW_LEAD =
  'Every home Texas Homes Direct sells is new and built to the current HUD Code. We sell new single-wide and double-wide manufactured homes. We do not sell used homes.'

export const MODULAR_LEAD =
  'A manufactured home is built in a factory to the federal HUD Code. In Texas, manufactured homes are regulated by the Texas Department of Housing and Community Affairs. A modular home is also built in sections off-site, but it is built to the same building codes as a site-built house and is regulated in Texas by the Texas Department of Licensing and Regulation. They are different kinds of homes with different rules.'
export const MODULAR_CLOSE =
  'Texas Homes Direct sells manufactured homes: new single-wides and new double-wides. We do not sell modular homes.'

export type CopyPart = { text: string; href?: string }

export const CHOOSE_FOLLOW: CopyPart[] = [
  {
    text: 'Both are new manufactured homes built to the current HUD Code, and both carry a HUD label on each section. Which one fits comes down to the people who will live there, the living space you want, and what your site allows. For the legal definition, the label count and the wind-zone rule, read our guide to ',
  },
  {
    text: 'single-wide vs. double-wide manufactured homes in Texas',
    href: '/blog/single-wide-vs-double-wide-texas',
  },
  { text: '.' },
]

export const DELIVERY_FOLLOW: CopyPart[] = [
  {
    text: 'A single-wide arrives as one section and needs a clear route onto the property. A double-wide arrives as two sections that are joined and finished on site. Either way, the cash price covers the home; delivery and setup are quoted separately. See ',
  },
  { text: 'how delivery is priced', href: '/blog/how-manufactured-home-delivery-is-priced-in-texas' },
  { text: ', ' },
  { text: "what's included in setup", href: '/whats-included-in-setup' },
  { text: ' and ' },
  { text: 'how pricing works', href: '/how-pricing-works' },
  { text: ', or check the ' },
  { text: 'cities we serve', href: '/cities' },
  { text: '.' },
]

export const WHY_NEW_FOLLOW: CopyPart[] = [
  {
    text: 'A new home arrives with the HUD label on each section and a clean ownership record from the start. With a used home from someone else, you have to confirm all of that yourself: the label on every section, the data plate, and whether the state\'s ownership record is current and free of liens. Our guide to ',
  },
  { text: 'HUD vs state certified homes in Texas', href: '/blog/hud-vs-state-certified-texas' },
  { text: ' walks through what to check, and ' },
  { text: 'mobile home vs. manufactured home', href: '/manufactured-vs-mobile-home' },
  { text: ' explains why the build date matters.' },
]

export type BatchFaq = { q: string; a: string; html?: string }

type LinkFix = { phrase: string; href: string; linked?: string }

function answerHtml(plain: string, links: LinkFix[] | undefined, mode: 'blog' | 'explainer'): string {
  let html = escapeHtml(plain)
  const ordered = [...(links ?? [])].sort((a, b) => b.phrase.length - a.phrase.length)
  for (const link of ordered) {
    const escaped = escapeHtml(link.phrase)
    if (!html.includes(escaped)) throw new Error(`Link phrase missing from answer: ${link.phrase}`)
    const linked = link.linked ?? link.phrase
    const at = link.phrase.indexOf(linked)
    if (at < 0) throw new Error(`Linked text is not in the phrase: ${linked}`)
    const open =
      mode === 'blog'
        ? `<a class="text-gold-700 font-semibold" href="${link.href}">`
        : `<a href="${link.href}" style="color:var(--color-primary);font-weight:500">`
    const before = escapeHtml(link.phrase.slice(0, at))
    const after = escapeHtml(link.phrase.slice(at + linked.length))
    html = html.replace(escaped, `${before}${open}${escapeHtml(linked)}</a>${after}`)
  }
  const phone = escapeHtml('(830) 381-1309')
  const phoneOpen =
    mode === 'blog'
      ? '<a class="text-gold-700 font-semibold" href="tel:+18303811309">'
      : '<a href="tel:+18303811309" style="color:var(--color-primary);font-weight:500">'
  return html.replace(phone, `${phoneOpen}${phone}</a>`)
}

function faq(q: string, a: string, links?: LinkFix[], mode: 'blog' | 'explainer' = 'blog'): BatchFaq {
  const needsHtml = (links && links.length > 0) || a.includes('(830) 381-1309')
  return { q, a, html: needsHtml ? answerHtml(a, links, mode) : undefined }
}

const blog = 'blog' as const
const explainer = 'explainer' as const

export const SITE_PREP_FAQS: BatchFaq[] = [
  faq(
    'What site work does raw land need before a manufactured home is delivered?',
    'Usually water (a well or a connection), a septic system or sewer connection, and electric service, plus clearing and a level pad. Which ones apply depends on the lot. Our guide to putting a mobile home on your land in Texas shows the order things usually happen in.',
    [
      {
        phrase: 'putting a mobile home on your land in Texas',
        href: '/blog/how-to-put-a-mobile-home-on-your-land-in-texas',
      },
    ],
    blog,
  ),
  faq(
    'Who permits a septic system in Texas?',
    'The Texas Commission on Environmental Quality sets the rules, and a local authorized agent, usually the county environmental office, issues the permit. Check with your county before you decide which type of system you will need.',
  ),
  faq(
    "Why doesn't this page give one price for a well, septic or electric?",
    'Because the cost depends on the site: how deep the water is, what the soil allows, and how far the nearest utility line is. A figure is not final until a contractor has visited the land and bid the work. We do not publish utility prices.',
  ),
  faq(
    'Does the price of the home include the well, septic and electric?',
    "Not automatically. The cash price covers the home. Delivery and setup are quoted separately, and the utility work is bid by contractors after they see the land. See what's included in setup.",
    [{ phrase: "what's included in setup", href: '/whats-included-in-setup' }],
    blog,
  ),
  faq(
    'What should I do before I buy the home?',
    'Get written quotes from a well driller, a septic installer and your local electric provider. Then send us the property address and we will confirm the delivery plan for that site. Texas Homes Direct delivers new manufactured homes to almost every city in Texas with its own crew.',
  ),
]

export const HUD_FAQS: BatchFaq[] = [
  faq(
    'What does the HUD label on a manufactured home mean?',
    'It is a small red metal label on the rear exterior of each section. It shows the home was built to the federal HUD Manufactured Home Construction and Safety Standards. A single-wide has one label and a double-wide has two.',
  ),
  faq(
    'Is "state certified" the same as HUD certified?',
    'No. The HUD label is about how the home was built. "State certified" is not a building standard. Some sellers use the phrase to mean the home has a current Statement of Ownership on file with the state. A home can have a clean ownership record and still have been built before the HUD Code.',
  ),
  faq(
    'What is a pre-HUD home?',
    'A home built before June 15, 1976, with no HUD label. Financing for these homes is very limited, they are hard to move to new land, and insurance options are narrower, so verify the label before you commit to an older home.',
  ),
  faq(
    'What should I check before buying a manufactured home in Texas?',
    'Find the HUD label on every section and take a photo. Find the data plate, usually inside a kitchen cabinet or near the electrical panel. Confirm the Statement of Ownership is current and shows no outstanding liens. Make sure the serial numbers on the label, the data plate and the ownership record match.',
  ),
  faq(
    'Does Texas Homes Direct sell homes with a HUD label?',
    'Every home Texas Homes Direct sells is new and built to the current HUD Code. We do not carry pre-1976 mobile homes.',
  ),
]

export const TITLE_RETIREMENT_FAQS: BatchFaq[] = [
  faq(
    'What is title retirement for a manufactured home in Texas?',
    'It is the common name for electing to treat a manufactured home as real property instead of personal property under Texas Occupations Code Chapter 1201. Once it is done, tax offices, lenders and insurers generally treat the home like a house on land.',
  ),
  faq(
    'Who can convert a manufactured home to real property?',
    'The owner of the land the home is permanently attached to. If there is a lender on the home, the lender has to agree. Your lender and your retailer can tell you what applies to your situation before you file anything.',
  ),
  faq(
    'Where is the election filed?',
    'With the Manufactured Housing Division of the Texas Department of Housing and Community Affairs, using its application for a Statement of Ownership. The conversion is not complete until a certified copy is recorded in the real property records of the county where the home sits.',
  ),
  faq(
    'Can the election be reversed?',
    'Yes, it works in both directions, but you would have to reverse it to sell the home separately from the land or to move it. Some lenders will not write a chattel loan on a home that has already been converted, so ask before you elect if you might want to move the home later.',
  ),
  faq(
    'How does title retirement affect financing?',
    "It can make the home eligible for real-property loan programs instead of a chattel loan. Each lender sets its own credit, down payment and rate terms, so ask your lender which program applies to you before you elect. Texas Homes Direct's free mortgage analysis does not pull your credit; start it on the free mortgage analysis page, or call (830) 381-1309.",
    [{ phrase: 'free mortgage analysis page', href: '/calculator', linked: 'free mortgage analysis' }],
    blog,
  ),
]

export const SINGLE_DOUBLE_FAQS: BatchFaq[] = [
  faq(
    'Does Texas Homes Direct sell single-wide and double-wide homes?',
    'Yes. Texas Homes Direct sells new single-wide and double-wide manufactured homes and delivers to almost every city in Texas with its own crew. You can browse single-wides and double-wides.',
    [
      { phrase: 'single-wides', href: '/browse?type=single' },
      { phrase: 'double-wides', href: '/browse?type=double' },
    ],
    explainer,
  ),
  faq(
    'Should I buy a new or a used manufactured home?',
    'A new home is built to the current HUD Code, carries a HUD label on each section and has a clean ownership record from the start. With any used home you have to verify the label on every section, the data plate and the ownership record yourself. Texas Homes Direct sells new homes. See HUD vs state certified homes in Texas for what to check.',
    [{ phrase: 'HUD vs state certified homes in Texas', href: '/blog/hud-vs-state-certified-texas' }],
    explainer,
  ),
  faq(
    'Does Texas Homes Direct sell used homes?',
    'No. Texas Homes Direct sells new single-wide and double-wide manufactured homes. We do not sell used homes.',
    undefined,
    explainer,
  ),
  faq(
    'What is the difference between a manufactured home and a modular home in Texas?',
    'A manufactured home is built in a factory to the federal HUD Code and is regulated in Texas by the Texas Department of Housing and Community Affairs. A modular home is built in sections off-site to the same building codes as a site-built house and is regulated in Texas by the Texas Department of Licensing and Regulation. Texas Homes Direct sells manufactured homes and does not sell modular homes.',
    undefined,
    explainer,
  ),
  faq(
    'Is a single-wide or a double-wide easier to place on my land?',
    'A single-wide arrives as one section, so it needs a clear route onto the property for one long section. A double-wide arrives as two sections that are joined and finished on site. Whether your land can hold either one comes from your city or county, so check first. Send us the property address and we will confirm the delivery plan for that site. See what to check on Texas land before a manufactured home.',
    [
      {
        phrase: 'what to check on Texas land before a manufactured home',
        href: '/blog/what-to-check-on-texas-land-before-a-manufactured-home',
      },
    ],
    explainer,
  ),
  faq(
    'How do I get started?',
    'Start with the free mortgage analysis. It does not pull your credit. Start it on the free mortgage analysis page, or call (830) 381-1309. To ask about delivery to your property, use our contact page.',
    [
      { phrase: 'free mortgage analysis page', href: '/calculator', linked: 'free mortgage analysis' },
      { phrase: 'contact page', href: '/contact' },
    ],
    explainer,
  ),
]

const BANNED = [
  /\$/,
  /Seguin/,
  /4580/,
  /FM 2438/,
  /78155/,
  /J L Holdings/,
  /triple/i,
  /pre-owned/i,
  /SB 785/,
  /\bTHD\b/,
  /\b(weeks|days)\b/i,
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
    SITE_PREP_SEO_TITLE,
    SITE_PREP_DESCRIPTION,
    SITE_PREP_INTRO,
    SITE_PREP_FAQS,
    HUD_TITLE,
    HUD_DESCRIPTION,
    HUD_INTRO,
    HUD_FAQS,
    TITLE_RETIREMENT_TITLE,
    TITLE_RETIREMENT_DESCRIPTION,
    TITLE_RETIREMENT_INTRO,
    TITLE_RETIREMENT_FAQS,
    LAND_CHECK_TITLE,
    MV_TITLE,
    MV_DESCRIPTION,
    LAND_HOME_DESCRIPTION,
    SINGLE_DOUBLE_TITLE,
    SINGLE_DOUBLE_DESCRIPTION,
    SINGLE_DOUBLE_H1,
    SINGLE_DOUBLE_LEAD,
    SINGLE_WIDE_LABEL,
    SINGLE_WIDE_BODY,
    DOUBLE_WIDE_LABEL,
    DOUBLE_WIDE_BODY,
    CHOOSE_FOLLOW,
    DELIVERY_STATEWIDE,
    DELIVERY_FOLLOW,
    WHY_NEW_LEAD,
    WHY_NEW_FOLLOW,
    MODULAR_LEAD,
    MODULAR_CLOSE,
    READY_LINE,
    SINGLE_DOUBLE_FAQS,
    USED_HOME_ANSWER,
  },
  scanned,
)
for (const text of scanned) {
  for (const pattern of BANNED) {
    if (pattern.test(text)) throw new Error(`Batch 5 copy contains ${pattern}: ${text.slice(0, 180)}`)
  }
}

function words(value: string): number {
  return value.trim().split(/\s+/).length
}
for (const [label, text, lo, hi] of [
  ['site-prep intro', SITE_PREP_INTRO, 40, 60],
  ['HUD intro', HUD_INTRO, 40, 60],
  ['title-retirement intro', TITLE_RETIREMENT_INTRO.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), 40, 60],
  ['single/double lead', SINGLE_DOUBLE_LEAD, 40, 60],
] as const) {
  const count = words(text)
  if (count < lo || count > hi) throw new Error(`${label} is ${count} words`)
}

for (const field of [SINGLE_DOUBLE_TITLE, SINGLE_DOUBLE_H1, SINGLE_DOUBLE_DESCRIPTION]) {
  if (/\bvs\.?\b/i.test(field) || /difference/i.test(field)) {
    throw new Error(`single/double title, H1, or meta contains vs or difference: ${field}`)
  }
}

const BRAND = ' | Texas Homes Direct'
for (const [label, full] of [
  ['site-prep', `${SITE_PREP_SEO_TITLE}${BRAND}`],
  ['HUD', `${HUD_TITLE}${BRAND}`],
  ['title retirement', `${TITLE_RETIREMENT_TITLE}${BRAND}`],
  ['land check', `${LAND_CHECK_TITLE}${BRAND}`],
  ['mobile vs manufactured', `${MV_TITLE}${BRAND}`],
  ['single/double', SINGLE_DOUBLE_TITLE],
] as const) {
  if (full.length < 63 || full.length > 70) throw new Error(`${label} title is ${full.length} characters: ${full}`)
}
for (const [label, meta] of [
  ['site-prep', SITE_PREP_DESCRIPTION],
  ['HUD', HUD_DESCRIPTION],
  ['title retirement', TITLE_RETIREMENT_DESCRIPTION],
  ['mobile vs manufactured', MV_DESCRIPTION],
  ['land-home', LAND_HOME_DESCRIPTION],
  ['single/double', SINGLE_DOUBLE_DESCRIPTION],
] as const) {
  if (meta.length > 160) throw new Error(`${label} meta is ${meta.length} characters`)
}
