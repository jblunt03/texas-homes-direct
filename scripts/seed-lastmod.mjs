/**
 * One-off seeder for sitemap lastmod dates. Not part of the build.
 * Needs a full git history (do not run on a shallow clone).
 *
 *   node scripts/seed-lastmod.mjs          # print dates
 *   node scripts/seed-lastmod.mjs --write  # write them into the data files
 *
 * Run from the repo root, before the date fields exist. A later --write
 * would treat the seed commit itself as a content edit. After seeding,
 * bump dates by hand; scripts/check-lastmod.mjs enforces that.
 *
 * Sources (last non-merge commit), per the IndexNow / lastmod spec:
 *   static routes — git log of the route file
 *   cities — latest of the city's block in lib/cityContent.ts,
 *     lib/cityDeepening.ts, lib/seoBatch4.ts (metro pages), and the
 *     city() call in lib/cities.ts
 *   land-home packages — the package object plus the consts it names
 *   hub / Floresville — the route file
 */
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import fs from 'node:fs'

const exec = promisify(execFile)
const write = process.argv.includes('--write')

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

async function gitDate(args) {
  try {
    const { stdout } = await exec('git', ['log', '-1', '--no-merges', '--format=%cs', ...args], {
      maxBuffer: 16 * 1024 * 1024,
    })
    const line = stdout.split('\n').map((s) => s.trim()).find((s) => /^\d{4}-\d{2}-\d{2}$/.test(s))
    return line || null
  } catch {
    return null
  }
}

function latest(dates) {
  let best = null
  for (const date of dates) {
    if (date && (!best || date > best)) best = date
  }
  return best
}

