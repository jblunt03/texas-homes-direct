# Texas Homes Direct — Working Notes

This file governs how Claude Code should work in this repo, specifically for
the "Cities We Serve" SEO city-page system (`/cities` hub +
`/mobile-homes-[slug]-tx` pages). Read this before touching anything under
`lib/cityContent.ts`, `lib/cities.ts`, `scripts/write_city_content.py`,
`scripts/check_duplication.py`, `scripts/check_redundancy.py`,
`scripts/assign_popular_homes.py`, `scripts/validate_batch.py`, or
`components/CityPageContentV2.tsx`.

**Validating a batch is one command:** `python3 scripts/validate_batch.py`
— generates content, runs every check below in order, starts a scratch dev
server to verify word count/schema/no-localhost, tears it down, and prints
PUBLISHABLE or NOT PUBLISHABLE with specifics. See "One-command batch
validation" further down for what each step checks and how to read a
failure. Run this before every review with the user — don't run the
individual checks by hand unless you're iterating on a fix for one specific
failure it already told you about.

## Hard rules for all generated city-page content

These apply to every city, every batch, no exceptions. Violating any of
these is a launch blocker, not a style note.

- **No delivery times, timelines, or turnaround windows anywhere.** Delivery
  varies day to day and isn't something this business controls. No
  "typically a few weeks," no "within X days," no "much shorter timeline."
- **No invented customers, testimonials, or specific transactions.** Only
  aggregate statements ("we've worked with families across X County") are
  allowed — never a named buyer or a specific sale.
- **No county-specific regulations, statistics, market claims, or soil
  conditions that weren't explicitly provided.** Don't invent permitting
  comparisons between counties, market-size/ranking claims, wind-zone or
  soil/well-depth engineering claims, or specific fee amounts for a specific
  county. If the topic comes up, say requirements vary by county and that
  Texas Homes Direct helps buyers sort it out — never state what a specific
  county's rules are.
- **No competitor names or competitor pricing.** Never mention South Texas
  Home Center, Best Mobile Homes, Hill Country Manufactured Homes, Clayton
  Homes, or any other named competitor — and never invent a competitor's
  rate or a dollar-savings comparison against one.
- **Never state or imply whether Texas Homes Direct has a physical
  location.** No "visit our showroom," no "come by our lot," but also no
  "we don't have a location." Just don't address the topic — frame
  everything around delivery, contact, and financing instead.
- **Always "Texas Homes Direct" — never the abbreviation "THD".**
- **City pages, home pages and stored city copy stay homes-only: no land
  sales or land-home packages there.** (Scoped 2026-11-21: Texas Homes Direct
  now sells land-home packages, but ONLY the flagged Land-Home Packages
  section may talk about them — see "Land-Home Packages" below.) It's fine to
  describe a buyer's own land options (family land / land they already own
  / a lot they're purchasing separately), since that's about where the
  buyer places a home.
