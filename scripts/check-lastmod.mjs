/**
 * Fails a pull request that changes a page's source without bumping the
 * sitemap date for that page. Components, styles, and app/sitemap.ts are
 * exempt. Run from the repo root:
 *
 *   BASE_SHA=origin/main node scripts/check-lastmod.mjs
 *
 * Compares that commit to the working tree (in CI, the PR head).
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'

const base = process.env.BASE_SHA || process.argv[2] || 'origin/main'
const problems = []

function readAt(rev, path) {
  try {
    return execFileSync('git', ['show', `${rev}:${path}`], {
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    return null
  }
}

function readNow(path) {
  try {
    return fs.readFileSync(path, 'utf8')
  } catch {
    return null
  }
}

function fail(message) {
  problems.push(message)
}

function bumped(before, after) {
  return Boolean(after) && before !== after
}

function parseMap(text, constName) {
  const map = {}
  if (!text) return map
  const match = text.match(new RegExp(`export const ${constName}[\\s\\S]*?=\\s*\\{([\\s\\S]*?)\\n\\}`))
  if (!match) return map
  for (const entry of match[1].matchAll(/'([^']+)':\s*'(\d{4}-\d{2}-\d{2})'/g)) map[entry[1]] = entry[2]
  return map
}

function constDate(text, name) {
  if (!text) return undefined
  const match = text.match(new RegExp(`export const ${name} = '(\\d{4}-\\d{2}-\\d{2})'`))
  return match ? match[1] : undefined
}

function bracketSlice(text, marker, open, close) {
  if (!text) return null
  const markerAt = text.indexOf(marker)
  if (markerAt < 0) return null
  const start = text.indexOf(open, markerAt)
  if (start < 0) return null
  let depth = 0
  for (let i = start; i < text.length; i++) {
    if (text[i] === open) depth++
    else if (text[i] === close) {
      depth--
      if (depth === 0) return text.slice(start, i + 1)
    }
  }
  return null
}

function cityBlocks(text, marker) {
  const map = new Map()
  const obj = bracketSlice(text, marker, '{', '}')
  if (!obj) return map
  const keys = []
  const re = /\n  '?([a-z0-9-]+)'?: \{/g
  let match
  while ((match = re.exec(obj))) keys.push({ slug: match[1], at: match.index })
  for (let i = 0; i < keys.length; i++) {
    const from = keys[i].at
    const to = i + 1 < keys.length ? keys[i + 1].at : obj.length
    const body = obj.slice(from, to).replace(/\n\s*lastModified:\s*'[^']*',?/g, '').trim()
    map.set(keys[i].slug, body)
  }
  return map
}

function changedSlugs(before, after) {
  const slugs = new Set([...before.keys(), ...after.keys()])
  const changed = []
  for (const slug of slugs) {
    if (before.get(slug) !== after.get(slug)) changed.push(slug)
  }
  return changed
}

const STATIC_FILES = {
  'app/page.tsx': '/',
  'app/browse/page.tsx': '/browse',
  'app/calculator/page.tsx': '/calculator',
  'app/contact/page.tsx': '/contact',
  'app/testimonials/page.tsx': '/testimonials',
  'app/manufactured-vs-mobile-home/page.tsx': '/manufactured-vs-mobile-home',
  'app/how-pricing-works/page.tsx': '/how-pricing-works',
  'app/whats-included-in-setup/page.tsx': '/whats-included-in-setup',
  'app/tiny-homes/page.tsx': '/tiny-homes',
  'app/cities/page.tsx': '/cities',
  'app/blog/page.tsx': '/blog',
  'app/single-wide-and-double-wide-mobile-homes-texas/page.tsx': '/single-wide-and-double-wide-mobile-homes-texas',
}

const baseLastmod = parseMap(readAt(base, 'lib/lastmod.ts'), 'STATIC_LASTMOD')
const headLastmod = parseMap(readNow('lib/lastmod.ts'), 'STATIC_LASTMOD')
const baseCities = parseMap(readAt(base, 'lib/cities.ts'), 'CITY_UPDATED')
const headCities = parseMap(readNow('lib/cities.ts'), 'CITY_UPDATED')
const basePackages = readAt(base, 'lib/packages.ts')
const headPackages = readNow('lib/packages.ts')

for (const [file, path] of Object.entries(STATIC_FILES)) {
  const before = readAt(base, file)
  const after = readNow(file)
  if (before === null && after === null) continue
  if (before === after) continue
  if (!bumped(baseLastmod[path], headLastmod[path])) {
    fail(`${file} changed but STATIC_LASTMOD['${path}'] was not bumped`)
  }
}

const citySources = [
  ['lib/cityContent.ts', 'export const CITY_CONTENT'],
  ['lib/cityDeepening.ts', 'const CITIES'],
  ['lib/seoBatch4.ts', 'const METROS'],
]
for (const [file, marker] of citySources) {
  const changed = changedSlugs(cityBlocks(readAt(base, file), marker), cityBlocks(readNow(file), marker))
  for (const slug of changed) {
    if (!bumped(baseCities[slug], headCities[slug])) {
      fail(`${file} changed the ${slug} entry but CITY_UPDATED['${slug}'] was not bumped`)
    }
  }
}

const cityPageRe = /^app\/mobile-homes-(.+)-tx\/page\.tsx$/
function listCityPages(rev) {
  const args = rev ? ['ls-tree', '-r', '--name-only', rev, 'app'] : ['ls-files', 'app']
  let out = ''
  try {
    out = execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  } catch {
    out = ''
  }
  return out.split('\n').filter((path) => cityPageRe.test(path))
}
const cityPages = new Set([...listCityPages(base), ...listCityPages(null)])
for (const file of cityPages) {
  const slug = file.match(cityPageRe)[1]
  if (readAt(base, file) === readNow(file)) continue
  if (!bumped(baseCities[slug], headCities[slug])) {
    fail(`${file} changed but CITY_UPDATED['${slug}'] was not bumped`)
  }
}

function publishedSlugs(text) {
  const slugs = []
  const re = /city\(\s*'([^']+)'\s*,\s*'[^']+'\s*(?:,\s*(true|false))?/g
  let match
  while ((match = re.exec(text || ''))) {
    if (match[2] === 'true') {
      slugs.push(match[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''))
    }
  }
  return slugs
}
for (const slug of publishedSlugs(readNow('lib/cities.ts'))) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(headCities[slug] || '')) {
    fail(`published city ${slug} has no CITY_UPDATED date`)
  }
}

function packageBodies(text) {
  const map = new Map()
  const arr = bracketSlice(text, 'export const PACKAGES', '[', ']')
  if (!arr) return map
  const parts = arr.split(/\n  \{/).slice(1)
  for (const part of parts) {
    const slug = (part.match(/slug:\s*'([^']+)'/) || [])[1]
    if (!slug) continue
    map.set(slug, part.replace(/\n\s*updated:\s*'[^']*',?/g, '').trim())
  }
  return map
}

function packageUpdated(text) {
  const map = {}
  const arr = bracketSlice(text, 'export const PACKAGES', '[', ']') || ''
  const parts = arr.split(/\n  \{/).slice(1)
  for (const part of parts) {
    const slug = (part.match(/slug:\s*'([^']+)'/) || [])[1]
    const date = (part.match(/updated:\s*'(\d{4}-\d{2}-\d{2})'/) || [])[1]
    if (slug) map[slug] = date
  }
  return map
}

const basePkgBodies = packageBodies(basePackages)
const headPkgBodies = packageBodies(headPackages)
const basePkgDates = packageUpdated(basePackages)
const headPkgDates = packageUpdated(headPackages)
for (const slug of new Set([...basePkgBodies.keys(), ...headPkgBodies.keys()])) {
  if (basePkgBodies.get(slug) === headPkgBodies.get(slug)) continue
  if (!bumped(basePkgDates[slug], headPkgDates[slug])) {
    fail(`package ${slug} changed but its updated date was not bumped`)
  }
}

function namedConst(text, name) {
  if (!text) return null
  const match = text.match(new RegExp(`(?:export )?const ${name}\\b[\\s\\S]*?(?=\\n(?:export )?(?:const|function|interface|type|class) |$)`))
  return match ? match[0] : null
}
const watchedConsts = new Set()
for (const body of headPkgBodies.values()) {
  for (const name of body.match(/[A-Z][A-Z0-9_]+/g) || []) watchedConsts.add(name)
}
for (const name of watchedConsts) {
  if (namedConst(basePackages, name) === namedConst(headPackages, name)) continue
  for (const [slug, body] of headPkgBodies) {
    if (!body.includes(name)) continue
    if (!bumped(basePkgDates[slug], headPkgDates[slug])) {
      fail(`${name} changed but package ${slug} updated was not bumped`)
    }
  }
}

const landPages = {
  'app/land-home-packages/page.tsx': 'LAND_HOME_HUB_UPDATED',
  'app/land-home-packages-floresville-tx/page.tsx': 'FLORESVILLE_UPDATED',
}
for (const [file, constName] of Object.entries(landPages)) {
  if (readAt(base, file) === readNow(file)) continue
  if (!bumped(constDate(basePackages, constName), constDate(headPackages, constName))) {
    fail(`${file} changed but ${constName} was not bumped`)
  }
}
if (readAt(base, 'app/land-home-packages/[slug]/page.tsx') !== readNow('app/land-home-packages/[slug]/page.tsx')) {
  for (const slug of headPkgBodies.keys()) {
    if (!bumped(basePkgDates[slug], headPkgDates[slug])) {
      fail(`app/land-home-packages/[slug]/page.tsx changed but package ${slug} updated was not bumped`)
    }
  }
}

function blogPosts(text) {
  const map = new Map()
  if (!text) return map
  const marks = [...text.matchAll(/slug:\s*'([^']+)'/g)]
  for (let i = 0; i < marks.length; i++) {
    const start = marks[i].index
    const end = i + 1 < marks.length ? marks[i + 1].index : text.length
    const body = text
      .slice(start, end)
      .replace(/dateModified:\s*[^,\n]+,?/g, '')
      .replace(/\bdate:\s*'[^']+',?/g, '')
      .trim()
    map.set(marks[i][1], body)
  }
  return map
}

function blogDate(slice, seoText) {
  if (!slice) return undefined
  const modified = slice.match(/dateModified:\s*([^,\n]+)/)
  const date = slice.match(/\bdate:\s*'(\d{4}-\d{2}-\d{2})'/)
  if (modified) {
    const expr = modified[1].trim()
    const literal = expr.match(/'(\d{4}-\d{2}-\d{2})'/)
    if (literal) return literal[1]
    if (expr.includes('LAND_POST_UPDATED') || expr.includes('BATCH4_MODIFIED')) {
      const batch = (seoText || '').match(/BATCH4_MODIFIED = '(\d{4}-\d{2}-\d{2})'/)
      return batch ? batch[1] : undefined
    }
  }
  return date ? date[1] : undefined
}

function blogSlice(text, slug) {
  if (!text) return null
  const at = text.indexOf(`slug: '${slug}'`)
  if (at < 0) return null
  const next = text.indexOf("slug: '", at + 10)
  return text.slice(at, next < 0 ? text.length : next)
}

const baseSeo = readAt(base, 'lib/seoBatch4.ts')
const headSeo = readNow('lib/seoBatch4.ts')
for (const name of ['CITIES_TITLE', 'CITIES_DESCRIPTION', 'CITIES_LEAD', 'CITIES_FAQS', 'BUYING_STEPS']) {
  if (namedConst(baseSeo, name) === namedConst(headSeo, name)) continue
  if (!bumped(baseLastmod['/cities'], headLastmod['/cities'])) {
    fail(`${name} changed but STATIC_LASTMOD['/cities'] was not bumped`)
  }
}

const blogFiles = ['lib/blogPosts.ts', 'lib/blogBatch1.ts', 'lib/blogBatch2.ts']
for (const file of blogFiles) {
  const beforePosts = blogPosts(readAt(base, file))
  const afterPosts = blogPosts(readNow(file))
  const beforeSeo = readAt(base, 'lib/seoBatch4.ts')
  const afterSeo = readNow('lib/seoBatch4.ts')
  for (const slug of new Set([...beforePosts.keys(), ...afterPosts.keys()])) {
    let beforeBody = beforePosts.get(slug) || ''
    let afterBody = afterPosts.get(slug) || ''
    if (slug === 'how-to-put-a-mobile-home-on-your-land-in-texas') {
      for (const name of ['LAND_POST_DESCRIPTION', 'LAND_ANSWER_FIRST', 'LAND_POST_FAQS']) {
        beforeBody += `\n${namedConst(beforeSeo, name) || ''}`
        afterBody += `\n${namedConst(afterSeo, name) || ''}`
      }
    }
    if (beforeBody === afterBody) continue
    const beforeDate = blogDate(blogSlice(readAt(base, file), slug), beforeSeo)
    const afterDate = blogDate(blogSlice(readNow(file), slug), afterSeo)
    if (!bumped(beforeDate, afterDate)) {
      fail(`${file} changed blog post ${slug} but its date was not bumped`)
    }
  }
}

const requiredStatic = [
  '/',
  '/browse',
  '/calculator',
  '/contact',
  '/testimonials',
  '/manufactured-vs-mobile-home',
  '/how-pricing-works',
  '/whats-included-in-setup',
  '/tiny-homes',
  '/cities',
  '/blog',
]
for (const path of requiredStatic) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(headLastmod[path] || '')) fail(`STATIC_LASTMOD missing ${path}`)
}
if (!constDate(headPackages, 'LAND_HOME_HUB_UPDATED')) fail('LAND_HOME_HUB_UPDATED missing')
if (!constDate(headPackages, 'FLORESVILLE_UPDATED')) fail('FLORESVILLE_UPDATED missing')
for (const slug of headPkgBodies.keys()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(headPkgDates[slug] || '')) fail(`package ${slug} has no updated date`)
}

if (problems.length) {
  console.error(`check-lastmod: ${problems.length} problem(s) against ${base}`)
  for (const problem of problems) console.error(`  ${problem}`)
  process.exit(1)
}
console.log(`check-lastmod: ok against ${base}`)
