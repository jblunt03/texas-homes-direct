/**
 * Master directory of Texas cities for the "Cities We Serve" hub (/cities)
 * and its per-city landing pages (/mobile-homes-[slug]-tx).
 *
 * How to publish a new city:
 *   1. Create app/mobile-homes-<slug>-tx/page.tsx (see the San Antonio page
 *      for the pattern — it just pulls its content from this file and
 *      renders <CityPageContent city={...} />).
 *   2. Add an `intro` paragraph for that city below.
 *   3. Flip `published: true` on its entry.
 * The hub only ever links to cities with `published: true`, so nothing here
 * creates a dead link until its actual page exists.
 */

export type Region =
  | 'DFW'
  | 'Greater Houston'
  | 'Hill Country'
  | 'Central Texas'
  | 'South Texas'
  | 'East Texas'
  | 'Gulf Coast'
  | 'West Texas'
  | 'Panhandle'

// Rendering order for the hub page's region sections.
export const REGION_ORDER: Region[] = [
  'Hill Country',
  'Central Texas',
  'East Texas',
  'West Texas',
  'South Texas',
  'Panhandle',
  'Gulf Coast',
  'DFW',
  'Greater Houston',
]

export interface CityEntry {
  name: string
  slug: string
  region: Region
  published: boolean
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function city(name: string, region: Region, published = false): CityEntry {
  return { name, slug: slugify(name), region, published }
}

export const TEXAS_CITIES: CityEntry[] = [
  // ─── Hill Country ────────────────────────────────────────────────
  city(
    'Austin',
    'Hill Country',
    true
  ),
  city(
    'Seguin',
    'Hill Country',
    true
  ),
  city('San Marcos', 'Hill Country'),
  city('New Braunfels', 'Hill Country', true),
  city('Kerrville', 'Hill Country', true),
  city('Fredericksburg', 'Hill Country', true),
  city('Boerne', 'Hill Country'),
  city('Dripping Springs', 'Hill Country'),
  city('Wimberley', 'Hill Country'),
  city('Blanco', 'Hill Country', true),
  city('Johnson City', 'Hill Country', true),
  city('Bandera', 'Hill Country', true),
  city('Marble Falls', 'Hill Country'),
  city('Burnet', 'Hill Country', true),
  city('Llano', 'Hill Country', true),
  city('Canyon Lake', 'Hill Country'),
  city('Bulverde', 'Hill Country'),
  city('Schertz', 'Hill Country'),
  city('Converse', 'Hill Country'),
  city('Castroville', 'Hill Country', true),
  city('Marion', 'Hill Country'),
  city('Cibolo', 'Hill Country'),
  city('San Saba', 'Hill Country', true),
  city('Lampasas', 'Hill Country', true),
  city('Goldthwaite', 'Hill Country', true),
  city('Brady', 'Hill Country', true),
  city('Mason', 'Hill Country', true),
  city('Junction', 'Hill Country', true),
  city('Comfort', 'Hill Country', true),
  city('Hondo', 'Hill Country', true),
  city('Devine', 'Hill Country', true),
  city('Hamilton', 'Hill Country', true),
  city('Brownwood', 'Hill Country', true),
  city('Comanche', 'Hill Country', true),

  // ─── Central Texas ───────────────────────────────────────────────
  city(
    'Waco',
    'Central Texas',
    true
  ),
  city('Temple', 'Central Texas', true),
  city('Killeen', 'Central Texas', true),
  city('Belton', 'Central Texas', true),
  city('Georgetown', 'Central Texas', true),
  city('Round Rock', 'Central Texas'),
  city('Taylor', 'Central Texas', true),
  city('Bastrop', 'Central Texas', true),
  city('Lockhart', 'Central Texas', true),
  city('Elgin', 'Central Texas', true),
  city('Hutto', 'Central Texas'),
  city('Copperas Cove', 'Central Texas', true),
  city('Gatesville', 'Central Texas', true),
  city('Cameron', 'Central Texas', true),
  city('Brenham', 'Central Texas', true),
  city('Hewitt', 'Central Texas'),
  city('Woodway', 'Central Texas'),
  city('Bellmead', 'Central Texas'),
  city('Robinson', 'Central Texas'),
  city('Luling', 'Central Texas', true),
  city('Smithville', 'Central Texas', true),
  city('Giddings', 'Central Texas', true),
  city('La Grange', 'Central Texas', true),
  city('Schulenburg', 'Central Texas', true),
  city('Flatonia', 'Central Texas', true),
  city('Caldwell', 'Central Texas', true),
  city('Columbus', 'Central Texas', true),
  city('Hallettsville', 'Central Texas', true),
  city('Sealy', 'Central Texas', true),
  city('Navasota', 'Central Texas', true),
  city('Rockdale', 'Central Texas', true),
  city('Meridian', 'Central Texas', true),
  city('Hearne', 'Central Texas', true),
  city('Madisonville', 'Central Texas', true),
  city('Fairfield', 'Central Texas', true),
  city('Mexia', 'Central Texas', true),
  city('Groesbeck', 'Central Texas', true),
  city('Marlin', 'Central Texas', true),
  city('Harker Heights', 'Central Texas', true),

  // ─── East Texas ──────────────────────────────────────────────────
  city(
    'Tyler',
    'East Texas',
    true
  ),
  city('Longview', 'East Texas', true),
  city('Marshall', 'East Texas'),
  city('Nacogdoches', 'East Texas'),
  city('Lufkin', 'East Texas'),
  city('Texarkana', 'East Texas'),
  city('Palestine', 'East Texas', true),
  city('Jacksonville', 'East Texas', true),
  city('Kilgore', 'East Texas', true),
  city('Henderson', 'East Texas', true),
  city('Mount Pleasant', 'East Texas', true),
  city('Paris', 'East Texas', true),
  city('Sulphur Springs', 'East Texas', true),
  city('Carthage', 'East Texas'),
  city('Center', 'East Texas'),
  city('Whitehouse', 'East Texas'),
  city('Lindale', 'East Texas'),
  city('Bullard', 'East Texas'),
  city('Athens', 'East Texas', true),
  city('Canton', 'East Texas', true),
  city('Bonham', 'East Texas', true),
  city('Crockett', 'East Texas', true),
  city('Gilmer', 'East Texas', true),
  city('Clarksville', 'East Texas', true),
  city('Rusk', 'East Texas', true),
  city('Gladewater', 'East Texas', true),

  // ─── West Texas ──────────────────────────────────────────────────
  city(
    'El Paso',
    'West Texas',
    true
  ),
  city('Midland', 'West Texas'),
  city('Odessa', 'West Texas'),
  city('San Angelo', 'West Texas'),
  city('Abilene', 'West Texas'),
  city('Big Spring', 'West Texas', true),
  city('Andrews', 'West Texas', true),
  city('Pecos', 'West Texas', true),
  city('Fort Stockton', 'West Texas'),
  city('Alpine', 'West Texas'),
  city('Snyder', 'West Texas'),
  city('Sweetwater', 'West Texas'),
  city('Socorro', 'West Texas'),
  city('Horizon City', 'West Texas'),
  city('Anthony', 'West Texas'),
  city('Canutillo', 'West Texas'),
  city('Lamesa', 'West Texas', true),
  city('Seminole', 'West Texas', true),
  city('Monahans', 'West Texas', true),

  // ─── South Texas ─────────────────────────────────────────────────
  city(
    'San Antonio',
    'South Texas',
    true
  ),
  city(
    'Laredo',
    'South Texas',
    true
  ),
  city(
    'McAllen',
    'South Texas',
    true
  ),
  city(
    'Victoria',
    'South Texas',
    true
  ),
  city(
    'Alice',
    'South Texas',
    true
  ),
  city(
    'Pleasanton',
    'South Texas',
    true
  ),
  city('Edinburg', 'South Texas'),
  city('Mission', 'South Texas'),
  city('Pharr', 'South Texas'),
  city('Brownsville', 'South Texas'),
  city('Harlingen', 'South Texas'),
  city('Kingsville', 'South Texas'),
  city('Uvalde', 'South Texas', true),
  city('Eagle Pass', 'South Texas'),
  city('Del Rio', 'South Texas'),
  city('Beeville', 'South Texas', true),
  city('Floresville', 'South Texas', true),
  city('Rio Bravo', 'South Texas'),
  city('Hidalgo', 'South Texas'),
  city('Cuero', 'South Texas', true),
  city('Goliad', 'South Texas', true),
  city('Edna', 'South Texas', true),
  city('Orange Grove', 'South Texas'),
  city('Premont', 'South Texas'),
  city('Jourdanton', 'South Texas'),
  city('Poteet', 'South Texas'),
  city('Charlotte', 'South Texas'),
  city('Gonzales', 'South Texas', true),
  city('Yoakum', 'South Texas', true),
  city('Karnes City', 'South Texas', true),
  city('Pearsall', 'South Texas', true),
  city('Yorktown', 'South Texas', true),
  city('Kenedy', 'South Texas', true),
  city('Refugio', 'South Texas', true),
  city('Cotulla', 'South Texas', true),
  city('Carrizo Springs', 'South Texas', true),

  // ─── Panhandle ───────────────────────────────────────────────────
  city(
    'Amarillo',
    'Panhandle',
    true
  ),
  city(
    'Lubbock',
    'Panhandle',
    true
  ),
  city('Plainview', 'Panhandle', true),
  city('Pampa', 'Panhandle', true),
  city('Borger', 'Panhandle', true),
  city('Dumas', 'Panhandle', true),
  city('Hereford', 'Panhandle', true),
  city('Canyon', 'Panhandle', true),
  city('Levelland', 'Panhandle', true),
  city('Dalhart', 'Panhandle', true),
  city('Wolfforth', 'Panhandle'),
  city('Shallowater', 'Panhandle'),
  city('Idalou', 'Panhandle'),
  city('Littlefield', 'Panhandle', true),
  city('Muleshoe', 'Panhandle', true),
  city('Tulia', 'Panhandle', true),
  city('Perryton', 'Panhandle', true),
  city('Spearman', 'Panhandle', true),
  city('Canadian', 'Panhandle', true),
  city('Shamrock', 'Panhandle', true),
  city('Clarendon', 'Panhandle', true),
  city('Brownfield', 'Panhandle', true),
  city('Slaton', 'Panhandle', true),
  city('Post', 'Panhandle', true),

  // ─── Gulf Coast ──────────────────────────────────────────────────
  city(
    'Corpus Christi',
    'Gulf Coast',
    true
  ),
  city('Galveston', 'Gulf Coast'),
  city('Texas City', 'Gulf Coast'),
  city('Port Arthur', 'Gulf Coast'),
  city('Beaumont', 'Gulf Coast'),
  city('Orange', 'Gulf Coast'),
  city('Rockport', 'Gulf Coast'),
  city('Port Lavaca', 'Gulf Coast', true),
  city('Wharton', 'Gulf Coast', true),
  city('El Campo', 'Gulf Coast', true),
  city('Freeport', 'Gulf Coast'),
  city('Port Aransas', 'Gulf Coast'),
  city('Alvin', 'Gulf Coast'),
  city('Portland', 'Gulf Coast'),
  city('Ingleside', 'Gulf Coast'),
  city('Robstown', 'Gulf Coast'),
  city('Aransas Pass', 'Gulf Coast'),
  city('Sinton', 'Gulf Coast', true),

  // ─── DFW ─────────────────────────────────────────────────────────
  city(
    'Dallas',
    'DFW',
    true
  ),
  city('Fort Worth', 'DFW', true),
  city('Arlington', 'DFW', true),
  city('Plano', 'DFW'),
  city('Irving', 'DFW'),
  city('Garland', 'DFW'),
  city('Grand Prairie', 'DFW'),
  city('McKinney', 'DFW'),
  city('Frisco', 'DFW'),
  city('Denton', 'DFW'),
  city('Mesquite', 'DFW'),
  city('Carrollton', 'DFW'),
  city('Waxahachie', 'DFW', true),
  city('Cleburne', 'DFW', true),
  city('Ennis', 'DFW', true),
  city('Terrell', 'DFW', true),
  city('Rockwall', 'DFW', true),
  city('Weatherford', 'DFW', true),
  city('Decatur', 'DFW', true),
  city('Corsicana', 'DFW', true),
  city('Richardson', 'DFW'),
  city('Granbury', 'DFW', true),
  city('Stephenville', 'DFW', true),
  city('Glen Rose', 'DFW', true),
  city('Mineral Wells', 'DFW', true),
  city('Burleson', 'DFW', true),
  city('Midlothian', 'DFW', true),
  city('Kaufman', 'DFW', true),
  city('Greenville', 'DFW', true),
  city('Commerce', 'DFW', true),
  city('Royse City', 'DFW', true),
  city('Sherman', 'DFW', true),
  city('Denison', 'DFW', true),
  city('Gainesville', 'DFW', true),
  city('Bowie', 'DFW', true),
  city('Jacksboro', 'DFW', true),

  // ─── Greater Houston ─────────────────────────────────────────────
  city(
    'Houston',
    'Greater Houston',
    true
  ),
  city('Pasadena', 'Greater Houston'),
  city('Baytown', 'Greater Houston'),
  city('Conroe', 'Greater Houston'),
  city('The Woodlands', 'Greater Houston'),
  city('Sugar Land', 'Greater Houston'),
  city('Pearland', 'Greater Houston'),
  city('League City', 'Greater Houston'),
  city('Missouri City', 'Greater Houston'),
  city('Spring', 'Greater Houston'),
  city('Katy', 'Greater Houston'),
  city('Humble', 'Greater Houston'),
  city('Bellaire', 'Greater Houston'),
  city('Cypress', 'Greater Houston'),
  city('Tomball', 'Greater Houston'),
  city('Rosenberg', 'Greater Houston'),
  city('Angleton', 'Greater Houston'),
  city('Lake Jackson', 'Greater Houston'),
  city('Cleveland', 'Greater Houston'),
  city('Liberty', 'Greater Houston'),
  city('Dayton', 'Greater Houston'),
]

// CITY_UPDATED_START
/**
 * Sitemap lastmod (YYYY-MM-DD) for /mobile-homes-{slug}-tx.
 * Seeded from git. Bump the entry when that city's copy or FAQ changes.
 * Not the page schema date.
 */
export const CITY_UPDATED: Record<string, string> = {
  'alice': '2026-09-29',
  'amarillo': '2026-09-29',
  'andrews': '2026-11-20',
  'arlington': '2026-09-29',
  'athens': '2026-09-29',
  'austin': '2026-11-28',
  'bandera': '2026-11-20',
  'bastrop': '2026-09-29',
  'beeville': '2026-09-29',
  'belton': '2026-11-20',
  'big-spring': '2026-11-20',
  'blanco': '2026-11-24',
  'bonham': '2026-09-29',
  'borger': '2026-11-20',
  'bowie': '2026-09-29',
  'brady': '2026-09-29',
  'brenham': '2026-11-20',
  'brownfield': '2026-11-20',
  'brownwood': '2026-11-13',
  'burleson': '2026-09-29',
  'burnet': '2026-09-29',
  'caldwell': '2026-11-20',
  'cameron': '2026-09-29',
  'canadian': '2026-11-20',
  'canton': '2026-09-29',
  'canyon': '2026-11-20',
  'carrizo-springs': '2026-11-13',
  'castroville': '2026-09-29',
  'clarendon': '2026-11-20',
  'clarksville': '2026-11-13',
  'cleburne': '2026-09-29',
  'columbus': '2026-09-29',
  'comanche': '2026-11-13',
  'comfort': '2026-09-29',
  'commerce': '2026-09-29',
  'copperas-cove': '2026-11-20',
  'corpus-christi': '2026-09-29',
  'corsicana': '2026-09-29',
  'cotulla': '2026-11-13',
  'crockett': '2026-11-13',
  'cuero': '2026-09-29',
  'dalhart': '2026-11-20',
  'dallas': '2026-11-28',
  'decatur': '2026-09-29',
  'denison': '2026-09-29',
  'devine': '2026-09-29',
  'dumas': '2026-11-20',
  'edna': '2026-11-13',
  'el-campo': '2026-11-13',
  'el-paso': '2026-09-29',
  'elgin': '2026-09-29',
  'ennis': '2026-09-29',
  'fairfield': '2026-11-13',
  'flatonia': '2026-09-29',
  'floresville': '2026-11-24',
  'fort-worth': '2026-09-29',
  'fredericksburg': '2026-11-13',
  'gainesville': '2026-09-29',
  'gatesville': '2026-11-20',
  'georgetown': '2026-09-29',
  'giddings': '2026-09-29',
  'gilmer': '2026-11-13',
  'gladewater': '2026-09-29',
  'glen-rose': '2026-11-13',
  'goldthwaite': '2026-09-29',
  'goliad': '2026-09-29',
  'gonzales': '2026-11-24',
  'granbury': '2026-09-29',
  'greenville': '2026-09-29',
  'groesbeck': '2026-11-13',
  'hallettsville': '2026-11-20',
  'hamilton': '2026-11-20',
  'harker-heights': '2026-09-29',
  'hearne': '2026-11-13',
  'henderson': '2026-09-29',
  'hereford': '2026-11-20',
  'hondo': '2026-11-24',
  'houston': '2026-11-28',
  'jacksboro': '2026-09-29',
  'jacksonville': '2026-09-29',
  'johnson-city': '2026-09-29',
  'junction': '2026-11-20',
  'karnes-city': '2026-11-24',
  'kaufman': '2026-09-29',
  'kenedy': '2026-11-20',
  'kerrville': '2026-11-13',
  'kilgore': '2026-09-29',
  'killeen': '2026-09-29',
  'la-grange': '2026-09-29',
  'lamesa': '2026-11-20',
  'lampasas': '2026-09-29',
  'laredo': '2026-09-29',
  'levelland': '2026-11-20',
  'littlefield': '2026-11-20',
  'llano': '2026-09-29',
  'lockhart': '2026-09-29',
  'longview': '2026-09-29',
  'lubbock': '2026-09-29',
  'luling': '2026-11-20',
  'madisonville': '2026-11-13',
  'marlin': '2026-11-13',
  'mason': '2026-09-29',
  'mcallen': '2026-11-20',
  'meridian': '2026-11-13',
  'mexia': '2026-11-13',
  'midlothian': '2026-09-29',
  'mineral-wells': '2026-11-13',
  'monahans': '2026-11-20',
  'mount-pleasant': '2026-09-29',
  'muleshoe': '2026-11-20',
  'navasota': '2026-09-29',
  'new-braunfels': '2026-09-29',
  'palestine': '2026-09-29',
  'pampa': '2026-11-20',
  'paris': '2026-09-29',
  'pearsall': '2026-11-20',
  'pecos': '2026-11-20',
  'perryton': '2026-11-20',
  'plainview': '2026-11-20',
  'pleasanton': '2026-11-24',
  'port-lavaca': '2026-11-20',
  'post': '2026-11-20',
  'refugio': '2026-11-20',
  'rockdale': '2026-09-29',
  'rockwall': '2026-09-29',
  'royse-city': '2026-09-29',
  'rusk': '2026-09-29',
  'san-antonio': '2026-11-28',
  'san-saba': '2026-09-29',
  'schulenburg': '2026-11-21',
  'sealy': '2026-09-29',
  'seguin': '2026-11-20',
  'seminole': '2026-11-20',
  'shamrock': '2026-11-20',
  'sherman': '2026-09-29',
  'sinton': '2026-11-24',
  'slaton': '2026-11-20',
  'smithville': '2026-09-29',
  'spearman': '2026-11-20',
  'stephenville': '2026-11-13',
  'sulphur-springs': '2026-09-29',
  'taylor': '2026-11-20',
  'temple': '2026-11-20',
  'terrell': '2026-09-29',
  'tulia': '2026-11-20',
  'tyler': '2026-09-29',
  'uvalde': '2026-11-13',
  'victoria': '2026-09-29',
  'waco': '2026-09-29',
  'waxahachie': '2026-09-29',
  'weatherford': '2026-09-29',
  'wharton': '2026-11-13',
  'yoakum': '2026-11-20',
  'yorktown': '2026-11-24',
}
// CITY_UPDATED_END
export function publishedCities(): CityEntry[] {
  return TEXAS_CITIES.filter((c) => c.published)
}

export function getCityBySlug(slug: string): CityEntry | undefined {
  return TEXAS_CITIES.find((c) => c.slug === slug && c.published)
}

export function citiesByRegion(): Partial<Record<Region, CityEntry[]>> {
  const grouped: Partial<Record<Region, CityEntry[]>> = {}
  for (const c of TEXAS_CITIES) {
    if (!c.published) continue
    if (!grouped[c.region]) grouped[c.region] = []
    grouped[c.region]!.push(c)
  }
  for (const region of Object.keys(grouped) as Region[]) {
    grouped[region]!.sort((a, b) => a.name.localeCompare(b.name))
  }
  return grouped
}