- **No Spanish-language content** in city-page copy (this is separate from
  the `/api/chat` advisor, which does support Spanish per its own system
  prompt — don't conflate the two).
- **Never claim to know the exact utility cost upfront.** Utility hookups
  (well, septic, electric) can't be priced sight-unseen — land conditions
  (soil, depth to water, distance to power) vary too much. The accurate,
  required framing, used everywhere pricing comes up:
  - **The cash price covers the home; delivery and setup are not in it.**
    (Owner rule, 2026-11-20.) The only approved statement of the two cases,
    rendered from `PRICE_RULE_STATEMENT` in `lib/setupItems.ts`: "The cash
    price covers the home. Delivery and setup are quoted separately. If you
    finance, delivery and setup are included in your estimated monthly
    payment." Never say or imply a price is "out-the-door", "all-in",
    "delivered-and-set" or "delivery included" without saying which case,
    and never write that delivery or setup is part of the home price. Never
    copy the statement into stored city copy — the shared checklist renders
    it once per page. What *is* in the cash price — AC, appliances, trim out,
    wood steps, tax, title, and license — is the shared `CASH_PRICE_ITEMS`
    checklist ("Included in the Cash Price") in `CityPageContentV2.tsx` and
    `/how-pricing-works`. It's still true and fine to say we deliver and set
    up anywhere in Texas (a service claim, not a price claim). Validator
    steps 4h (stored city copy: `CITY_COPY` and `CITIES` metadata) and 11j
    (every sitemap page, rendered, plus `llms.txt`) fail on "out-the-door",
    "all-in", "delivered-and-set", "delivery included", or a sentence saying
    delivery/setup is included in the price — except payment-mode text
    (`data-pm="pay"` elements and sentences about the monthly payment,
    financing or the loan). Don't re-list the checklist verbatim in prose per
    city
    (doing that once caused 27 duplicate-checker failures across the batch,
    since the 13-word item list alone exceeds the shingle threshold every
    time it repeats). In prose, refer to it generally ("everything listed
    above") and vary the sentence around that reference per city.
  - **Utilities are estimated by phone, then bid exactly on-site.** We give
    a solid phone estimate first, then send our own contractor to the
    property to produce an exact bid, which the buyer sees and approves
    before anything is final. Never say a utility number is known "upfront,"
    "from day one," or "from the start" — that's the specific false-
    precision claim this rule exists to prevent. It's fine to say setup
    costs (pad/underpinning/skirting — the fixed parts) get quoted
    immediately; the variable part is the utility hookup itself.
  - Both paragraphs live in `CityContent.pricingExplainer: [string, string]`
    (declared optional in the type, but every one of the 104 authored
    cities has it). The component renders the "Your Price, Explained"
    section only when this field is present, so new cities need it too.
- **What "setup" actually includes** (the `TURNKEY_ITEMS` checklist in
  `CityPageContentV2.tsx`, rendered under "We Handle It All"): water,
  septic, electric, base pad, block, tie down, underpinning, skirting,
  trim out, and AC. As of 2026-09-18 this is the full, correct list — block
  and tie down were missing entirely until then, and trim out/AC were only
  listed in the price checklist (now `CASH_PRICE_ITEMS`), not here. AC and
  trim out intentionally appear in *both* checklists — `TURNKEY_ITEMS`
  describes the physical on-site work, `CASH_PRICE_ITEMS` describes price
  inclusions — and that's fine, they read as two different sections on the
  page, not a duplicate. When writing per-city prose that references "what's
  included in setup" (e.g. FAQ answers), draw from this full 10-item list
  rather than just "pad, underpinning, skirting, utility hookups" — the
  narrower phrasing was a repeated source of near-duplicate FAQ answers
  across cities, and the fuller vocabulary gives more room for genuinely
  distinct sentences per city.

Also still in force from earlier rounds, enforced by `scripts/write_city_content.py`'s doc comment:
- Facts not given to you don't get invented, period — descriptive local
  color is fine, factual claims are not.

## Content approach: fresh-written per city, not template pools

**Do not use fixed rotation pools (a small set of intro/body variants
reused across many cities).** This repo already made that mistake once: an
early version cycled 6 intro variants and 8 body blocks across 16 cities,
and Waco and Dallas ended up with word-for-word identical intro paragraphs
except for the city and county name. At 16 cities that's already a
duplicate-content problem; at the ~300 cities `lib/cities.ts` has room for,
a small fixed pool guarantees dozens of exact duplicates.

Instead: **every city's intro, buying-section paragraphs, local-proof line,
and FAQ answers are hand-written fresh, per city**, in
`scripts/write_city_content.py`. The page *structure* (section order, H1
treatment, checklist, financing grid, FAQ format, JSON-LD) stays identical
across every city — only the prose is unique each time. See that file's
module docstring for the exact authoring workflow.

## Required batch workflow

Follow this every time you add or edit a batch of city pages:

1. **Get the raw inputs.** For each new city: name, slug, county, region,
   hero/secondary image paths + alt text, and nearby real (geographically
   accurate) neighbor slugs. Don't hand-pick `popularHomes` — leave it as
   an empty list (or any placeholder) and run
   `python3 scripts/assign_popular_homes.py` after step 3 below; it
   fills `popularHomes` only for cities whose list is empty, from
   `lib/sampleListings.ts`, and leaves every existing city's picks
   untouched (fill-only since batch 5). See "Popular Homes
   selection" further down for why this is scripted rather than picked by
   hand.
2. **Add structural entries** to `CITIES` in `lib/cities.ts` (published:
   false until content is ready) and to `CITIES` in
   `scripts/write_city_content.py`.
3. **Write fresh copy** for each new city in `CITY_COPY` in
   `scripts/write_city_content.py`: 1 intro paragraph, exactly 2 buying
   paragraphs, exactly 2 `pricingExplainer` paragraphs (what the firm cash
   price covers — never that it includes delivery or setup — then how utility costs are actually estimated — see the hard rule
   above), exactly 2 `gettingStarted` paragraphs (see below), 1 local-proof
   line, and 3–5 FAQ items covering only genuinely city-specific topics
   (permitting-varies, delivery coverage, land ownership, sizing, financing
   accessibility, or the city's own assigned differentiator concept). **Do
   not write a definition, setup-scope, price-lock, or utility-pricing FAQ
   per city** — see "Explainer pages" below; those four topics live on
   shared pages now, linked from every city page's FAQ section, not
   repeated per city. Follow the hard rules above. Do not copy an existing
   city's paragraph and reword it — start from that city's actual county
   name and write new sentences. Target **850–950 words** of real substance
   per page (check with the word-count snippet in the Page speed section
   below) — thin pages underperform; don't pad, add another genuinely
   useful section or FAQ instead. This target was lowered from 900–1,100 on
   2026-09-18: after retiring the four rotated FAQ topics (below) and
   adding the `gettingStarted` section, most pages land around 700–820
   words. That's the honest number for this page structure — a second
   invented section just to clear 950 was explicitly rejected in favor of
   real substance. If a future addition closes the remaining gap
   genuinely, raise the target again; don't pad existing sections to hit
   it.
   **`gettingStarted` must add genuinely new content, not restate the
   intro/buying concept in different words.** The first version of this
   section (2026-09-18) mostly echoed each city's own intro hook one
   section later on the same page — passed the cross-city duplication
   checker fine, but was still repetition on a single page, which that
   checker structurally can't catch (it only compares a field against the
   *same* field on *other* cities, not against *other fields on the same
   page*). `scripts/check_redundancy.py` exists specifically to catch this
   class of problem now — see "One-command batch validation" below. The
   fix, when it flags something: reorient toward the *mechanics* of
   starting (what determines the next step — land status, lot size, what
   the first call actually covers) rather than restating *why* the city's
   differentiator matters, which the intro/buying section already covers.
   **Audit concepts, not just wording, before moving on** — read all the
   new intros (or whichever field you just wrote) back to back and check
   each one leads on a genuinely different idea (cost, turnkey setup,
   permitting handled, financing flexibility, no-pressure, land you already
   own, single vs. double wide, what's included, HUD quality, verifiable
   pricing, monthly payment, credit-approval accessibility, delivery
   coverage, brand values, etc.). Neither checker below measures this —
   two intros can pass both and still open on the same idea in different
   words, which reads as the same page twice to a human. Rewrite until no
   two pages in the batch share a lead concept.
4. **Validate:** `python3 scripts/validate_batch.py` — one command runs
   everything below and tells you PUBLISHABLE or NOT PUBLISHABLE with
   specifics. See "One-command batch validation" for what it checks. Don't
   run the individual scripts by hand except while iterating on a fix for
   one specific failure it already reported.
5. **Review with the user.** Show real output, not a description of it (see
   the Evidence rule below). Flip `published: true` in `lib/cities.ts` only
   for cities the user has approved.
6. **Re-validate** (`python3 scripts/validate_batch.py` again) since
   flipping `published` changes which pages the duplication checker and
   the schema/word-count checks cover.
7. **Do not commit or deploy without explicit, fresh instruction** — this
   holds every session, not just once.

## One-command batch validation

`python3 scripts/validate_batch.py` (added 2026-09-18) is the single
command that tells you whether a batch is publishable. Run it instead of
the individual scripts, except while actively iterating on a fix for one
step it already flagged. It stops at the first hard failure and always
prints a final summary table plus PUBLISHABLE / NOT PUBLISHABLE. Steps, in
order:

1. **Generate** — `write_city_content.py`, regenerates `lib/cityContent.ts`.
2. **Cross-city duplication** — `check_duplication.py`. A field (intro,
   buying, FAQ answer, FAQ question, etc.) against the *same* field on
   *every other* published city, word-8-gram Jaccard, **threshold 0.22 —
   that is the publish bar.** It was 0.25 originally, but batches 2, 3 and
   4 were each hand-tightened to roughly 0.19–0.21 before publishing (batch
   2 at 0.206, batch 3 at 0.188), so on 2026-10-06 the script's
   `THRESHOLD` was lowered to 0.22 to enforce what was already the real
   practice. A score sitting just under the old 0.25 line is not "passing"
   — tighten the worst pairs until the max is 0.22 or below. The current
   corpus's max is 0.217.

   **FAQ question text (`faq_q`) is checked as well as answers (`faq_a`).**
   Search Console flagged Hondo, Gonzales, Floresville and Pleasanton as
   "Duplicate without user-selected canonical" even though every prose field
   scored under threshold. Investigation found 67 of 104 pages shared the
   literal question "Do I need to already own land in [County]?" and 68
   shared "Do you deliver throughout [County]?" — Google doesn't know a
   repeated question is allowed by design, it just sees identical text on
   the page. The questions were rewritten with real variety (135 of them,
   across 9 templates) and `faq_q` was added to `collect_fields()` so the
   same discipline now applies to questions as to answers and it can't
   recur silently.
3. **Within-page redundancy** — `check_redundancy.py`. Every prose field on
   a city's page against every *other* field on that *same* city's page
   (does `gettingStarted` just restate `intro`? does an FAQ answer copy
   `buying[1]`?). Word-6-gram Jaccard, threshold 0.15. This is the check
   that catches what #2 structurally cannot — see the `gettingStarted` note
   above for the real incident that motivated it.
4. **Hard-rule sweep** — greps the generated source (with comments and the
   module docstring stripped, so the rules' own descriptions don't
   self-flag) for: the "THD" abbreviation, delivery-timeline language,
   named competitors, Spanish-language characters, and a utility-cost
   claimed positively "upfront" (a negation word like "can't" or "isn't" in
   the same clause clears it — that's the honest, required framing; only a
   clause *without* one is a real violation).
5. **Image paths resolve** — every local image path (`heroImage`,
   `secondaryImage` in `lib/cityContent.ts`; `images[]`, `floorplanUrl` in
   `lib/sampleListings.ts`) is checked against the filesystem under
   `public/`. Static check, no dev server needed. Added 2026-09-29 after
   batch 4 shipped 35 city pages with a secondary-image path missing its
   `/homes/` prefix — a splice-script bug that 404'd on every one of those
   pages, undetected until Search Console flagged the pages as
   duplicate/low-value. The regex deliberately does **not** anchor on a
   literal `/homes/` prefix — an earlier version of this check did, which
   meant it silently passed on exactly the malformed path it exists to
   catch (a path missing that prefix can't match a pattern requiring it).
   Verified by re-injecting the batch-4 bug and confirming this version
   fails on it before trusting a clean run.
6. **Unique hero + secondary image pairs** — no two cities may share the
   same ordered `(heroImage, secondaryImage)` pair in `lib/cityContent.ts`.
   See "Hero and secondary images" below for why. The check fails loudly if
   it parses zero cities (i.e. if the file's format changes and its regexes
   silently stop matching) rather than passing on nothing.
7. **Type-check** — `npx tsc --noEmit`.
8. **Dev server up** — starts `next dev` on a scratch port (3099, chosen to
   avoid colliding with a preview already running on the usual port),
   polls until it responds, tears it down at the end (step 12) no matter
   what happens in between.
9. **Word count** — every currently-published city page, against the
   850–950 target. A page outside that range is a *warning* (printed, not
   blocking) — the target is aspirational per the note above, and matching
   it exactly isn't a launch requirement. A page under 600 words *is*
   blocking — that's not "a bit short," that's a sign a field is missing
   or empty.
10–11. **Required schema + no localhost** — for every published city page
   and the three explainer pages: fetches the rendered HTML, parses every
   `<script type="application/ld+json">` block, and confirms the required
   `@type`s are present (`FAQPage`, `BreadcrumbList`, `WebPage`, and for
   city pages only, `LocalBusiness` + `ImageObject`), that `WebPage`'s
   `speakable.cssSelector` includes `.bmh-faq-speakable`, and that no
   JSON-LD `url`/`@id`, canonical `<link>`, or `og:url` on the page points
   at `localhost`/`127.0.0.1` — a real (if easy to miss) way a dev-only
   value could ship as if it were the production URL.
12. **Dev server down** — always runs, including after a failure in 9–11.

If you add a new required field, JSON-LD type, or hard rule, add the check
to `validate_batch.py` in the same pass — don't leave it as something only
caught by manual review. That's the whole point of this script existing.

## Variant pools — for repeated concepts across many cities at once

At small batch sizes, every FAQ answer and sentence gets written fully
fresh per city (see "Content approach" above). At larger batch sizes
(20+ cities in one pass), a handful of concepts genuinely repeat across
every city on purpose — "do you need to already own land," "do you
deliver countywide" — because they're legitimate, allowed per-city FAQ
topics (see "Explainer pages" below for which topics are *not* allowed to
repeat). Writing these by hand as a rotation of template sentences with
the county name swapped in is normal and fine — **but the rotation pool
must have at least as many distinct entries as the number of cities
using it.**

**The incident this guards against:** batch 4 (2026-09-28, 35 cities)
wrote 12-entry pools for the land-ownership and county-delivery FAQ
answers and indexed into them with `pool[i % len(pool)]`. With 35 cities
and a 12-entry pool, the index wrapped around every 12th city and handed
out byte-identical (after city/county masking) text — real duplicate
content, not a false positive. Nothing caught it until the full
`check_duplication.py` run printed 722 failures. The bug was silent
exactly where it was introduced and only visible much later, expensively.

**The fix, two layers:**

1. **Author with `scripts/batch_utils.assign_variants(pool, items, label)`**,
   not raw `pool[i % len(pool)]` indexing. It raises immediately if
   `len(pool) < len(items)`, naming exactly how many more entries are
   needed — fails at the point the bug would be introduced, not dozens of
   steps later.
2. **`check_duplication.py` also detects it after the fact**, as a second,
   independent layer: any field where 3+ cities share byte-identical text
   after city/county masking gets reported separately as a
   `VARIANT-POOL WRAPAROUND` failure, named as a distinct cluster (not
   buried in a long list of ordinary pairwise near-duplicate scores). Two
   cities converging on similar phrasing independently is a normal thing
   pairwise similarity scoring catches; three or more cities landing on
   *identical* text is specifically the wraparound signature and gets its
   own loud, specific message. This runs as part of the normal
   `check_duplication.py` / `validate_batch.py` pipeline — no separate
   command needed.

Prefer catching it with layer 1 — don't rely on layer 2 as the primary
defense, since fixing 20+ collapsed pairwise failures after the fact
(batch 4's actual experience) costs far more than sizing the pool
correctly before splicing content in.

## Popular Homes selection

The "Homes to Get You Started" block (renamed from "Popular Homes to
Consider" on 2026-09-18 — see below) shows 3 of the 54 real listings in
`lib/sampleListings.ts` on every city page. Selection is computed by
`scripts/assign_popular_homes.py`, not picked by hand per city — run it
after adding new cities (with an empty `popularHomes` list):

```
python3 scripts/assign_popular_homes.py
python3 scripts/write_city_content.py
python3 scripts/validate_batch.py
```

**Why this exists:** before 2026-09-18, `popularHomes` was hand-picked per
city (or copy-pasted from a similar city) with no rule behind it. The
result: 1 of 54 listings (`marathon-katy-3bed-2bath-single-wide`) appeared
on 39 of 44 pages (44 was the published count at that time — see
`lib/cities.ts` for the current number), and 36 of the 54 real listings never appeared on any
city page at all. Both numbers were arbitrary, not evidence of anything —
there's no per-city sales or inquiry data behind which homes are actually
popular where, so a literal "popularity" ranking was never real to begin
with.

**Fill-only (since batch 5, 2026-10-26).** The script only fills cities
whose `popularHomes` list is empty. Cities that already have picks keep them
exactly, so adding a batch never changes a live page's cards. Before this,
the script recomputed every city; a test run for batch 5 would have changed
the cards on 72 of the 104 live pages. Existing picks still count toward
usage, so new cities get the least-used listings site-wide. Stored picks may be
legacy slugs (lib/cityContent.ts is never rewritten for a URL change); the
script counts each as its current listing via `legacySlugs`. To re-pick a
city on purpose, empty its list first. New inventory added to
`lib/sampleListings.ts` therefore reaches new cities only, unless lists are
emptied deliberately.

**Namesake rule.** A listing titled "The <City>" is never assigned to that
city's page (The Brownwood, The Gilmer and The Crockett are excluded from
Brownwood, Gilmer and Crockett), and the copy never mentions it. Pages
published before batch 5 weren't re-checked against this rule.

**Selection rule:** least-used-listing-first rotation across all 54,
deterministic (same inputs always produce the same assignment — a
city-slug-seeded tiebreak keeps cities from converging on identical
triples when their usage counts happen to tie, which a naive least-used
sort does constantly). Each city's 3 picks are nudged toward including
both a single-wide-family and a double-wide-family listing — a reasonable
range to show, not a claim about that county's typical lot size or
household needs (no such per-city signal exists in the copy — seriously
considered and rejected; see below). One exception: **New Braunfels** is
hand-picked (smallest single wide → mid double wide → largest 4-bed double
wide) because its copy makes an explicit, literal range claim ("compact
single-section homes...to larger four-bedroom double wides") that the
selection should actually match.

**What was considered and rejected:** the original ask was "pages leaning
smaller budget/tighter lot get single wides, pages leaning more space get
double wides" — fit-based on what each city's own copy already says. On
inspection, that signal doesn't actually exist: every city that discusses
single-wide-vs-double-wide sizing at all (15 of the 44 cities then published;
see `lib/cities.ts` for the current count) presents it as a
*balanced*, household-dependent choice ("depends on your lot and your
family's needs"), never a lean specific to that city. The few cities that
looked like they leaned one way on a keyword scan ("smaller number,"
"lower price point") were all talking about manufactured-vs-site-built
cost comparison — a universal claim, not a per-city size signal — not
home square footage. Inventing a per-city lean where the copy doesn't
support one would be the same class of fabrication the "typical lot sizes"
idea was rejected for earlier (see the word-count discussion history) —
so the rotation is coverage- and range-based, honestly, rather than
fit-based where "fit" isn't real.

**Heading:** "Popular Homes to Consider" implied a popularity ranking the
site was never actually running. Renamed to **"Homes to Get You
Started"** — accurate to what the section does (a representative range to
look at, not a leaderboard) and echoes the "Getting Started" section
already on the page. `<h2>` text lives in
`components/CityPageContentV2.tsx`.

## Explainer pages — topics that don't belong in per-city FAQ rotation

As of batch 2 (2026-09-18), some FAQ topics were fundamentally the same
question on every page, just paraphrased — they aren't city-specific facts,
so hand-writing 40+ near-identical answers was both busywork and a
duplication-checker liability (see the batch-2 review: three topics
repeatedly collided across cities no matter how the sentences were
reworded). These now live on three standalone pages instead, and every
city page links to them from its FAQ section (a short "Want the fuller
picture?" link row, not a Q&A item):

- **`/manufactured-vs-mobile-home`** — the mobile-home-vs-manufactured-home
  legal definition (the June 1976 HUD Code cutoff). Never write this as a
  per-city FAQ again.
- **`/how-pricing-works`** — the cash price and the estimated monthly payment
  (what each covers, why the cash price doesn't change) *and* the utility
  estimate-then-contractor-bid process. Never write a per-city FAQ asking
  whether the quoted price is final, what's included in the price, or how
  utility costs are determined — link here instead.
- **`/whats-included-in-setup`** — the full setup checklist
  (`lib/setupItems.ts` → `TURNKEY_ITEMS`), item by item. Never write a
  per-city FAQ asking what setup includes, whether Texas Homes Direct
  handles setup vs. just delivery, or whether setup costs can be financed —
  link here instead.

Each of these three pages is a real, complete page (own H1, body sections,
FAQPage/BreadcrumbList/WebPage+speakable JSON-LD, its own FAQ accordion) —
not a stub. If a topic needs updating (e.g. the setup item list changes
again), edit the shared source (`lib/setupItems.ts` for the two
checklists) and the relevant explainer page, not 40 city entries.

A city's FAQ can still ask about setup or pricing *from a genuinely
city-specific angle* that isn't just restating the shared topic — e.g.
Lockhart's "what paperwork do you handle" or La Grange's "what does the
on-site inspection check" are fine, because they're actually about that
city's process, not a rehash of the generic checklist. The line: would this
exact question and answer, with the city name swapped out, work verbatim
on any other city's page? If yes, it belongs on an explainer page, not in
`CITY_COPY`.

## Evidence rule — show, don't tell

When reporting that something works, **show the actual live output**, not a
description of it:
- Claiming a page renders correctly → `curl` the dev server and show the
  extracted HTML, or a screenshot.
- Claiming JSON-LD is correct → pretty-print the actual `<script
  type="application/ld+json">` block from page source.
- Claiming FAQ answers are server-rendered → `curl` the raw HTML (not a
  browser-executed fetch) and show the answer text is present in the
  response before any JS runs.
- Claiming the duplication checker passes → show its actual printed output
  and exit code, and — when it matters — prove it *can* fail by
  temporarily injecting a known duplicate and showing it gets caught, then
  reverting.
- Claiming no forbidden pattern exists (timelines, competitor names, THD,
  Spanish, etc.) → show the `grep` command and its output.
- Claiming a sitemap or redirect works → fetch it live and show the actual
  URLs / status codes.

Don't report a fix as "done" from memory of having written the code. Verify
against the running dev server or the generated file every time, even if
you're confident.

## SEO / GEO requirements for every city page

- **Primary keyword "mobile home"** in the title tag, H1, URL slug
  (`/mobile-homes-[slug]-tx`), and meta description; "manufactured home" as
  the secondary term used naturally in body copy.
- **County targeted alongside city** — every page names both the city and
  its county (in the H1 eyebrow, intro, and `LocalBusiness` schema).
- **Answer-first writing** for FAQ content: the first sentence of each
  answer directly answers the question; elaboration comes after.
- **Structured data on every city page** (all emitted by
  `CityPageContentV2.tsx` — component-level, so every page that uses it
  gets these automatically):
  - `FAQPage` — `mainEntity` array matching the visible FAQ exactly (3–5
    items per city as of batch 2 — see "Explainer pages" above for why the
    count varies and isn't fixed at 5/7 anymore).
  - `LocalBusiness` (page-level) — `areaServed` set to the city, with
    `containedInPlace` naming the county and state.
  - `BreadcrumbList` — Home → Cities → `[City], TX`, matching the visible
    breadcrumb nav rendered just above the H1.
  - `WebPage` — carries `dateModified` (from `CityContent.lastModified`,
    falls back to a hardcoded date if absent — keep that fallback current)
    and a `speakable.cssSelector` pointing at `.bmh-faq-speakable` (the FAQ
    section wrapper) for voice-search assistants.
  - `ImageObject` — one per hero/secondary image, with real alt text.
  - Site-wide (`app/layout.tsx`): `LocalBusiness` carries a `sameAs` array
    for entity disambiguation (AI tools have confused Texas Homes Direct
    with "Homes Direct Texas" and "Mobile Homes Direct 4 Less"). **Only put
    real, verified URLs in `sameAs`** — Google Business Profile, Facebook,
    directory listings. Never guess a plausible-looking URL. The array now
    holds the real Facebook page and Google Business Profile (Google Maps)
    URLs; add others only once they're verified.
- **FAQ answers must be server-rendered**, not injected by client JS on
  accordion open. `components/FaqAccordion.tsx` renders all answers into
  the DOM unconditionally; only CSS (`.bmh-faq-a { display: none }` /
  `.bmh-faq-item.bmh-is-open .bmh-faq-a { display: block }`) hides the
  collapsed ones. Don't change this to a conditional render.
- **Visible breadcrumbs** (Home / Cities / `[City], TX`) render just above
  the H1 on every city page, matching the `BreadcrumbList` schema above.
- **Internal links:** every city page links to 3–4 real, geographically
  accurate neighboring cities (as plain `<span>` if unpublished, as
  `<Link>` if published — never a dead link) plus a link back to `/cities`.
- **`/sitemap.xml` is generated from `publishedCities()`** in
  `app/sitemap.ts` — never hardcode a city list in the sitemap. Publishing
  a city is exactly: flip `published: true` in `lib/cities.ts`; the
  sitemap, the `/cities` hub, and internal "nearby" links all pick it up
  automatically.
- **Word count target: 850–950 words** of real substance per page (intro +
  buying + pricingExplainer + gettingStarted + localProof + FAQ + nav/CTA
  chrome, measured on the full rendered DOM including the collapsed FAQ
  answers — they're server-rendered, see above, so they count). Thin pages
  underperform; comprehensive pages that answer every decision-making
  question do
  better. Don't pad — if a page is short, that means it's missing a real
  section or FAQ, not that existing sentences need padding.
- **Page speed:** hero/secondary images are served via
  `next/image`, but `next.config.mjs` sets `images.unoptimized: true`
  (Vercel's Image Optimization API is metered and the account hit its
  quota — see the comment in that file). That means **there is no
  request-time resizing or compression** — whatever's in `public/homes/`
  ships as-is. Consequences:
  - Never reference a source image over ~800KB for a hero/secondary slot.
    Check with `du -h` before wiring up a new image.
  - Photographic images belong in JPEG, not PNG — PNG is lossless and runs
    3–5× larger for the same photo. On 2026-09-10 six oversized PNGs used
    across many city pages (`the-gadwall`, `the-javelina`, `the-mesquite`,
    `the-pearland`, `the-terra`, `the-wood-duck`) were converted to JPEG
    (quality 82), cutting 13.8MB combined down to ~3.6MB, and two more
    (`the-katy/Katy-Hero.png` at 2640px wide, `the-spoonbill/Spoonbill-
    Hero.png` at 2522px wide) were downsampled to 1600px width. If you add
    a new image, convert/resize it *before* wiring it into `CITY_COPY` —
    `sips -s format jpeg -s formatOptions 82 in.png --out out.jpg` and
    `sips --resampleWidth 1600 file.png` both work from the CLI with no
    extra tooling. Renaming a file that's already referenced elsewhere
    (check with `grep -rn <filename>` first) means updating every
    reference, not just the one you're adding.
  - Target first contentful paint under ~1.1s; pages that clear that get
    roughly 3× more AI-assistant citations than slower ones.

## Hero and secondary images — one unique pair per city page

No two city pages may share the same hero + secondary image pair.
`validate_batch.py` step 6 enforces it (ordered pair, so `(A, B)` and
`(B, A)` count as different). The same photo pair repeated across many pages
is a duplicate-content signal Google can see: when Hondo's pair turned out to
be identical to Cuero's, Caldwell's and Harker Heights's, it was one more
reason those pages were being clustered as duplicates.

There are 18 usable images, which gives 18 × 17 = 306 possible ordered pairs
— comfortably more than the 104 pages (well over 3× headroom), so uniqueness
is always achievable. If the page count ever approaches ~306, more images are
needed, not repeats. To assign pairs for new cities, build
`all_pairs = [(a, b) for a in IMAGES for b in IMAGES if a != b]` and take
unused pairs from it; uniqueness then holds by construction.

## Home listings — syncing from Notion

**Production serves `lib/sampleListings.ts`, not Notion.** Vercel has no
`NOTION_TOKEN`, so `lib/notion.ts` falls back to the static file. A Notion edit
(name, photos, 3D tour) only reaches the live site once that file is
regenerated, committed and deployed. To regenerate it:

```
npm run sync:listings -- --dry-run   # show what would change, write nothing
npm run sync:listings                # apply, then run the image-path validator
npm run sync:listings -- --only=slug1,slug2   # limit a run to those listings
```

Use `--only` when the owner approved specific listings and a full dry run
shows other Notion edits they haven't reviewed. On 2026-10-20, adding the three
Cavco homes surfaced new Brewster (The Quitman) photos in Notion, and those
were left for separate review.

`scripts/sync-listings.ts` reads `NOTION_TOKEN` from `.env.local` and never
prints it. Per listing it updates the name (`title`), `beds`/`baths`/`sqft`/
`wideType`/`model`, `matterportUrl` (from "3D Tour URL"; blank or "NONE"
removes the tour) and `images`. It also renames the old name where it appears
in the description. **It never touches `slug`** (the page URL) or price,
features, status or `floorplanUrl`. Price and status are hand-set in
`lib/sampleListings.ts`. A sync can't revert them, but it also won't pick up a
price change made in Notion. Every cash price was set by hand on 2026-11-13
from the owner's price sheet (see "Cash price"). A blank Notion field never wipes a code
value. Run it twice: the second dry run should report no listing changes. If
it doesn't, something isn't idempotent.

- **Matching is by `notionId`**, stored on each listing. Fleetwood pages have
  no Slug in Notion and their Notion names differ from the old site names, so
  slug or title matching can't work for them. The 13 Fleetwood listings were
  matched once by model + beds/baths/sq ft on 2026-10-09. Notion pages with no
  site listing (e.g. "28483u", "Pathfinder") are reported, never auto-added.
  To add one, put its page ID in `NEW_LISTINGS` (below). Notion's own Slug
  field is never used, by the sync or by `lib/notion.ts`.
- **Adding a new listing: `NEW_LISTINGS`** in the script lists Notion page IDs
  (with a note for humans). On the next sync, an entry that isn't in
  `sampleListings.ts` yet is created under a slug the script builds itself
  (`newListingSlug()`, see "Listing URLs" below):
  - **From Notion:** name, beds/baths/sq ft, model, wide type, year, and
    status. A blank status becomes `Active`.
  - **Defaults:** price `0`, monthly payment `0`, region `South TX`, and
    manufacturer "Texas Homes Direct". A new listing then fails
    `validate_batch.py` step 4g until a cash price is set by hand.
  - **Description and features:** generated from the specs only, e.g. "The
    Seguin is a 924 square foot singlewide with 3 beds and 2 baths."
  - **Floorplan:** downloaded from Notion's "Floorplan URLs" to
    `/homes/floorplans/<slug>-FloorPlan.<ext>`. It's named after the slug, not
    the model, because `Jasper-FloorPlan.webp` already belongs to the Marathon
    Jasper.
  - **Photos and tour:** filled by the normal sync. Photos go in
    `/homes/<slug>/`.

  The sitemap, Product/BreadcrumbList schema, breadcrumbs and the "See every
  city we deliver to" link all come from the shared listing page, so a new
  listing gets them automatically. Product schema deliberately has no `offers`.
  A new listing does **not** appear on any city page's "Homes to Get You
  Started" cards until `assign_popular_homes.py` is re-run, which changes
  `lib/cityContent.ts`. Only do that on explicit instruction.
- **Slugs:** see "Listing URLs" below. The old
  `<model>-<beds>bed-<baths>bath-<type>` convention was retired on 2026-11-11.
- **Images:** the Notion page body's image blocks are the source. Photos
  already on the site keep their existing files and order.
  `scripts/sync-listings.image-map.json` maps Notion block IDs to those files,
  so nothing is re-downloaded or renamed. New photos download into the folder
  the listing already uses as `<blockId>.<ext>`. Anything over 800KB is
  converted with `sips` to JPEG q82, max 1600px wide. HEIC/HEIF (iPhone
  photos) is always converted, whatever its size, because browsers can't show
  it. The JPEG keeps the photo's EXIF orientation tag (6 for portrait iPhone
  shots), so `sips -g pixelWidth` reports landscape dimensions for a portrait
  photo; browsers apply the tag and show it upright. Photos removed from
  Notion drop out of the gallery, but the file stays on disk. A listing whose
  Notion page has no photos keeps its images.
- **`IMAGE_LOCK`** (in the script) skips photo sync for:
  - **Katy/Forney:** Notion only has floorplans for it.
  - **The Lampasas** was locked as floorplan-only until 2026-11-17, when its
    Notion page got an exterior and ten interior photos. It's unlocked now and
    synced like any other listing; the floor plan stays in `floorplanUrl`.
  - **Daniel and Chapman:** as of 2026-10-09 Notion and the site disagree on
    which photo set belongs to which model, and Notion's Daniel page mixes two
    different homes. Remove these two entries once the owner confirms which is
    right. Wood Duck and Coleman were locked for the same reason until the
    owner confirmed on 2026-10-09 that Notion is right for both (see below).

  `PINNED_IMAGES` keeps three site-only hero exteriors (Gadwall, Spoonbill,
  Terra) that aren't in Notion.
- **Folder and file names in `public/homes/` don't reliably say which listing
  a photo belongs to.** For example, The Sealy's (Wood Duck) real main photo is
  `the-coleman/Coleman-Gallery-1.jpg`, and The Trinity's (Coleman) old main
  photo was `the-wood-duck/Wood-Duck-Hero.jpg`. Daniel and Chapman photos are
  also cross-filed between `the-daniel/` and `the-chapman/`. Never decide that
  two listings' photos are "swapped" from folder or file names. Before any
  swap fix, verify against both Notion's page body and the actual images: put
  them side by side on a contact sheet and check that each listing's main
  photo and gallery show the same home, then get the owner to confirm.
  **The incident:** commit `b21924d` (2026-09-25) "fixed a swap" between Wood
  Duck and Coleman by exchanging their entire image arrays. It actually
  reversed correct data:
  - The pre-fix Wood Duck array matched Notion exactly: 20 of 20 photos, same
    order, same main photo.
  - The pre-fix Coleman array matched Notion's gallery.

  Both listings showed the wrong home from 2026-09-25 until 2026-10-09, when
  the owner confirmed Notion and `sync:listings` restored them. The same commit
  also swapped Daniel and Chapman, and that pair is still unresolved.
- **`SKIPPED_IMAGE_BLOCKS`** lists Notion photos deliberately kept off the
  site, by block ID, usually because they're too low-resolution. Currently it
  holds The Seguin's two 600x350 bathroom photos, The Quitman's five
  360–482px photos (October 2026), and The Quitman's old main exterior (see
  below).
- **`KEEP_IMAGES`** keeps site-only photos where they are in the gallery even
  after Notion drops them. `PINNED_IMAGES` does the same but forces them to
  the front. The Quitman keeps three older photos (the bedroom and two
  delivered-exterior shots) behind Notion's new main photo, at the owner's
  request on 2026-10-20.
  - It kept a fourth, `Brewster-Body-1.jpg` (the old main exterior), until
    2026-10-22. That photo was then removed from the gallery as a blurrier,
    tighter near-copy of the new main photo.
  - Its Notion block (`3ad875ae-20d8-80f2-b212-e2f9c4f076c7`) is in
    `SKIPPED_IMAGE_BLOCKS` so a sync can't bring it back.
  - **Never delete the file:** 23 city pages use it as a hero or secondary
    image.
- **Manufacturers: Marathon, Fleetwood and Cavco.**
  - **Marathon** (41 listings) and **Cavco** (3 listings since 2026-10-20: The
    Seguin, The Austin, The Lampasas) show "Texas Homes Direct" as the maker on
    cards.
  - **Fleetwood** (13 listings) shows "Fleetwood".
  - `scripts/sync-notion-images.ts` (the older `npm run sync:images`) still
    says Texas Homes Direct only sells Marathon, and it skips everything else.
    That's out of date. Use `sync:listings`, which syncs all three.
  - If `NOTION_TOKEN` were ever added to production, `lib/notion.ts` would drop
    every Fleetwood and Cavco page, because it filters out pages with no Slug.
    Don't add the token to Vercel without fixing that first.

After a sync, re-run `python3 scripts/validate_batch.py` before committing. The
listing names feed the city pages' "Homes to Get You Started" cards.

## Featured homes (`lib/featured.ts`)

Since 2026-11-23, `FEATURED` is one ordered list of slugs: The Woodville
(Notion BMH-42), The Austin (BMH-93), The Willis (BMH-80). It drives:
- **The homepage's "Featured homes" cards:** the first three Active homes in
  the list, in list order.
- **The default ("Featured") order on /browse:** these homes first, in list
  order, after filters run. A price or size sort ignores it. This replaced the
  old Seguin/Austin pin (`PROMO.pinned`, removed).
- **The "Featured" card tag** (`components/CardTag.tsx`). Clearance keeps
  precedence, so a featured home on the Clearance list shows "Clearance". All
  three are on that list today, so no card shows "Featured".

It's site-owned, like slug and price. `npm run sync:listings` never writes
`lib/featured.ts` or an existing listing's `featured` field, and Notion's
Featured property isn't read for display. The `featured` flags in
`lib/sampleListings.ts` mirror the list. Changing it: edit `FEATURED` (and the
mirrored flags), then commit and deploy.

## Promo badge (`lib/promo.ts`)

`PROMO` holds:
- **`label`:** the badge text, e.g. "15% Off This Month".
- **`slugs`:** the listings that get the badge.
- **`endsAt`:** an ISO time with its UTC offset. The first promo, added
  2026-10-21, ends at `2026-11-01T00:00:00-05:00`, which is end of day Oct 31,
  Central time. Central is UTC-5 while on daylight time and UTC-6 in winter,
  so use the right offset for the date.

Where the badge appears:
- **/browse cards:** top-left on the image, stacked above the "In stock" or
  "Featured" tag.
- **The listing's own page:** first in the badge row above the title.
- **Not on city pages:** the city pages' "Homes to Get You Started" cards are
  separate markup in `CityPageContentV2.tsx`. They don't show the badge, and
  shouldn't unless explicitly asked for.
- **Not in "More homes like this one":** those cards on listing pages don't
  show it either.

**How expiry works without a redeploy.** Pages are static, so a check only at
build time would leave the badge up after the end date. There are two layers:
1. The server renders the badge only while `isPromoActive()` is true. /browse
   and listing pages revalidate every 50 minutes, so regenerated HTML drops it
   within about an hour of `endsAt`.
2. `components/PromoBadge.tsx` re-checks the visitor's clock on load, every 60
   seconds and when the tab becomes visible again. It hides the badge at
   `endsAt`, even on an older cached page.

This was verified on 2026-10-21 by faking the browser clock to 1 a.m. Central
on Nov 1: all badges disappeared through the minute timer alone.

**Ending early:** set `endsAt` to a past time, or empty `slugs`, then commit and
deploy. **Renewing:** update `label`, `slugs` and `endsAt`, then commit and
deploy.

**Rules:**
- No dollar amount in the label.
- Every listing shows its cash price (since 2026-11-13; see "Cash price").
- The badge applies to the price as shown. Never compute or display a
  sale price, a "was" price or a strikethrough.
- Prices never go in page titles, meta or OG descriptions (the "Priced at"
  clause was removed from `generateMetadata` for this). City-page cards show
  the price at render time only; `lib/cityContent.ts` copy never mentions one.
- On a promo listing's page, the badge appears twice: next to the title and
  next to the price.
- Never add the promo or a price to schema: no `offers`, `price` or
  `discount` in Product JSON-LD.
- Don't touch `lib/cityContent.ts` or city pages for a promo.

**The featured order (`lib/featured.ts`) applies to the default ("Featured")
order only.** After a price or size sort, featured homes sort like any other.

## Permanent listing badges (`lib/badges.ts`)

`LISTING_BADGES` maps a listing slug to a badge label, one line per listing.
It started on 2026-10-22 with The Willis
(`fleetwood-peredavid-3bed-2bath-double-wide`) → "Porch Model". Adding or
removing a badge is a one-line edit to that map, then commit and deploy. No
other code changes.

- **Where it shows:**
  - **/browse cards:** top-left on the image, in the same stack as the promo
    tag (`.bmh-inv-card-tags`). The order is promo tag, then listing badge,
    then In stock/Featured. They stack vertically, so nothing overlaps and
    the card's text area doesn't move.
  - **Listing page:** in the badge row above the title.
- **Where it doesn't:**
  - **City pages:** their Popular Homes cards are separate markup in
    `CityPageContentV2.tsx`, so badges never appear there.
  - **"More homes like this one" cards.**
- **Style:** `.bmh-listing-badge` shares size and type with the promo tag
  (`.bmh-promo-badge`) but uses the brand dark maroon
  (`--color-surface-dark`, #2b0000) with near-white text, about 17:1
  contrast. That keeps it from reading as a deal the way the navy promo tag
  does. A thin light outline keeps it visible on dark photos.
- **No end date:** badges are permanent and rendered by the server. Anything
  time-limited belongs in `lib/promo.ts`, which handles expiry. Never put a
  price or dollar amount in a badge label.

## Clearance label (`CLEARANCE` in `lib/badges.ts`)

**Since 2026-11-20, "In stock" is gone and nine homes carry "Clearance":** The
Seguin (BMH-92), The Austin (BMH-93), The Lampasas (BMH-94), The Porter
(BMH-77), The Willis (BMH-80), The Sealy (BMH-19), The Lockhart (BMH-1), The
Woodville (BMH-42) and The New Caney (BMH-76). Homes are chosen by display
name and Notion Listing ID (The Willis is not The Wills Point); the config is
keyed by slug with the name and ID beside each line.

- **One line per home.** Add or delete a line in `CLEARANCE` to change the
  list; no component names a home.
- **Where it shows:** the card tag slot that said "In stock" (top-left on the
  photo) on `/browse`, `/tiny-homes` and related-home cards, rendered by
  `components/CardTag.tsx`, stacked under the promo/permanent badge when a
  home has one (The Willis: Porch Model, then Clearance); and in the badge
  row above the listing page's title.
- **Everyone else gets no label in that slot.** Homes in `FEATURED`
  (`lib/featured.ts`) show "Featured" there unless they're on Clearance; the
  homepage's featured cards show "New" as before. City pages' Popular Homes
  cards are separate markup with no tag, so no Clearance there.
- **Style:** `.bmh-clearance-badge`, black on yellow (about 14:1), distinct
  from the maroon permanent badge, the navy promo tag and the red
  Featured/New tags. Server-rendered, so nothing shifts.
- **Never:** "Clearance" in titles, meta descriptions, schema, `llms.txt` or
  copy; offers, price, discount, a sale price or a "was" price anywhere.
- **Validator:** step 11i fails if a home outside `CLEARANCE` renders the
  label, if a listed home is missing it on a card or its listing page, or if
  "In stock" appears on `/browse`, `/tiny-homes` or any listing page.

## Reviews page (`/testimonials`) and rating markup

**The Google reviews widget is the only source of reviews on the site's
reviews page.** `components/FeaturableReviews.tsx` embeds Featurable's widget,
which loads real reviews from the Texas Homes Direct Google Business Profile.
The owner confirmed on 2026-11-10 that every review it shows is real.

On `/testimonials`, never add:
- hard-coded reviews, customer names, initials or quotes (outside the widget)
- a star average, review count, families-served count or any other review
  stat. The old "1,200 Texas families", "4.9 stars" and "487 reviews" were
  removed on 2026-11-10 because they couldn't be backed up. Don't swap in a
  new number, and don't add "years in business" or "just started" wording.
- "verified buyer" / "verified on" claims or badges
- delivery timelines, competitor mentions, or claims about what most
  customers say or do

**No rating markup anywhere.** Never add `Review`, `AggregateRating`,
`Rating`, `review` or `aggregateRating` to any JSON-LD on the site,
including from the widget's stars. `validate_batch.py` step 10 fails on any of
those types, and on "4.9", "487", "1,200" or "verified buyer" in the visible
text of `/testimonials`.

**Why `FeaturableReviews.tsx` is a client component.** Next only runs a given
script once per session. Pasted as a plain `<script>`, the widget rendered on
a direct visit but stayed empty after navigating away and back. The component
uses `next/script`'s `onReady`, which fires on every mount, and calls
`window.initializeFeaturableWidget` only when the div is still empty.

`components/SiteBlocks.tsx` holds the CTA row, "We Handle It All" checklist and
related-links row for non-city pages. City pages keep their own copies in
`CityPageContentV2.tsx`.

**Site-wide, not just `/testimonials`:** on 2026-11-10 the same invented
review content was removed from the rest of the site:
- the homepage's three named reviews and its "Read more reviews" link,
  replaced by `<FeaturableReviews lazy />`
- `/calculator`'s "4.9 stars across 487 reviews" heading, its two named
  quotes, and its "Voted best financing in Texas" claim (the page itself
  was removed on 2026-12-10; see "No finance application").
- `app/_about`'s invented stats and promises. The folder is still unrouted
  because of the leading underscore.

Don't reintroduce named customers, star averages, review counts or
"voted best" claims anywhere.

**`lazy` mode (homepage).**
- **When the script loads:** only once the widget is within 600px of the
  viewport, so nothing is fetched on page load.
- **Reserved space:** the container keeps a 460px min-height, the tallest
  height measured for the widget.
- **Hidden until settled:** the widget stays `visibility: hidden` until its
  height has held steady for one second. Featurable re-lays out its cards
  right after rendering, which measured as a 0.33 layout shift; that now
  happens while hidden, and the measured CLS is 0.
- **Testing quirk:** the in-app browser pane doesn't paint frames while it's
  hidden, so IntersectionObserver won't fire there until a screenshot forces
  a frame. That's a test artifact, not a site bug.

## Tiny homes (`/tiny-homes`)

**Rule: a tiny home is any listing with `beds === 1` exactly.** It's computed by
`isTinyHome()` in `lib/tinyHomes.ts`. Never keep a hand-written list, so a new
1-bedroom home appears after a sync with no code change. The owner confirmed
on 2026-11-10 that one-bedroom park models count. As of that date there are
seven: The Smithville, The Coldspring, and five park models (The Woodville,
The Vidor, The La Vernia, The Whitehouse, The Van). The Mineola is a park model
with 2 bedrooms, so it isn't one.

What the rule drives:
- `/tiny-homes`: the grid (the shared `components/ListingCard.tsx`, also used
  by /browse), the "range from X to Y square feet" line, and the ItemList
  schema (name, url and image only; no offers, price or ratings). If no
  listing has one bedroom, the page shows an empty state.
- A "Tiny Homes" link next to Singlewide/Doublewide on /browse, and "Tiny
  homes" in the footer's Shop column.
- On 1-bedroom listing pages only: a "Tiny Home" label in the badge row, a
  "See all tiny homes" link, and "Tiny Home" in the meta title
  ("The Whitehouse — 1 Bed 1 Bath Tiny Home").

Content limits on `/tiny-homes` and the tab:
- Say "tiny homes" or "homes". Never "manufactured homes" or "HUD-code".
- No financing, setup, delivery or placement claims. They can't be verified
  for every listing, park models included. The page links to a quote
  request without claiming anything about it.
- Cash price only (`showPayment={false}`): no payment mode, no toggle, no
  payment markup in the HTML, whatever the visitor chose elsewhere. The owner
  hasn't confirmed financing claims for park models.
- No claims about who buys tiny homes or why, and no regulatory definitions.

The page is in the sitemap, in `llms.txt` under Key Offerings, and in
`validate_batch.py`'s required-schema check.

## Estimated payment disclosure (`lib/disclaimers.ts`)

**Every monthly payment amount on the site shows "est." and an info button,**
like "$950/mo est. (i)". This applies to monthly payments only, never to the
cash price. It started on 2026-11-10. Since 2026-11-13 payments only show in
payment mode (see "Cash price" below), with the line "Average estimate, with
insurance" under each one.

- **One source of text.** `PAYMENT_DISCLOSURE` in `lib/disclaimers.ts` holds
  the label ("est."), the dialog title and the body. Never copy the body into
  another file: `validate_batch.py` step 4b fails if any of its sentences
  appear outside `lib/disclaimers.ts`.
- **One component.** Render every payment with
  `<PaymentEstimate amount={...} />` (`components/PaymentEstimate.tsx`). Its
  info button is a real `<button type="button">` with
  `aria-label="About this estimated payment"`, `aria-expanded` and
  `aria-controls`. The dialog:
  - opens on tap or click, never on hover
  - is portaled to `<body>` at z-index 1100, above the promo and badge tags
    and the Spin-to-Win popup (1000)
  - closes on Esc, an outside tap or its Close button, and returns focus to
    the icon
  - doesn't lock scroll, so opening it never shifts the layout
  - has a 44px tap target around an 18px icon
  - hides the third-party chat widget while open (`body.bmh-pay-open`), the
    same as the video dialog: at 375px the chat greeting can otherwise cover
    the dialog's bottom and its Close button
- **Visible text too.** `<PaymentFootnote />` shows the full body under every
  card grid that can show a payment, and directly under the payment on a
  listing page, whenever payment mode is on. The disclosure is never only
  behind a click.
- **Where payments render:**
  - `/browse` and other `ListingCard` grids
  - the homepage's featured cards
  - listing pages: the price panel and the "More homes like this one" cards
  - city pages' "Homes to Get You Started" cards

  `/tiny-homes` never shows payments (`showPayment={false}`), by the owner's
  choice. Payments never appear in
  titles, meta descriptions, schema or `llms.txt`. The budget-filter options
  ("$750–$1,000/mo") are search ranges, not a home's payment, so they carry
  no label.
- **Cards are not links.** A `<button>` can't legally sit inside `<a>`, so
  every card with a payment is a `<div class="bmh-inv-card
  bmh-inv-card-stretch">`. The real link is on the title
  (`.bmh-card-link`), and its `::after` covers the whole card (z-index 3), so
  the card stays fully clickable. The info button sits above it (z-index 4)
  and also stops click propagation. Keep this pattern for any new card type.
- **Rendered check.** `validate_batch.py` step 11b fetches the homepage,
  `/browse`, `/tiny-homes`, every listing page and every
  checked city page. It fails if any "$N/mo" renders outside a `PaymentEstimate`
  wrapper with "est." and the button, or if a payment sits outside the
  payment-only container (`data-pm="pay"`), since cash is the default view.
  Budget `<select>` options are skipped.
- **No financing specifics.** Don't add a rate, term, down payment, lender,
  or included/not-included claim to the disclosure. The one exception is
  "The estimate includes insurance.", added on the owner's instruction on
  2026-11-13. On 2026-11-10 Notion's
  Interest Rate, Loan Term Years and Down Payment Est fields were empty for
  all 63 pages. If they get filled in, the wording has to be revisited to
  match before those numbers are shown anywhere.

## Cash price (`price`, `lib/priceMode.ts`)

**Every home shows its cash price by default, with a toggle to switch to the
estimated monthly payment.** Built 2026-11-13.

- **Data.** `price` in `lib/sampleListings.ts` is the cash price in dollars,
  hand-set from the owner's price sheet on 2026-11-13 (matched by display name
  and Notion Listing ID, never by slug). `sync:listings` never writes it, and
  `lib/notion.ts` (dev only) takes price and payment from the site file, so a
  sync or a local token can't revert it. Nothing is written to Notion.
  `monthlyPayment` values were not changed.
- **One component.** `components/ListingPrice.tsx` renders both versions of a
  price. CSS shows one, keyed on `<html data-price-mode>`:
  - cash (default): "$129,000" with the label "Cash price"
  - payment: `<PaymentEstimate>` ("$950/mo est. (i)") plus "Average estimate,
    with insurance"; homes with no payment show "Payment on request"
  - `cashOnly` (/tiny-homes): the cash price and nothing else

  Both versions use the same two-line box, so switching never moves a card.
  Used by `/browse` and `/tiny-homes` cards, homepage featured cards, related
  homes, city pages' Popular Homes cards (render time only;
  `lib/cityContent.ts` is untouched) and the listing page.
- **The choice.** `components/PriceModeToggle.tsx`, a native radio group styled
  as a segmented control (44px targets, arrow keys, focus ring, fits 375px),
  appears only on `/browse` and listing pages. It saves to localStorage
  (`thd-price-mode`, in try/catch) and is shared across pages and tabs. Never
  put it in the URL: that would create duplicate URLs.
- **No flash, no layout shift.** The server always renders cash. A tiny inline
  script in `app/layout.tsx` (`PRICE_MODE_BOOT_SCRIPT`) copies the saved choice
  onto `<html>` before first paint; `<html>` has `suppressHydrationWarning` for
  it. The toggle's selected segment is also styled from that attribute.
  Measured 2026-11-13: CLS 0 loading with "payment" saved, and 0 shifts when
  toggling on /browse at 375px and 1280px.
- **Footnote.** `<PaymentFootnote />` is payment-mode only
  (`.bmh-pm-pay-block`).
- **Sort and filter (/browse).** Sort options: Featured, Lowest price, Highest
  price, Size (largest first). Price sorts use what's shown: the cash price,
  or the payment, with "Payment on request" homes last in payment mode. The
  featured order (`lib/featured.ts`) holds in Featured only. Budget bands follow the mode:
  cash bands (Under $80,000 / $80,000–$99,999 / $100,000–$129,999 /
  $130,000+, chosen from the data: 10/19/11/17 homes on 2026-11-13; 11/18/11/17 since The Mineola went to $77,000 on 2026-11-18) or the original payment
  bands. Switching modes clears a band from the other mode.
- **Analytics.** Each toggle change sends GA4 `price_view_mode` with `mode`
  and `placement` (browse or listing).
- **Never:** offers, price or discount in schema; prices or payments in titles,
  meta descriptions or `llms.txt`; a ZIP or delivery estimate; an account
  gate; land wording. The detail page's pricing note reuses
  `/how-pricing-works` wording only.
- **Validator.** Step 4g fails if any listing has no cash price. Step 11g fails
  on "Call for price" (or "Contact for pricing"), on a price block without a
  default-visible cash price, on payment markup on `/tiny-homes`, and on
  prices in titles, meta descriptions, JSON-LD or `llms.txt`. Step 11b fails
  on a payment without "est." and the (i) button, or outside the payment-only
  container.

## What's included by price mode (`lib/includedItems.ts`)

**Rule (owner, 2026-11-18):** what a home's price includes depends on the
price mode.
- **Payment mode:** unchanged. Everything in the listing's `features` list,
  including Delivery and Setup, under the heading "Included in the estimated
  monthly payment".
- **Cash mode (the default):** the same list minus Delivery and Setup (and any
  item worded "delivered", "set up" or "turnkey"), under the heading "Included
  in the cash price", with one line under it: "Delivery and setup are quoted
  separately." That line is the owner's addition and can be struck by
  deleting `CASH_DELIVERY_NOTE`'s render in `ListingDetail.tsx`.
- Applies to all 57 homes, Cavco included. The stored `features` data is never
  changed; payment mode still reads it whole.

**How:** the listing page's "What's included" block
(`app/homes/[slug]/ListingDetail.tsx`) is the only per-home included list.
It uses the same switch as the prices: every item is in the server HTML;
Delivery/Setup items carry `data-pm="pay"` and `.bmh-pm-pay-li`, hidden by
CSS until `<html data-price-mode="payment">`. Cash is what the server renders
and what crawlers see; the saved mode applies before first paint, so nothing
shifts on load. `isDeliveryOrSetup()` / `CASH_EXCLUDED_RE` decide which items
are payment-only.

**Site-wide (2026-11-20):** the rest of the site now follows the same rule —
see the hard rule "The cash price covers the home" above. The city pages'
checklist is "Included in the Cash Price" (`CASH_PRICE_ITEMS`, no Delivery or
Setup) with `PRICE_RULE_STATEMENT` under it; the explainers, `/contact`,
footer ("Quality manufactured homes across Texas."), listing meta and
subtitle ("We Deliver Anywhere in Texas") and `llms.txt` were rewritten to
match. The homepage's service lines ("delivered and set up anywhere we
serve", "truly turnkey") were kept on purpose.

**Validator:** step 11h fails if a listing page's included list shows any
delivery/setup wording in cash mode (the server default), if payment mode is
missing any Delivery/Setup item from the listing's data, or if either
heading is missing.

## Archived sections (`lib/archived.json`)

**One switch per section.** `lib/archived.json` holds a boolean for each
archivable section. As of 2026-11-17 there are two: `"commercial": true` (a
page route, described here) and `"videos": true`, a feature flag with no
route (see "Listing videos"). While
a flag is true:
- **Links hidden:** the section's link is filtered out of the header nav
  (desktop and mobile both render `NAV_LINKS` in `components/Navbar.tsx`) and
  `app/sitemap.ts`, using `isArchivedPath()` from `lib/archived.ts`. Those
  were the only two places that linked to `/commercial`; the footer never
  did. If a link to an archived section is ever added anywhere, filter it the
  same way.
- **Temporary redirect:** `next.config.mjs` reads the same JSON file and adds a
  307 redirect (`permanent: false`) from the route to `/`. Never make it
  permanent (301/308): browsers and Google cache those, and that would undo
  the point of archiving.
- **Nothing deleted:** the page (`app/commercial/page.tsx`), its components and
  its content stay in the repo, unchanged.
- **Validator:** `validate_batch.py` step 11c fails if an archived route still
  appears in the nav, mobile menu, footer, sitemap or `/llms.txt`, or
  doesn't answer with a 307 to `/`.

**To restore Commercial:** set `"commercial": false` in `lib/archived.json`,
then commit and deploy. The nav link, the sitemap entry and the page come
back, and the redirect goes away.
- `/commercial` was never in the footer or `llms.txt`, so nothing returns
  there.
- `/commercial` wasn't in the validator's required-schema list, so nothing to
  restore there either.

**To archive another section:** add its key to `lib/archived.json`, add its
route to `ARCHIVED_ROUTES` in both `lib/archived.ts` and `next.config.mjs`,
and make sure every place that links to it filters with `isArchivedPath()`.

## Model year (`lib/modelYear.ts`)

**Every home shows model year 2027** (`MODEL_YEAR` in `lib/modelYear.ts`). On
2026-11-11 the 54 listings at `year: 2026` were changed to 2027 by editing
only the `year:` lines in `lib/sampleListings.ts`. It was not a find-and-replace:
- The Kountze's `sqft: 2026` is a square footage and stays.
- Every date stays as it is: `lastModified`, `dateModified`, the promo's
  `endsAt`, comments, and the footer's copyright year (computed at render
  time).
- No schema field carries the model year. Product schema has no
  model/production date.

**Where the year displays:**
- `/browse` and `/tiny-homes` cards (the `ListingCard` subtitle)
- the homepage's featured cards (spec row)
- "More homes like this one" cards (subtitle)
- the listing page's "Year" stat

No title, meta description, blog post or city-page copy mentions a model year.

**Notion and the sync:**
- The year field in Notion is **Year Built**, and it's blank on every page as
  of 2026-11-11.
- `sync:listings` never changes `year` on an existing listing. It only sets
  `year` when it creates a listing from `NEW_LISTINGS`: Notion's Year Built
  if filled, otherwise `DEFAULT_MODEL_YEAR` (2027). That was the calendar
  year until 2026-11-11, which would have stamped new listings 2026.
- `lib/notion.ts` (dev only, when `NOTION_TOKEN` is set) uses the same
  fallback via `MODEL_YEAR`.
- When the model year changes again, update `MODEL_YEAR`, `DEFAULT_MODEL_YEAR`
  in `scripts/sync-listings.ts`, `OUTDATED_MODEL_YEARS` in
  `validate_batch.py`, and the listings' `year:` lines.

**Validator:**
- Step 4c fails if any listing's year is in `OUTDATED_MODEL_YEARS` (2026).
- Step 11d fails if any card on `/`, `/browse`, `/tiny-homes` or a listing
  page, or any listing page's Year stat, shows a year different from that
  listing's own.

## /browse sizing on large screens (`.bmh-wide-inventory`)

`/browse` and `/tiny-homes` (both use `components/ListingCard.tsx`, whose
markup is the shared `components/InventoryCard.tsx`) are wrapped
in `.bmh-wide-inventory`. Its CSS lives at the end of `app/globals.css` and
applies **only at min-width 1024px**. Phones and tablets are unchanged, and
375px, 768px and 1024px measured identically before and after on 2026-11-11.
City pages, the homepage and related-home cards keep the normal
1200px container and card sizes.

| Width | Container | Side padding | Columns | Card width (before → after) |
|---|---|---|---|---|
| 1024px | 1720px max | 32px | 3 | 304 → 304 |
| 1280px | 1720px max | 32px | 3 | 363 → 389 |
| 1440px | 1720px max | 48px | 3 | 363 → 432 |
| 1599px | 1720px max | 48px | 3 | 363 → 485 |
| 1600px | 1720px max | 48px | 4 (28px gap) | 363 → 355 |
| 1920px+ | 1720px (capped) | 48px | 4 | 363 → 385 |

At 1280px and up, card text is about 10–15% larger:
- title 22 → 25px (`.bmh-listing-card-title`, which replaced `ListingCard`'s
  inline `fontSize: 22`)
- subtitle 14 → 15.5px
- specs 13 → 14.5px
- price/payment 28 → 31.5px
- "est." 13 → 14.5px

Body padding grows slightly at the same breakpoint.

**Photos:**
- The first 4 card photos load with `priority` (eager), since the widest row
  has 4 columns. The rest stay lazy.
- Cards keep a fixed 3:2 box, so there's no layout shift (measured 0).
- No photo is upscaled at 1x: the smallest first-photo source is 768px (The
  Giddings), and the widest card is 485px.
- On 2x (Retina) screens at 1440–1599px wide, The Giddings (768px source) and
  The Sealy (954px) are slightly under 2x. Replacing those two first photos
  with ~1000px+ sources would fix it.
- `next.config.mjs` serves images unoptimized, so `sizes` doesn't change which
  file loads.

## Listing URLs (`lib/listingSlugs.ts`)

**Format.** Every home lives at
`/homes/<name>-texas-<beds>-bed-<baths>-bath[-<type>]`
(`LISTING_SLUG_RE` in `lib/listingSlugs.ts`), e.g.
`/homes/sulphur-springs-texas-3-bed-2-bath-double-wide`.
- **`<name>`:** the home's display name when the slug was assigned:
  lowercase, "The" dropped, spaces as hyphens. Homes named after towns are
  intended. A manufacturer name (marathon, fleetwood, cavco…) is never
  allowed.
- **`<type>`:** comes from Notion, never inferred from size.
  - `tiny-home`: 1 bedroom and "Park Model" in **Key Features EN** (The
    Whitehouse, La Vernia, Vidor, Woodville, Van)
  - `single-wide` / `double-wide`: from Notion's **Type**
  - **no type word:** Type is blank (The Shepard), or it's a park model with
    2+ bedrooms (The Mineola)
- **Collisions:** if two homes would get the same slug, the sync stops with an
  error. Never add a suffix or number; ask a human.

**Frozen.** A slug never changes once assigned, not even when the home is
renamed. On 2026-11-12, The Rosenburg was renamed The Rosenberg before its
slug went live, so its slug uses the corrected spelling. Notion still said
"Rosenburg" then, and the sync copies names from Notion, so Notion must be
fixed too. A slug is deliberately not checked against the current display
name.
- `sync:listings` matches homes by `notionId` only and never writes `slug`.
- It builds a new home's slug itself (`newListingSlug()`) from Notion's Name,
  Bedrooms, Bathrooms, Type and Key Features EN.

**Redirect policy.**
- **One legacy slug per home:** each listing's `legacySlugs` holds its
  original slug (`marathon-…`, `fleetwood-…`, `jade-…`, `jasper-…`, `2876-…`).
- **One hop:** `next.config.mjs` reads `lib/sampleListings.ts` and adds a 308
  (`permanent: true`) from each `/homes/<legacy>` straight to `/homes/<slug>`.
  There are no chains, and the query string is kept.
- **Exact paths only:** photo folders that share an old slug's name are
  unaffected.
- **Never delete a legacy slug.** If a live slug ever has to change, the old
  one moves into `legacySlugs`.
- **Size:** 57 redirects. That's small for Vercel; after the first deploy,
  confirm in the build output that the redirects were accepted.

**What uses slugs:**
- **Built from `listing.slug`, so they follow automatically:** links, cards,
  the sitemap, `/tiny-homes` ItemList, breadcrumbs and schema.
- **Canonical and og:url:** listing pages set both to their own URL. Before
  this change the site-wide canonical pointed listing pages at the homepage.
- **Configs keyed by slug, re-keyed to the new slugs:**
  - `lib/promo.ts`
  - `lib/badges.ts`
  - `IMAGE_LOCK`, `PINNED_IMAGES` and `KEEP_IMAGES` in the sync
- **Popular Homes:** `lib/cityContent.ts` and `write_city_content.py` keep old
  slugs and are not edited. City pages resolve them with
  `findListingByAnySlug()` (`lib/listingLookup.ts`). The namesake rule
  (a home named after a town isn't shown on that town's page) is applied by
  title when cards are assigned, so it doesn't depend on slugs.
- **`lib/notion.ts`** (only when `NOTION_TOKEN` is set): takes slugs from the
  site data by `notionId`, never from Notion's Slug field. With a token, all
  57 homes appear at their new URLs. But Notion mode still gives 36 homes no
  photos, so don't add the token to Vercel.

**Validator:**
- Step 4e fails on:
  - a slug that doesn't match the format
  - a manufacturer name in a slug
  - any reused slug (current or legacy)
  - a Popular Homes slug that doesn't resolve
- Step 11e fails if:
  - a legacy URL isn't exactly one 308 to its new URL with the query string
    kept
  - a listing page lacks a self-referencing canonical or og:url
  - any page links to a legacy slug
  - the sitemap lists a legacy slug or misses a current one

## Listing videos (`youtubeId`)

**Archived since 2026-11-17: `"videos": true` in `lib/archived.json`.** Nothing
below shows on the site while that flag is on. Restoring the videos is one
edit: set it to `false`, validate, commit and deploy.
- **What the flag does:**
  - `components/ListingCard.tsx` and `app/homes/[slug]/ListingDetail.tsx`
    load the chip and the player only through `next/dynamic`, and only when
    `VIDEOS_ARCHIVED` (`lib/archived.ts`) is false. With it on, no chip, no
    dialog, no player and no reserved space render, and that code is never
    fetched, so no `video_play` event can fire and the dialog's chat-widget
    hiding is inert.
  - `app/homes/[slug]/page.tsx` adds no VideoObject schema.
  - `fetchAllListings()` and `fetchListingBySlug()` in `lib/notion.ts` return
    listings without `youtubeId`, so no video ID, YouTube URL or even the
    word "youtube" reaches the HTML or client props.
- **What stays:** all the video code, the `youtubeId` data in
  `lib/sampleListings.ts`, `lib/youtube.ts`, `lib/videoMeta.ts`, the CSS, and
  the sync's reading of a Notion "YouTube URL" property. Notion is unchanged.
- **Not routes:** "videos" is a feature flag, so it has no entry in
  `ARCHIVED_ROUTES`, no redirect, and step 11c skips it
  (`ARCHIVED_FEATURES` in `validate_batch.py`).
- **Matterport 3D tours are separate** and unaffected.
- **Validator:** with the flag on, step 11f becomes "Listing videos archived":
  it fails if `/`, `/browse`, `/tiny-homes`, the sitemap, any listing page or
  any checked city page contains a Video chip, "Watch video", a YouTube
  iframe, VideoObject, an `embedUrl` or the string "youtube", or if
  `llms.txt` mentions YouTube. With the flag off it runs the original checks
  below. Step 4f (valid IDs) runs either way, since the data stays.

The rest of this section describes the feature as it works with the flag off.

**Data.**
- A listing stores only the 11-character YouTube video ID in `youtubeId`,
  never a URL or `?si=`/tracking parameters. `lib/youtube.ts` extracts IDs.
- As of 2026-11-12, four homes have Shorts: The Lockhart (BMH-1), The Sealy
  (BMH-19), The Rosenberg (BMH-20) and The San Saba (BMH-21). Videos are
  matched to homes by display name and Notion Listing ID, never by slug.
- **The sync:** `sync:listings` reads a Notion property named
  **"YouTube URL"**. It sets `youtubeId` only when that property has a value,
  and never clears an existing one.
  - That property didn't exist on 2026-11-12, so the sync does nothing with
    videos for now.
  - Notion does have a stray, empty URL column named
    `https://youtube.com/shorts/TGmZiohzt_8?si=…`. It's ignored.

**Nothing from YouTube loads with the page.**
- The server sends no iframe, no YouTube script and no YouTube thumbnail.
- The player (`youtube-nocookie.com` embed, `autoplay=1&playsinline=1&rel=0`,
  vertical 9:16, max 85vh) is created only after the visitor taps.
- **Cards** (`components/ListingCard.tsx`, so `/browse` and `/tiny-homes`):
  - A "Video" chip sits bottom-left on the photo. Badges are top-left, and
    the name, specs and payment are below the photo, so nothing is covered.
  - It's a `<button type="button">` with `aria-label="Watch video of <name>"`
    and a 44px tap target.
  - Like the payment (i) button, it sits above the stretched title link
    (z-index 4) and stops the click, so it never opens the listing.
  - It opens a portaled dialog with the player, which closes on Esc, an
    outside tap or Close, and returns focus to the chip. The dialog has a
    "Watch on YouTube" link and a "View this home" link.
- **Listing pages:** "Watch <name>" below the gallery, with a reserved 9:16
  box and a play button that swaps in the iframe on tap.
- **City-page, homepage and related-home cards don't get the chip.**

**Analytics:** each play sends a GA4 `video_play` event with
`listing_id` (`listing.id`), `video_id` and `placement` (card or listing), via
`sendGAEvent`. For these four homes, `listing.id` equals the Notion Listing ID.
For 44 other homes the site id differs from Notion's, so check that before
relying on `listing_id` for a new video.

**Schema:**
- VideoObject goes on a listing page only when `lib/videoMeta.ts` has that
  video's real title, thumbnail and uploadDate, read from the video's own
  YouTube page. Titles are verbatim, so The Rosenberg's still says
  "Rosenburg".
- Never invent these fields, and never put video schema on `/browse`.

**Validator:**
- Step 4f fails on a `youtubeId` that isn't exactly 11 valid characters.
- Step 11f fails on:
  - a YouTube iframe in the server HTML of `/browse`, `/tiny-homes` or any
    listing page
  - a video chip without its aria-label
  - a chip count that doesn't match the number of videos
  - VideoObject schema on `/browse`

## Land-Home Packages (`lib/packages.ts`, flag in `lib/features.json`)

**What:** a Land-Home Packages category (owner, 2026-11-21). Texas Homes
Direct sells land-home packages across Texas; current inventory is three
Floresville, Texas packages, one per lot. This replaces the old "homes only,
no land" rule **for this section only** — every other page stays homes-only.

**Flag:** `lib/features.json` `"landHomePackages"` (read via
`lib/features.ts`). While false: no "Land-Home Packages" tab in the header
(desktop + mobile menu) or the footer's Shop column, every route below 404s
(`notFound()`), and nothing is in the sitemap or `/llms.txt`. Shipped ON
2026-11-21 (owner: "ship it"); set it to false to hide the whole section again.
The `/api/chat` advisor's step 3 also offers land-home packages (across Texas,
three currently in Floresville) — keep it in step with this section.

**Routes:** `/land-home-packages` (Texas pillar/hub),
`/land-home-packages-floresville-tx` (the three packages as cards), and
`/land-home-packages/<slug>` for each package. Slugs are frozen once live.
When the acreage changed on 2026-11-24 (owner: the parcels are 1.20, 1.05
and 0.75 acres, as on the aerials), two new slugs were added and the old
ones moved to the package's `legacySlugs`, which `next.config.mjs` turns into
exact-path 308s straight to the new slug (it throws on a chain):
`…-1-3-acres-…` → `…-1-20-acres-…` and `…-4-bed-2-bath-1-2-acres-…` →
`…-3-bed-2-bath-1-05-acres-…` (on 2026-11-25 the 1.05-acre package's home
became 3 bed, so its slug changed; its never-published 4-bed 1.05 URL has no
redirect). Nothing on the site links to a legacy slug. Acreage displays as
"1.20-acre".

**Data:** `lib/packages.ts` — acreage, cash price and est. monthly payment
per package, in the owner's order. Packages are NOT listings: not in
`lib/sampleListings.ts`, `/browse` or the homes' filters.

**Fixed-values rule (each package's home, owner 2026-11-25):** each package's
`home` (beds, baths, sq ft, wide type) was COPIED as literals from a real
listing: 1.20 ac The San Saba (BMH-21: 4 bed, 2 bath, 2,280 sq ft), 1.05 ac
The Sealy (BMH-19: 3 bed, 2 bath, 1,680 sq ft), 0.75 ac The Austin (BMH-93:
4 bed, 2 bath, 1,493 sq ft), all new Double Wides. Never import them from the
listings, so edits there can't change the packages. Never use those homes'
names, prices, payments, tours, features, descriptions, years or
manufacturers, and never name or link to them on land-home pages. The spec
row, cards, description, FAQ and metas all fill in from `home`; the
Floresville page and hub speak of "3 or 4 bedrooms" across the lots. Never
state the San Saba plan's option rooms or extra bath.

**Lot description (owner, 2026-11-24):** `components/landHome/PackageDescription.tsx`
renders, in order: the lead line, "This 1.20-acre lot on FM 536 comes with a
brand new 4 bed, 2 bath double wide that's move-in ready.", the approximate
location list, the school line, the included list and "Financing available."
(plain text, no link). Package pages show it below the price block and
above "Choose your own home"; the Floresville page shows it for all three
lots. The facts live in `lib/packages.ts` (`FLORESVILLE_FACTS`, shared; a
lot that differs overrides one value). `FM 536` is a road name: visible body
text on the Floresville and package pages only, never in titles, metas,
schema, alt text, `llms.txt` or the sitemap; no house number, coordinates
or map. The school line keeps its year (`SCHOOL_RATING_YEAR`, TEA 2026: B;
2023–2025 were C). Icons are inline SVG with aria-hidden; no emoji. Never
"turnkey" on land-home pages (validator 13i).

**Unknown-facts rule:** use only the owner's facts (statewide land-home
sales; three Floresville packages; all utilities; a 4-bed, 2-bath home shown
that the buyer can swap for their own; acreage, price, payment; the lot
description above).
Never state or infer: builder, model, manufacturer or HUD status; what
"turnkey" or "all utilities" covers beyond those words; what the monthly
estimate includes or assumes (term, rate, down payment, taxes, insurance,
delivery, setup); what changes if the buyer picks another home; which homes
fit which lot; addresses, dimensions or lot features; financing types;
delivery or move-in timing; county facts. No "includes/excludes delivery and
setup", no "what's included" list beyond the owner's included list, no utility bid after a site visit (except
the hub's owner-specified comparison row and its "how is this different"
FAQ, which describe buying a home alone). On these pages say "home" and
"double wide" — never "mobile home", "manufactured home" or "HUD". Floresville
is only where the properties are, never an office or showroom. No prices or
payments in any FAQ answer, title, meta description, schema or `llms.txt`.

**Photo rule (2026-11-24, replaces 2026-11-21):** all files are copies under
neutral names in `public/land-home/`, each at most 800KB; originals are never
edited. In `lib/packages.ts`:
- **Head image (`image`) = a front render**, an illustration of an example
  home on the lot: 1.20 ac `example-render-3.jpg`, 1.05 ac
  `example-render-2.jpg`, 0.75 ac `example-render-1.jpg` (swapped 2026-11-25) (2000×1116 copies of
  the owner's 2752×1536 renders, never cropped or retouched; a faint "©" mark
  is baked into the road and stays). **NOT CLEARED TO SHIP until the owner
  confirms the image rights.** A visible "Illustration" badge everywhere a
  render appears (cards, gallery, thumbnails); on the package page, the
  caption "Illustration. Home shown is an example. Not the actual property."
- **Aerials:** `parcels-aerial-empty.jpg` (owner's file, native 1024×572,
  disclaimer baked in) is always uncropped (object-fit: contain), never
  overlaid, with its disclaimer as real text directly beneath.
  `parcels-aerial-homes.jpg` (1672×941, JPEG q82 of the owner's PNG) always
  has the "Illustration" badge and its caption beneath. Tapping either opens
  it at native size in a lightbox (Close button, Esc). Alt text: "Aerial
  illustration of the three Floresville parcels". The Floresville page's
  "The Parcels" section shows both, two-up on desktop and stacked on phones.
- **Gallery (`packageGallery`, owner 2026-11-25):** render, empty aerial,
  homes aerial, then ALL of that package's own home's usable interior photos
  (every interior in the database at 900px wide or more, minus duplicates,
  bare rooms, empty versions of furnished rooms, and any photo showing the
  home builder's name, a model name, a HUD or certification tag, a barcode
  label, people or license plates; appliance and window-maker logos and
  stickers are allowed), grouped living room, kitchen, dining, primary bedroom,
  primary bath, other bedrooms, other baths, laundry, other; then its floor
  plan last. Files: display copies `lot-<acres>-interior-NN.jpg` (at most
  1600px wide and 400KB, never upscaled) and `…-thumb.jpg` (240px, at most
  40KB); floor plans `lot-<acres>-floor-plan-display.jpg`. Alt text "Example
  home <room>", numbered when a room repeats. Interiors are captioned
  "Example homes shown. You can choose your own home."; the floor plan adds
  "Example floor plan. Dimensions are approximate and options may not be
  included." A package page never loads or lists another package's files
  (validator 13j: per-package manifest by the `lot-<acres>-` prefix, plus a
  scan of the whole HTML). Loading: only the render loads up front (high
  priority); the strip loads thumbnails only, lazily; a large image loads
  when selected and the next one is then preloaded. The strip scrolls with
  arrow buttons; the counter reads "3 / 14".
  `components/landHome/LandHomeGallery.tsx`: large image plus thumbnail
  strip, arrow keys, swipe; no image drawn larger than its natural size.
- No filename, alt text or caption names a home or manufacturer, and the
  source homes are never named or linked. Cards keep the "Example home" tag.
  Schema has no image fields and pages have no og:image.
  Product/Offer/price/address/geo stay banned.
- Validator step 13j enforces all of this (and 13e allows the owner's lot
  facts on the Floresville and package pages only).

**Cards and grid:** `components/landHome/PackageCard.tsx` renders the retail
card (`components/InventoryCard.tsx`, shared with the homes' `ListingCard`):
photo with a "Land-Home Package" badge, an "Example home" tag and an
"Illustration" badge, title, location label (`locationLabel`,
e.g. "Floresville, TX"), spec row (bd, ba, sqft, wide type, acres), price.
`PackageGrid` sizes it like /browse (pages are wrapped in
`.bmh-wide-inventory`): 1/2/3 columns as on /browse, enlarged text from
1280px; with 3 or fewer packages it stays at 3 columns from 1600px
(`.bmh-inv-grid-max3`), 4 once more exist. First row eager, rest lazy.
A package in another city joins the hub grid just by adding it to
`PACKAGES` with its own `city`, `locationLabel` and `locationPath`.
Packages never appear on /browse or in the homes' filters or counts.

**Hub order (`/land-home-packages`):** H1 + one-line subline → strip
(Lot and home together · All utilities · Choose your own home) → Current Inventory (toggle
+ all package cards + "Browse by location") → definition → How It Works →
FAQ → CTAs → the "home alone vs. land-home package" comparison, always last.
Hub copy is statewide: Floresville appears only in the inventory (cards,
location labels, the subline's current-inventory sentence), the
comparison's example column and one FAQ. Its title, meta and H1 never say
Floresville.

**Price:** `components/landHome/PackagePrice.tsx` uses the homes' cash/payment
switch (same `<html data-price-mode>`, same localStorage key, same two-line
box — no layout shift). Cash (default): "Cash price $249,000". Payment:
"$2,200/mo est." + (i) + footnote, using `PACKAGE_PAYMENT_DISCLOSURE` in
`lib/disclaimers.ts` — the homes' base wording WITHOUT the insurance sentence
and WITHOUT any delivery, setup or site-work statement, marked
[NEEDS LENDER/COMPLIANCE APPROVAL]. `PaymentEstimate` / `PaymentFootnote`
take an optional `disclosure` prop; the homes use the default, unchanged.

**SEO/AEO:** hub and Floresville page each have an answer-first 40–60-word
definition, FAQs (answer-first, 40–60 words, in the HTML), BreadcrumbList,
FAQPage, WebPage (speakable + dateModified) and an ItemList of the packages
(name + url only). Package pages: BreadcrumbList + WebPage, short copy, a
unique title and first sentence by acreage; the shared detail lives on the
Floresville page. Pages override the layout's keywords and twitter text
(those say "manufactured homes"). Internal links: hub ↔ Floresville ↔
packages, plus `/browse`, `/cities`, `/mobile-homes-floresville-tx`. Never
link to `/how-pricing-works` or `/whats-included-in-setup` (they describe
buying a home alone).

**`/llms.txt`** is now served by `app/llms.txt/route.ts` from `lib/llmsTxt.ts`
(moved from `public/llms.txt` so the Key Offerings line can follow the flag;
with the flag off the output is byte-for-byte the old file). Edit
`lib/llmsTxt.ts`, not `public/`.

**Nav:** "Land-Home Packages" sits after Inventory. With the tab on, the
header gets `.bmh-nav-lh`: the logo can't shrink, and between 961px and
1180px the gaps tighten (link gap 18px) so all six tabs stay on one line.

**Analytics:** GA4 events `land_home_nav_click` {placement: header |
mobile_menu | footer} and `land_home_cta` {cta: quote | finance | phone |
browse_homes | phone_choose_home, page}, via `sendGAEvent`.

**Pre-existing land wording outside the section (allowlisted by exact text
in step 13b, owner said leave them):** Fairfield's stored FAQ ("the land and
home you choose") and a blog post ("The home and land must be…"). `/contact`,
`/calculator` and Schulenburg had contradicting land wording and were fixed
on 2026-11-21 (d10b170); they're no longer allowlisted.

**Validator (steps 13a–13h, run inside `--all`):** the run checks the
committed flag-off state, then switches the flag on (restoring
`lib/features.json` exactly afterwards) and checks: 13a flag off is clean;
13h tab in header/mobile/footer, pages in sitemap and llms.txt; 13b land
wording only in the new section; 13c schema, canonicals, og:url, titles, one
H1, no image/price markup; 13d no new FAQ question repeats any other on the
site (schema, visible FAQs and stored city copy; similarity < 0.80); 13e none
of the unknown or banned terms on the new pages; 13f every package payment
has est., the (i) button, `data-disclosure="package"` and the package
footnote; 13g photos use only the approved `/land-home/` image(s) from
`lib/packages.ts` (≤800KB), no image file/alt/markup names a home or
manufacturer, no "coming soon", no og:image; 13i hub order (inventory before
the definition, comparison last), hub title/meta/H1 without "Floresville",
ItemList without image, no package on /browse; plus the cash-price claims
check on the new pages.

## No finance application and no old business name (owner, 2026-12-10)

The site has no finance application and no "free mortgage analysis" /
pre-approval offer. Removed: the `/calculator` page ("Free Pre-Approval"
nav tab, footer "Financing" link, the homepage "Voted best financing in TX"
hero card), every link and button to the Cirrus credit application
(`CIRRUS_URL`, `creditapp.cirrussolutions.com`), and every "free mortgage
analysis" / "no credit pull" / pre-qualification line in pages, FAQs, metas,
blog posts, city copy (`scripts/write_city_content.py`, regenerated) and
`llms.txt`. `/calculator` 308-redirects to `/contact` (`next.config.mjs`).
A CTA that needs a next step points to Contact us or (830) 381-1309. On
land-home pages, financing is the plain sentence "Financing available."
with no lender, rate, down payment, credit score or term in the financing
block. The business name is "Texas Homes Direct" only: never "South Texas
Home Center", "STHC" or "South Texas" as a stand-in for it ("South Texas"
as a region is fine). Never name Porch Pass. Validator step 15 checks every
sitemap page, the land-home pages, their JSON-LD, the sitemap and `llms.txt`
for the old name, STHC, Porch Pass, the finance-application link and links
to /calculator, and the /calculator redirect.

## Fonts (`tailwind.config.ts`)

Tailwind's `font-sans` (on `<body>`) and `font-display` use the design
system's `--font-sans` stack from `app/globals.css`, like every other
sans-serif element. Until 2026-11-21 they read next/font's `--font-inter` /
`--font-montserrat`, but Vercel builds give the `<html>` class and the CSS
different next/font hashes, so those variables were never defined and text
without its own font fell back to Times. Known and not yet fixed: no web font
actually loads on the live site — the Google Fonts `@import` in
`globals.css` lands after other rules in the built CSS, so browsers ignore
it, and the next/font files are preloaded but unused. Serif text renders in
the `--font-serif` fallbacks and sans text in the system font.

## Analytics

Google Analytics 4 (`G-TEY2WEP5QP`) is installed **once**, in
`app/layout.tsx`, via `<GoogleAnalytics gaId="..." />` from
`@next/third-parties/google`. Never add a second GA/gtag tag — not per page,
not as a raw `<script>` snippet, not through another component — duplicate
tags double-count pageviews. The official component is used instead of the
raw snippet specifically because the App Router navigates client-side and a
plain gtag snippet misses those pageviews; the component fires a `page_view`
on each route change. It loads via an `afterInteractive` script, so it
doesn't block rendering. Verified live on 2026-10-06: a `page_view` hit to
`google-analytics.com/g/collect` on initial load and another on client-side
navigation to `/browse`, with exactly one `gtag/js` tag on the page.

## Deploys and infrastructure

- **Deploy = push to `main`.** The repo is connected to Vercel, which
  auto-deploys every push to `main` to production. There is no separate
  deploy command. Per the batch workflow, still only push on fresh,
  explicit instruction.
- **Deploy time varies from about 20 seconds to several minutes** (it has
  occasionally run longer). Don't conclude a deploy failed because the
  first check shows the old version — poll the live URL for something that
  changed (e.g. a loop with a 20s sleep) until it appears.
- **The apex-to-www redirect is a Vercel dashboard setting, not repo
  code.** `texashomesdirect.com` → `www.texashomesdirect.com` (and the
  http→https upgrade) are handled by Vercel's domain configuration, not
  `next.config.mjs`. Search Console showed homepage impressions split
  across `http://texashomesdirect.com/` and `https://www.texashomesdirect.com/`
  because of how that chain behaves. **Don't try to fix this in the
  repo** — a code-level redirect wouldn't apply to it. Its current status
  is for the owner to confirm in the Vercel dashboard.

## Shell gotchas (this environment)

- **There is no `timeout` command** (macOS doesn't ship GNU `timeout`). For
  a bounded wait, use a `for` loop with `sleep`, or the Bash tool's own
  `timeout` parameter.
- **The shell is zsh, not bash.** Differences that have bitten real
  commands here: an unmatched glob (e.g. `grep --include=*.ts`) is a hard
  error in zsh ("no matches found") instead of passing the literal through
  — quote globs; `declare -A` associative arrays and some `${...}`
  expansions behave differently or fail with "bad substitution"; and an
  array-in-a-loop pattern once caused commands like `curl` to report "command
  not found". When in doubt, avoid arrays — use plain separate commands, a
  `while read` loop, or write a small Python script instead.

## Known repo history worth knowing

- `app/locations/[city]/*` (an older, separate city-page system with
  fabricated county-regulation and market-ranking claims) was deleted and
  301-redirected (via `next.config.mjs` → `permanent: true`, which Next
  emits as 308, equivalent for SEO purposes) to the corresponding
  `/mobile-homes-[slug]-tx` pages. Don't recreate anything under
  `/locations`.
- `lib/blogPosts.ts` had the same class of issues (invented county lists,
  a real bill number — SB 785 — misattributed to the wrong law). If you
  touch blog content, apply the same hard rules above.
- `app/api/chat/route.ts` (the AI sales chatbot) previously instructed the
  model to fabricate a competitor price comparison and county-inventory
  scarcity claims. That's fixed; if this file is touched again, the same
  hard rules apply to its system prompt.
