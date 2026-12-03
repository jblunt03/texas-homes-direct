/**
 * Ping IndexNow for sitemap URLs that are new or whose lastmod moved.
 * GitHub Actions runs this only after a successful Production deploy.
 * Previews never call it (the workflow skips them). This script also
 * refuses any host other than www.texashomesdirect.com.
 *
 * No secrets. INDEXNOW_HOST and INDEXNOW_KEY are Actions variables.
 * The key is the public IndexNow key file, not a client bundle value.
 *
 *   INDEXNOW_DRY_RUN=1 INDEXNOW_HOST=www.texashomesdirect.com \
 *     INDEXNOW_KEY=... node scripts/indexnow-on-deploy.mjs
 */
import fs from 'node:fs'
import path from 'node:path'

const HOST = 'www.texashomesdirect.com'
const dry = process.env.INDEXNOW_DRY_RUN === '1' || process.argv.includes('--dry-run')
const host = (process.env.INDEXNOW_HOST || '').trim()
const key = (process.env.INDEXNOW_KEY || '').trim()
const snapshotPath = process.env.INDEXNOW_SNAPSHOT || '.indexnow/snapshot.json'
const sitemapUrl = process.env.INDEXNOW_SITEMAP_URL || `https://${HOST}/sitemap.xml`
const keyLocation = process.env.INDEXNOW_KEY_LOCATION || (key ? `https://${HOST}/${key}.txt` : '')
const lines = []

function log(message) {
  lines.push(message)
  console.log(message)
}

function finish(code = 0) {
  const summary = process.env.GITHUB_STEP_SUMMARY
  if (summary) fs.appendFileSync(summary, `${lines.join('\n')}\n`)
  process.exit(code)
}

function dayOf(value) {
  if (!value) return null
  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/)
  return match ? match[1] : null
}

function legacySlugs(text) {
  const slugs = []
  for (const block of text.matchAll(/legacySlugs:\s*\[([^\]]*)\]/g)) {
    for (const slug of block[1].matchAll(/'([^']+)'/g)) slugs.push(slug[1])
  }
  return slugs
}

function loadExclusions() {
  const excluded = new Set()
  const listings = fs.existsSync('lib/sampleListings.ts') ? fs.readFileSync('lib/sampleListings.ts', 'utf8') : ''
  const packages = fs.existsSync('lib/packages.ts') ? fs.readFileSync('lib/packages.ts', 'utf8') : ''
  for (const slug of legacySlugs(listings)) excluded.add(`/homes/${slug}`)
  for (const slug of legacySlugs(packages)) excluded.add(`/land-home-packages/${slug}`)
  if (fs.existsSync('lib/archived.json')) {
    const flags = JSON.parse(fs.readFileSync('lib/archived.json', 'utf8'))
    if (flags.commercial) excluded.add('/commercial')
  }
  return excluded
}

function excluded(url, paths) {
  let parsed
  try {
    parsed = new URL(url)
  } catch {
    return true
  }
  if (parsed.protocol !== 'https:') return true
  if (parsed.hostname !== HOST) return true
  if (parsed.search || parsed.hash) return true
  const pathname = parsed.pathname
  if (pathname.length > 1 && pathname.endsWith('/')) return true
  if (pathname.startsWith('/locations/')) return true
  if (pathname.startsWith('/api/')) return true
  if (pathname.startsWith('/browse') && parsed.search) return true
  if (paths.has(pathname)) return true
  return false
}

function parseSitemap(xml) {
  const urls = new Map()
  for (const block of xml.split(/<url\b[^>]*>/).slice(1)) {
    const loc = (block.match(/<loc>\s*([^<]+?)\s*<\/loc>/) || [])[1]
    if (!loc) continue
    const lastmod = (block.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/) || [])[1] || null
    urls.set(loc.replace(/&amp;/g, '&').trim(), lastmod ? lastmod.trim() : null)
  }
  return urls
}