async function pool(items, n, fn) {
  const out = new Array(items.length)
  let cursor = 0
  async function worker() {
    while (cursor < items.length) {
      const index = cursor++
      out[index] = await fn(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, worker))
  return out
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length
}

function matchingBracket(text, openIndex, open, close) {
  let depth = 0
  for (let i = openIndex; i < text.length; i++) {
    if (text[i] === open) depth++
    else if (text[i] === close) {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function keyRanges(text, marker) {
  const markerAt = text.indexOf(marker)
  if (markerAt < 0) return []
  const brace = text.indexOf('{', markerAt)
  const end = matchingBracket(text, brace, '{', '}')
  if (end < 0) return []
  const obj = text.slice(brace, end + 1)
  const keys = []
  const re = /\n  '?([a-z0-9-]+)'?: \{/g
  let match
  while ((match = re.exec(obj))) keys.push({ slug: match[1], at: brace + match.index })
  return keys.map((key, i) => {
    const start = key.at + 1
    const stop = i + 1 < keys.length ? keys[i + 1].at : end
    return { slug: key.slug, startLine: lineOf(text, start), endLine: lineOf(text, stop) }
  })
}

function constRange(text, name) {
  const re = new RegExp(`^(export )?const ${name}\\b`, 'm')
  const match = re.exec(text)
  if (!match) return null
  const start = match.index
  const rest = text.slice(start + match[0].length)
  const next = rest.search(/\n(?:export )?(?:const|function|interface|type|class) /)
  const end = next < 0 ? text.length - 1 : start + match[0].length + next
  return { startLine: lineOf(text, start), endLine: lineOf(text, end) }
}

function publishedCities(text) {
  const cities = []
  const re = /city\(\s*'([^']+)'\s*,\s*'[^']+'\s*(?:,\s*(true|false))?/g
  let match
  while ((match = re.exec(text))) {
    if (match[2] === 'true') cities.push({ name: match[1], slug: slugify(match[1]) })
  }
  return cities
}

const STATIC_FILES = {
  '/': 'app/page.tsx',
  '/browse': 'app/browse/page.tsx',
  '/calculator': 'app/calculator/page.tsx',
  '/contact': 'app/contact/page.tsx',
  '/testimonials': 'app/testimonials/page.tsx',
  '/manufactured-vs-mobile-home': 'app/manufactured-vs-mobile-home/page.tsx',
  '/how-pricing-works': 'app/how-pricing-works/page.tsx',
  '/whats-included-in-setup': 'app/whats-included-in-setup/page.tsx',
  '/tiny-homes': 'app/tiny-homes/page.tsx',
  '/cities': 'app/cities/page.tsx',
  '/blog': 'app/blog/page.tsx',
}

async function rangeDate(file, range) {
  if (!range) return null
  return gitDate(['-L', `${range.startLine},${range.endLine}:${file}`])
}

const citiesText = fs.readFileSync('lib/cities.ts', 'utf8')
const contentText = fs.readFileSync('lib/cityContent.ts', 'utf8')
const deepeningText = fs.readFileSync('lib/cityDeepening.ts', 'utf8')
const batchText = fs.readFileSync('lib/seoBatch4.ts', 'utf8')
const packagesText = fs.readFileSync('lib/packages.ts', 'utf8')

const contentRanges = new Map(keyRanges(contentText, 'export const CITY_CONTENT').map((r) => [r.slug, r]))
const deepeningRanges = new Map(keyRanges(deepeningText, 'const CITIES').map((r) => [r.slug, r]))
const metroRanges = new Map(keyRanges(batchText, 'const METROS').map((r) => [r.slug, r]))
const published = publishedCities(citiesText)

const cityDates = {}
let done = 0
await pool(published, 8, async (city) => {
  const dates = await Promise.all([
    rangeDate('lib/cityContent.ts', contentRanges.get(city.slug)),
    rangeDate('lib/cityDeepening.ts', deepeningRanges.get(city.slug)),
    rangeDate('lib/seoBatch4.ts', metroRanges.get(city.slug)),
    gitDate(['-G', `'${city.name}'`, '--', 'lib/cities.ts']),
  ])
  let date = latest(dates)
  if (!date) date = await gitDate(['--', `app/mobile-homes-${city.slug}-tx/page.tsx`])
  if (!date) throw new Error(`No git date for ${city.slug} (${dates.join(', ')})`)
  cityDates[city.slug] = date
  done++
  if (done % 25 === 0) console.error(`cities ${done}/${published.length}`)
})

const staticDates = {}
for (const [path, file] of Object.entries(STATIC_FILES)) {
  const date = await gitDate(['--', file])
  if (!date) throw new Error(`No git date for ${file}`)
  staticDates[path] = date
}

const hubUpdated = await gitDate(['--', 'app/land-home-packages/page.tsx'])
const floresvilleUpdated = await gitDate(['--', 'app/land-home-packages-floresville-tx/page.tsx'])
if (!hubUpdated || !floresvilleUpdated) throw new Error('Missing land-home page date')

function packageObjects(text) {
  const marker = text.indexOf('export const PACKAGES')
  const open = text.indexOf('[', text.indexOf('=', marker))
  const close = matchingBracket(text, open, '[', ']')
  const body = text.slice(open, close + 1)
  const objects = []
  const re = /\n  \{/g
  let match
  while ((match = re.exec(body))) {
    const abs = open + match.index + 1
    const brace = text.indexOf('{', abs)
    const end = matchingBracket(text, brace, '{', '}')
    const chunk = text.slice(brace, end + 1)
    const slug = (chunk.match(/slug:\s*'([^']+)'/) || [])[1]
    const names = [...chunk.matchAll(/\b([A-Z][A-Z0-9_]+)\b/g)].map((m) => m[1])
    objects.push({
      slug,
      startLine: lineOf(text, brace),
      endLine: lineOf(text, end),
      names: [...new Set(names)],
    })
  }
  return objects
}

const packageDates = {}
for (const pkg of packageObjects(packagesText)) {
  const dates = [await rangeDate('lib/packages.ts', pkg)]
  for (const name of pkg.names) {
    dates.push(await rangeDate('lib/packages.ts', constRange(packagesText, name)))
  }
  const date = latest(dates)
  if (!date) throw new Error(`No git date for package ${pkg.slug}`)
  packageDates[pkg.slug] = date
  console.error(`${pkg.slug} ${date} (${pkg.names.join(', ')})`)
}

function histogram(label, dates) {
  const counts = new Map()
  for (const date of dates) counts.set(date, (counts.get(date) || 0) + 1)
  console.log(`\n${label}: ${counts.size} distinct dates, ${dates.length} values`)
  for (const [date, count] of [...counts.entries()].sort()) console.log(`  ${date}  ${count}`)
}

for (const slug of ['austin', 'blanco', 'seguin', 'el-paso', 'houston', 'dallas', 'amarillo']) {
  console.log(`sample city ${slug} ${cityDates[slug]}`)
}
histogram('cities', Object.values(cityDates))
histogram('static routes', Object.values(staticDates))
console.log('\nstatic routes:')
for (const [path, date] of Object.entries(staticDates)) console.log(`  ${path}  ${date}  ${STATIC_FILES[path]}`)
console.log(`\nland-home hub ${hubUpdated}`)
console.log(`floresville page ${floresvilleUpdated}`)
console.log('packages:')
for (const [slug, date] of Object.entries(packageDates)) console.log(`  ${slug}  ${date}`)
console.log(`\npublished cities ${published.length}`)

if (!write) {
  console.log('\nDry run. Re-run with --write to update the data files.')
  process.exit(0)
}

if (citiesText.includes('CITY_UPDATED_START') || packagesText.includes('LAND_HOME_HUB_UPDATED')) {
  throw new Error('Date fields already exist. Refusing to rewrite them (a re-run would stamp the seed commit).')
}

const cityBlock = [
  '// CITY_UPDATED_START',
  '/**',
  ' * Sitemap lastmod (YYYY-MM-DD) for /mobile-homes-{slug}-tx.',
  ' * Seeded from git. Bump the entry when that city\'s copy or FAQ changes.',
  ' * Not the page schema date.',
  ' */',
  'export const CITY_UPDATED: Record<string, string> = {',
  ...Object.keys(cityDates).sort().map((slug) => `  '${slug}': '${cityDates[slug]}',`),
  '}',
  '// CITY_UPDATED_END',
  '',
].join('\n')

const citiesOut = citiesText.replace(
  'export function publishedCities(): CityEntry[] {',
  `${cityBlock}export function publishedCities(): CityEntry[] {`,
)
fs.writeFileSync('lib/cities.ts', citiesOut)

const staticBlock = [
  '// STATIC_LASTMOD_START',
  'export const STATIC_LASTMOD: Record<string, string> = {',
  ...Object.entries(staticDates).map(([path, date]) => `  '${path}': '${date}',`),
  '}',
  '// STATIC_LASTMOD_END',
].join('\n')
const lastmodText = fs.readFileSync('lib/lastmod.ts', 'utf8')
if (!lastmodText.includes('// STATIC_LASTMOD_START')) throw new Error('lastmod markers missing')
fs.writeFileSync(
  'lib/lastmod.ts',
  lastmodText.replace(/\/\/ STATIC_LASTMOD_START[\s\S]*?\/\/ STATIC_LASTMOD_END/, staticBlock),
)

let packagesOut = packagesText.replace(
  '  floorPlan: PackageImage\n}',
  `  floorPlan: PackageImage\n  /**\n   * Sitemap lastmod (YYYY-MM-DD). Bump when this package's copy, specs or photos change.\n   * Not rendered, and not the JSON-LD date (that stays LAND_HOME_DATE_MODIFIED).\n   */\n  updated: string\n}`,
)
packagesOut = packagesOut.replace(
  "export const LAND_HOME_DATE_MODIFIED = '2026-11-21'\n",
  `export const LAND_HOME_DATE_MODIFIED = '2026-11-21'\n\n/** Sitemap lastmod for /land-home-packages. Not the schema date above. */\nexport const LAND_HOME_HUB_UPDATED = '${hubUpdated}'\n\n/** Sitemap lastmod for /land-home-packages-floresville-tx. Not the schema date. */\nexport const FLORESVILLE_UPDATED = '${floresvilleUpdated}'\n`,
)
for (const [slug, date] of Object.entries(packageDates)) {
  const needle = `slug: '${slug}',`
  if (!packagesOut.includes(needle)) throw new Error(`slug line missing for ${slug}`)
  packagesOut = packagesOut.replace(needle, `${needle}\n    updated: '${date}',`)
}
fs.writeFileSync('lib/packages.ts', packagesOut)
console.log('\nWrote lib/cities.ts, lib/lastmod.ts, lib/packages.ts')
