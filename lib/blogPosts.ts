import { blogBatch1Posts } from '@/lib/blogBatch1'
import { blogBatch2Posts } from '@/lib/blogBatch2'
import { ANALYSIS_CTA, CREDIT_DOWN, DELIVERY_ANSWER, LAND_DOWN } from '@/lib/flaggedCopy'
import {
  LAND_ANSWER_FIRST,
  LAND_POST_DESCRIPTION,
  LAND_POST_FAQS,
  LAND_POST_UPDATED,
} from '@/lib/seoBatch4'
import {
  BATCH5_MODIFIED,
  HUD_DESCRIPTION,
  HUD_FAQS,
  HUD_INTRO,
  HUD_TITLE,
  SITE_PREP_DESCRIPTION,
  SITE_PREP_FAQS,
  SITE_PREP_INTRO,
  SITE_PREP_SEO_TITLE,
  TITLE_RETIREMENT_DESCRIPTION,
  TITLE_RETIREMENT_FAQS,
  TITLE_RETIREMENT_INTRO,
  TITLE_RETIREMENT_TITLE,
} from '@/lib/seoBatch5'

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  author: string
  content: string
  faq?: { q: string; a: string; flagged?: string[]; html?: string }[]
  /** Absolute or site-relative image. When set, Article JSON-LD also gets url and dateModified. */
  image?: string
  /** ISO date shown as "Updated" and written to Article dateModified. */
  dateModified?: string
  /**
   * Document title before the layout's " | Texas Homes Direct" suffix, when
   * it should differ from the visible H1 (`title`).
   */
  seoTitle?: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-put-a-mobile-home-on-your-land-in-texas',
    title: 'How to Put a Mobile Home on Your Land in Texas',
    excerpt: LAND_POST_DESCRIPTION,
    date: '2025-03-12',
    dateModified: LAND_POST_UPDATED,
    readTime: '8 min',
    author: 'Justin',
    faq: LAND_POST_FAQS,
    content: `${LAND_ANSWER_FIRST}

Putting a manufactured home on your own land in Texas is one of the most rewarding investments a family can make — but it also comes with a process most buyers are never walked through. Here is exactly what to expect, in the order it happens.

## 1. Confirm Your Land Is Buildable
Before anything else, check three things with your county: (1) zoning allows a manufactured home, (2) the lot meets minimum acreage for a septic system, and (3) there are no deed restrictions that prohibit manufactured homes. Requirements vary from county to county, so call your county planning office and confirm the rules for your lot.

## 2. File the state's installation paperwork with the Manufactured Housing Division
Texas regulates manufactured home installation through the Manufactured Housing Division of the [Texas Department of Housing and Community Affairs](https://www.tdhca.texas.gov/). A new manufactured home must be installed by a licensed installer who follows the manufacturer's installation instructions. After the installation, the installer files a Notice of Installation (Form T) with the Division. After the sale, an application for a Statement of Ownership is filed with the Division. Ask your installer to confirm the Notice of Installation was filed. The Division charges a filing fee; check the current amount with the Division. Any city or county permit is separate and comes from the local office.

## 3. Pick Your Foundation Type
Two main options in Texas are pier and beam, or a concrete runner or monolithic slab. Which one fits the site, and what it costs, is bid after someone has seen the land. We do not publish foundation prices or a schedule here. If you want to retire the title under Texas Occupations Code Chapter 1201 and convert the home to real property, ask the Manufactured Housing Division and your lender what foundation and anchoring they require.

## 4. Get Utilities Hooked Up
Utility costs vary depending on where in Texas your land is located, and on whether water, sewer, and electric already reach the site. A well, a septic system, electric service, and any related permits are separate from the home. We do not publish utility prices here. A figure is not final until a contractor has visited the land and bid the work. See [site prep costs in Texas](/blog/site-prep-costs-texas-well-septic-electric).

## 5. Site Prep and Pad
Before the home arrives, the ground needs to be cleared, leveled, and a compacted pad built. What that work costs depends on the site, including whether trees have to be cleared. We do not publish pad or site-prep prices here. A contractor bids the work after visiting the property.

## 6. Delivery and Set
The home is delivered in one or two sections. A crew sets it on the foundation, mates the halves (for a double wide), and anchors it. Texas Homes Direct delivers new manufactured homes to almost every city in Texas with its own crew. Delivery is priced per mile and quoted separately from the home's cash price. We do not publish a per-mile rate. Send us the property address and we will confirm the plan for that site.

## 7. Final Inspection and Move-In
After the installer files the Notice of Installation, the Manufactured Housing Division of the Texas Department of Housing and Community Affairs may inspect the installation. Ask your city or county what local inspections or approvals, if any, apply to your property.

Understanding the full cost picture upfront — home, site prep, utilities, permits — is the key to a smooth project. At Texas Homes Direct, we walk every buyer through all of it before any decisions are made, so there are no surprises down the road.`,
  },
  {
    slug: 'what-is-sb-785-texas-mobile-home',
    title: TITLE_RETIREMENT_TITLE,
    excerpt: TITLE_RETIREMENT_DESCRIPTION,
    date: '2025-02-28',
    dateModified: BATCH5_MODIFIED,
    readTime: '6 min',
    author: 'Justin',
    faq: TITLE_RETIREMENT_FAQS,
    content: `${TITLE_RETIREMENT_INTRO}

If you own land and you are buying a manufactured home in Texas, title retirement under Texas Occupations Code Chapter 1201 is one of the most important things you should understand before you sign anything. Here is a plain-language explanation of what it is, what it does, and what questions to ask your lender and dealer about whether it applies to your situation.

## The Quick Version
Texas Occupations Code Chapter 1201 allows a manufactured home in Texas to be officially converted from **personal property** (titled similarly to a vehicle) to **real property** (treated like a traditional house with land) when it is permanently affixed to land you own. Once that conversion happens, your home is generally treated by the tax assessor, lenders, and insurance companies the same as any site-built house.

## What Changes After Conversion
Before Chapter 1201 conversion, manufactured homes are typically financed as **chattel loans** — personal property loans secured by the home itself. These are offered through specialized manufactured home lenders and have their own terms, rates, and requirements.

After Chapter 1201 conversion (called "title retirement" or "Statement of Ownership Election"), the home may be eligible to be financed as **real property**. That can open access to different loan programs, including:
- Conventional mortgage programs (Fannie Mae MH Advantage, Freddie Mac CHOICEHome)
- FHA Title II programs
- VA loans for eligible veterans
- USDA Rural Development loans for qualifying rural properties
- Longer loan terms in some cases

Each loan type has its own credit requirements, down payment terms, rates, and timelines. Your lender is the right resource for current rate comparisons specific to your financial profile.

## What You Need to Qualify for Chapter 1201 Conversion
1. You (or a co-owner) must own the land.
2. The home must be permanently installed with axles and wheels removed.
3. You file an application for a **Statement of Ownership** with the Manufactured Housing Division of the Texas Department of Housing and Community Affairs, electing real property treatment.
4. You record a certified copy of the **Statement of Ownership** in your county's real property records.
5. If there is an existing lender on the home, they must agree to the conversion.

## How to Actually Do It
- **Step 1:** Confirm the land is in your name (or your trust's name).
- **Step 2:** Make sure the home is properly installed under the state's installation rules.
- **Step 3:** File TDHCA Form 1023 (Application for Statement of Ownership) electing real property treatment.
- **Step 4:** Record a certified copy of the Statement of Ownership with your county clerk.
- **Step 5:** Update your insurance from a "manufactured home" policy to a homeowner's HO-7 policy.

The whole process takes 2–6 weeks and costs around $55–$150 in filing fees. A real estate attorney can handle it for $300–$700 if you prefer not to file paperwork yourself.

## One Important Consideration
Chapter 1201 conversion works in both directions. If you ever want to sell the home separately from the land, or move the home, you would need to reverse the election. Some lenders will not write a chattel loan on a home that has already been converted. Talk to your dealer and lender before electing real property treatment if there is any chance you may want to relocate the home later.

## Is This Right for You?
That depends on your land ownership, credit profile, timeline, and long-term plans. There is no single answer that fits every buyer. The best approach is to discuss it with your lender and dealer at the same time you are evaluating financing options — not after you have already committed to a loan type.

At Texas Homes Direct, we work with lenders across all of these programs and can help you understand which financing paths are available to you based on your specific situation.`,
  },
  {
    slug: 'hud-vs-state-certified-texas',
    title: HUD_TITLE,
    excerpt: HUD_DESCRIPTION,
    date: '2025-02-14',
    dateModified: BATCH5_MODIFIED,
    readTime: '5 min',
    author: 'Justin',
    faq: HUD_FAQS,
    content: `${HUD_INTRO}

Walk into any Texas manufactured home lot and you will hear two terms: "HUD-certified" and "state-certified." They are not the same thing, and understanding the difference will determine whether you can get a loan, how much insurance costs, and whether the home meets current installation requirements. Here is the clear version.

## What HUD Certification Actually Means
In 1976, the federal government created the HUD Manufactured Home Construction and Safety Standards — the build rules every manufactured home in America has had to meet ever since. Every home built to those standards gets a small **red metallic label** (called a "HUD tag" or "HUD label") attached to the rear exterior of each section. Single-wides have one. Double-wides have two.

If a home has the HUD label, it is HUD-certified. That label confirms the home was inspected at the factory by a HUD-approved third-party agency and meets federal standards for structure, plumbing, electrical, fire safety, and energy efficiency.

## Pre-HUD Homes (Pre-June 15, 1976)
Anything built before June 15, 1976 is what the industry calls a **"pre-HUD" home**. These homes:
- Have no HUD label (the program did not exist yet)
- Are not eligible for financing through virtually any traditional manufactured home lender
- Cannot be moved into most modern TX parks
- Have limited insurance options through standard carriers
- May still be lived in if already installed, but cannot be relocated to new land in most counties

Understanding what you are buying before making any commitments is important with older homes. If traditional financing or relocating the home matters to you, verify the HUD certification status first.

## "State Certified" — What That Really Means in Texas
Some dealers use "Texas state certified" to mean the home has a current Statement of Ownership on file with the Manufactured Housing Division of the Texas Department of Housing and Community Affairs. That is not the same as construction certification. In Texas:
- **The Manufactured Housing Division of the Texas Department of Housing and Community Affairs handles ownership records and installation.**
- **HUD handles construction standards** (federal building code compliance).

A home can be in good standing with the TDHCA Manufactured Housing Division (titled, registered, properly installed) but still be a pre-HUD home that does not qualify for traditional financing. Always ask two separate questions: (1) does it have the HUD label, and (2) is the Statement of Ownership current and clear?

## Why It Matters for Financing
Almost every lender writing manufactured home loans today — including all major chattel lenders and government-backed programs (FHA, VA, USDA) — requires the home to be HUD-certified. No HUD label generally means no loan program access. Cash purchases are still possible, but financing options are very limited.

## What to Check Before You Buy
1. **Find the HUD label** — small red metal plate, rear exterior. Take a photo. If a section is missing its label, the home needs a HUD label verification letter from IBTS (cost: about $100, takes a few weeks).
2. **Pull the data plate** — usually inside a kitchen cabinet or near the electrical panel. Confirms build year, wind zone, thermal zone, and serial number.
3. **Verify the Statement of Ownership** — your dealer or a TX real estate attorney can pull this for you. Confirm there are no outstanding liens.
4. **Match the serial numbers** — HUD label, data plate, and ownership record should all reference the same VIN/serial.

At Texas Homes Direct, every home in our inventory is HUD-certified, fully documented, and title-clear before it is offered for sale. We pull this paperwork before you do.`,
  },
  {
    slug: 'how-to-finance-mobile-home-on-family-land-texas',
    title: 'How to Finance a Mobile Home on Family Land in Texas',
    excerpt:
      'Land-in-lieu, chattel, Chapter 1201 conversion — a plain-language overview of the financing programs available to Texas families.',
    date: '2025-01-30',
    readTime: '9 min',
    author: 'Justin',
    content: `One of the most common situations we see: a Texas family already owns land — maybe inherited, or purchased as raw acreage — and now they want to put a manufactured home on it. Owning land opens the door to a wider range of financing options than most buyers realize. This is a plain-language overview of each program, what it requires, and who it is generally designed for. Your lender is always the right source for current rates and terms specific to your profile.

## Option 1: Chattel Loan (Personal Property)
The home is financed as personal property, secured by the home itself. Your land remains separate. Major lenders in Texas offering chattel loans include 21st Mortgage, Vanderbilt, Triad, and Cascade.

**How it works:** The lender finances the home independently of the land. Titles are handled similarly to a vehicle title until the loan is paid off or the home is converted to real property.

**Typical requirements:** Credit scores from the mid-500s are considered by some lenders. Down payment requirements vary by lender and profile. Terms typically range from 15–23 years.

**What to know:** Chattel loans are often the fastest path to approval and the most accessible for buyers with newer credit or lower down payments. Rates and terms vary by lender, so it is worth asking multiple lenders for quotes.

## Option 2: Land-in-Lieu (Land as Down Payment)
You pledge your land's equity in place of a cash down payment. Offered by several major chattel lenders including 21st Mortgage and Vanderbilt.

**How it works:** The lender appraises your land. Your equity is counted toward the down payment requirement (typically 15–20%). The land becomes collateral alongside the home for the duration of the loan.

**Typical requirements:** You must own the land outright or have sufficient equity. The home and land must be in an acceptable area per lender guidelines.

**What to know:** This program is commonly used by buyers who have land equity but limited cash on hand. Because the land becomes collateral, understanding the full terms before committing is important.

## Option 3: Real Property Mortgage
When a manufactured home is permanently affixed to land you own and the title is retired under Texas Occupations Code Chapter 1201, the home may be eligible for real property financing — the same mortgage programs used for site-built homes.

**Programs available:** FHA Title II, Fannie Mae MH Advantage, Freddie Mac CHOICEHome, VA loans (for eligible veterans), and USDA Rural Development (for qualifying rural properties and income levels).

**Typical requirements:** Credit scores of 620 or higher are generally required. A permanent foundation and Chapter 1201 title conversion are necessary. Closing timelines are typically 45–90 days.

**What to know:** Real property mortgages come with different rate structures, term lengths, and underwriting requirements than chattel loans. Each program under this category has its own eligibility criteria. A lender who works with manufactured home real property loans can walk you through which programs you qualify for.

## Option 4: Texas Veterans Land Board (Eligible Veterans Only)
The Texas Veterans Land Board (VLB) offers Home Improvement Loans and Land Loans with below-market rates for eligible Texas veterans.

**Programs available:** VLB Home Loan, VLB Land Loan, VLB Home Improvement Loan. May be combined with VA benefits.

**Typical requirements:** Texas residency and qualifying veteran or active duty status. Specific loan limits apply. Timelines can run 60–120 days.

**What to know:** If you or your spouse is an eligible Texas veteran, the VLB programs are designed specifically for you and are worth reviewing alongside other options. VLB loans have different eligibility rules than federal VA loans, so confirm your qualifying status directly with the VLB.

## Option 5: USDA Rural Development
For buyers in USDA-eligible rural areas whose household income falls within USDA limits, the Section 502 Guaranteed or Direct loan programs may offer zero-down financing.

**Programs available:** Section 502 Guaranteed Loan (through an approved private lender), Section 502 Direct Loan (through USDA directly for very low to low income).

**Typical requirements:** Property must be in a USDA-eligible rural area (most of rural Texas outside major metros qualifies). Household income must be within county limits. The home must meet HUD and USDA property standards.

**What to know:** USDA loans have specific property and income requirements. Check your area's eligibility at the USDA's online map and confirm income limits for your county before applying.

## What Lenders Look At Across All Programs
Regardless of which loan type you pursue, lenders will generally evaluate:
- **Credit score and history**
- **Debt-to-income ratio** (under 45% is typical)
- **Land ownership documentation** (deed, current tax statement)
- **Home age and HUD certification** (most programs require post-1976 HUD-certified homes)
- **Foundation type** (permanent foundation required for real property programs)
- **Insurance** (must be in place at or before closing)

## Working Through Your Options
Every buyer's situation is different — credit profile, land equity, timeline, long-term plans, and veteran status all factor into which programs are available and what the terms will look like. The best approach is to discuss all of these programs with a lender who specializes in manufactured home financing before committing to any path.

At Texas Homes Direct, we work with the top manufactured home lenders in Texas and have access to competitive financing across all of these programs. We are not paid to steer you toward any single loan type — our goal is to match you with the program that fits your situation. Call us at (830) 381-1309 and we will walk you through every option you qualify for.`,
    faq: [
      {
        q: 'Can I finance a manufactured home on family land in Texas?',
        a: `Yes. Several loan paths can work when the home will sit on land the family already owns. The article above walks through chattel, land-in-lieu, real-property mortgages, and other programs. ${LAND_DOWN} Call (830) 381-1309 and Texas Homes Direct will help you sort through the options that fit your situation.`,
        flagged: [LAND_DOWN],
      },
      {
        q: 'What down payment should I expect?',
        a: `${CREDIT_DOWN} The right figure still depends on the program and the file. Start it on the free mortgage analysis page.`,
        flagged: [CREDIT_DOWN],
      },
      {
        q: 'Does the free mortgage analysis pull my credit?',
        a: `No. The mortgage analysis does not pull your credit. ${ANALYSIS_CTA.replace('Start it', 'You can start it')}`,
      },
      {
        q: 'How is delivery priced, and how long does setup take in Texas?',
        a: DELIVERY_ANSWER,
      },
    ],
  },
  {
    slug: 'site-prep-costs-texas-well-septic-electric',
    title: 'Site Prep Costs in Texas: Well, Septic, and Electric Explained',
    seoTitle: SITE_PREP_SEO_TITLE,
    excerpt: SITE_PREP_DESCRIPTION,
    date: '2025-01-15',
    dateModified: BATCH5_MODIFIED,
    readTime: '7 min',
    author: 'Justin',
    faq: SITE_PREP_FAQS,
    content: `${SITE_PREP_INTRO}

If you are putting a manufactured home on raw Texas land, the home itself is rarely your biggest cost surprise. The three items that vary the most — and that can have the biggest impact on your total budget — are well drilling, septic installation, and electric service. Here are realistic cost ranges from recent Texas installs, broken down by region.

## Well Drilling
Texas well costs depend on how deep the water table is in your area, and that changes dramatically across the state.

**East Texas (Tyler, Lufkin, Beaumont):** $7,000–$12,000. Shallow water table, often 80–150 feet. Easier drilling.

**Central Texas (Austin, Waco, Hill Country):** $10,000–$18,000. Limestone aquifers, medium depth (150–400 feet). Drilling through rock takes longer.

**South Texas (San Antonio south to the Valley):** $9,000–$15,000. Carrizo and Gulf Coast aquifers, moderate depth.

**West Texas (Midland, Lubbock, El Paso):** $14,000–$25,000+. Deep water tables (400–800+ feet), low yield in some areas.

**North Texas (DFW area):** $10,000–$16,000. Trinity aquifer, medium depth.

**Other costs that come with the well:** Pressure tank ($800–$1,500), well house / pump house ($1,500–$3,500), water filtration if minerals are heavy ($1,200–$4,000), permit and inspection ($150–$500).

Pull a **drilling log report** for your county before getting quotes. Most TX counties publish them through the Texas Water Development Board.

## Septic Systems
Texas counties have specific requirements depending on your location, lot size, and soil conditions. Two main types:

### Conventional Gravity Septic
- Cost: $5,500–$9,000 installed.
- Requirements: typically need 0.5+ acres, percolation test must pass, soil must drain.
- Common in: many older subdivisions, some rural counties with sandy soil (East Texas).
- Lifespan: 25–40 years with good maintenance.

### Aerobic Treatment Unit (ATU) Septic
- Cost: $10,000–$18,000 installed.
- Requirements: required in most rural Texas counties for new installs, in counties with clay soil, smaller lots, or near water bodies.
- Lifespan: 20–30 years, requires quarterly maintenance contract (~$300/year).

**Which type you'll need depends on your county, lot size, and soil.** Requirements vary quite a bit across Texas — check with your county environmental office for current requirements before you budget for one over the other.

**Permits:** Texas Commission on Environmental Quality (TCEQ) handles the rules, but local Authorized Agents (usually your county environmental office) issue the permit. Cost: $300–$700.

Use a licensed installer (TCEQ Site Evaluator + Installer II at minimum). Permits cannot close without a licensed installer, and the home will not pass final inspection.

## Electric Service
Costs vary widely based on how close existing utility lines are to your property.

**Best case (utility pole at the property line):** $1,800–$3,500. Meter pole, service panel, and the utility's connection fee.

**Mid case (need to extend 100–300 feet):** $3,500–$8,000. Utility company runs new line, typically charged per pole and per foot.

**Longer extension (500+ feet of new line):** $10,000–$30,000+. Always call the utility before buying land to get a written line extension quote.

**Other costs:** Service panel ($1,200–$2,500), meter pole ($500–$1,000), underground vs overhead trenching ($800–$3,000), inspection fees ($150–$400).

Most rural Texas is served by electric co-ops (Pedernales, Bluebonnet, GVEC, CoServ, etc.). Their connection policies differ from investor-owned utilities like Oncor or CenterPoint. Check the co-op's published line-extension policy for your area.

## Realistic Total Site Prep Budgets
For raw Texas land needing well, septic, and electric:
- **East TX, easy access:** $18,000–$28,000 total
- **Central / South TX, average conditions:** $28,000–$45,000 total
- **West TX, remote, deep well:** $45,000–$75,000+ total

If you are budgeting for a $75,000 home on raw land, plan for a total project cost of $100,000–$140,000 depending on your location and conditions. Having this number before you commit to a home is essential for accurate financing and budgeting.

The single most useful step: get written quotes from a well driller, a septic installer, and the local electric utility before finalizing your home purchase. At Texas Homes Direct, we help our buyers put together the full cost picture upfront so the numbers are clear from the start.`,
  },
  ...blogBatch1Posts,
  ...blogBatch2Posts,
]