function readSnapshot() {
  if (!fs.existsSync(snapshotPath)) return null
  try {
    const parsed = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'))
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null
    return parsed
  } catch {
    return null
  }
}

function writeSnapshot(urls) {
  const data = {}
  for (const [url, lastmod] of urls) data[url] = lastmod
  fs.mkdirSync(path.dirname(snapshotPath), { recursive: true })
  fs.writeFileSync(snapshotPath, `${JSON.stringify(data, null, 2)}\n`)
}

if (!host || !key) {
  log('INDEXNOW_HOST or INDEXNOW_KEY is not set. Nothing sent.')
  log('Add repository Actions variables (not secrets): INDEXNOW_HOST=www.texashomesdirect.com and INDEXNOW_KEY=<the public IndexNow key>.')
  finish(0)
}

if (host !== HOST) {
  log(`Refusing: host is ${host}, not ${HOST}. Nothing sent.`)
  finish(0)
}

if (!dry && process.env.DEPLOYMENT_ENVIRONMENT !== 'Production') {
  log(`Refusing: deployment environment is ${process.env.DEPLOYMENT_ENVIRONMENT || '(unset)'}, not Production. Nothing sent.`)
  finish(0)
}

let xml
if (process.env.INDEXNOW_SITEMAP_FILE) {
  xml = fs.readFileSync(process.env.INDEXNOW_SITEMAP_FILE, 'utf8')
  log(`Sitemap file ${process.env.INDEXNOW_SITEMAP_FILE}`)
} else {
  const response = await fetch(sitemapUrl)
  if (!response.ok) {
    log(`Sitemap fetch failed: ${response.status} ${sitemapUrl}. Nothing sent.`)
    finish(0)
  }
  xml = await response.text()
  log(`Fetched ${sitemapUrl}`)
}

const all = parseSitemap(xml)
const paths = loadExclusions()
const urls = new Map()
let dropped = 0
for (const [url, lastmod] of all) {
  if (excluded(url, paths)) {
    dropped++
    continue
  }
  urls.set(url, lastmod)
}
log(`Sitemap URLs kept: ${urls.size}. Excluded: ${dropped}.`)

const previous = readSnapshot()
if (!previous) {
  writeSnapshot(urls)
  log('no baseline')
  log(`Seeding snapshot with ${urls.size} URLs. Pinging nothing.`)
  finish(0)
}

const changed = []
for (const [url, lastmod] of urls) {
  if (!Object.prototype.hasOwnProperty.call(previous, url)) {
    changed.push(url)
    continue
  }
  const before = dayOf(previous[url])
  const after = dayOf(lastmod)
  if (after && (!before || after > before)) changed.push(url)
}
changed.sort()

if (changed.length === 0) {
  writeSnapshot(urls)
  log('No URLs to ping. Request not sent.')
  finish(0)
}

if (changed.length > 100) {
  log(`Cap is 100 URLs and this run has ${changed.length}. Nothing sent. A person should review a change this large.`)
  for (const url of changed) log(`  ${url}`)
  finish(0)
}

log(`URLs to ping (${changed.length}):`)
for (const url of changed) log(`  ${url}`)

const keyResponse = await fetch(keyLocation)
const keyBody = (await keyResponse.text()).trim()
if (keyResponse.status !== 200 || keyBody !== key) {
  log(`Key file check failed (${keyResponse.status} ${keyLocation}). Ping skipped. Deploy is unaffected.`)
  finish(0)
}
log('Key file check passed.')

if (dry) {
  log('Dry run. Request not sent.')
  writeSnapshot(urls)
  finish(0)
}

const body = {
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${key}.txt`,
  urlList: changed,
}
const ping = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
})
const pingText = await ping.text()
log(`IndexNow response: ${ping.status}`)
log(pingText.slice(0, 500))
if (ping.status === 200 || ping.status === 202) {
  writeSnapshot(urls)
  log('Ping succeeded.')
  finish(0)
}
log('Ping did not return 200 or 202. Snapshot left unchanged so the next production deploy retries. Deploy is unaffected.')
finish(0)
