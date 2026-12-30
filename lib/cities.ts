/**
 * Master directory of Texas cities for the "Cities We Serve" hub (/cities)
 * and its per-city landing pages (/mobile-homes-[slug]-tx).
 *
 * How to publish a new city:
 * 1. Create app/mobile-homes-<slug>-tx/page.tsx (see the San Antonio page
 * for the pattern — it just pulls its content from this file and
 * renders <CityPageContent city={...} />).
 * 2. Add an `intro` paragraph for that city below.
 * 3. Flip `published: true` on its entry.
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
 city('Austin', 'Hill Country', true),
 city('San Marcos', 'Hill Country'),
 city('New Braunfels', 'Hill Country', true),
 city('Kerrville', 'Hill Country'),
 city('Fredericksburg', 'Hill Country'),
 city('Boerne', 'Hill Country'),
 city('Dripping Springs', 'Hill Country'),
 city('Wimberley', 'Hill Country'),
 city('Blanco', 'Hill Country'),
 city('Johnson City', 'Hill Country'),
 city('Bandera', 'Hill Country'),
 city('Marble Falls', 'Hill Country'),
 city('Burnet', 'Hill Country'),
 city('Llano', 'Hill Country'),
 city('Canyon Lake', 'Hill Country'),
 city('Bulverde', 'Hill Country'),
 city('Schertz', 'Hill Country'),
 city('Converse', 'Hill Country'),
 city('Castroville', 'Hill Country'),
 city('Marion', 'Hill Country'),
 city('Cibolo', 'Hill Country'),
 city('San Saba', 'Hill Country'),
 city('Lampasas', 'Hill Country'),
 city('Goldthwaite', 'Hill Country'),
 city('Brady', 'Hill Country'),
 city('Mason', 'Hill Country'),
 city('Junction', 'Hill Country'),
 city('Comfort', 'Hill Country'),
 city('Hondo', 'Hill Country'),
 city('Devine', 'Hill Country'),
 city('Hamilton', 'Hill Country'),
 city('Brownwood', 'Hill Country'),
 city('Comanche', 'Hill Country'),

 // ─── Central Texas ───────────────────────────────────────────────
 city('Waco', 'Central Texas', true),
 city('Temple', 'Central Texas'),
 city('Killeen', 'Central Texas'),
 city('Belton', 'Central Texas'),
 city('Georgetown', 'Central Texas'),
 city('Round Rock', 'Central Texas'),
 city('Taylor', 'Central Texas'),
 city('Bastrop', 'Central Texas'),
 city('Lockhart', 'Central Texas'),
 city('Elgin', 'Central Texas'),
 city('Hutto', 'Central Texas'),
 city('Copperas Cove', 'Central Texas'),
 city('Gatesville', 'Central Texas'),
 city('Cameron', 'Central Texas'),
 city('Brenham', 'Central Texas'),
 city('Hewitt', 'Central Texas'),
 city('Woodway', 'Central Texas'),
 city('Bellmead', 'Central Texas'),
 city('Robinson', 'Central Texas'),
 city('Luling', 'Central Texas'),
 city('Smithville', 'Central Texas'),
 city('Giddings', 'Central Texas'),
 city('La Grange', 'Central Texas'),
 city('Schulenburg', 'Central Texas'),
 city('Flatonia', 'Central Texas'),
 city('Caldwell', 'Central Texas'),
 city('Columbus', 'Central Texas'),
 city('Hallettsville', 'Central Texas'),
 city('Sealy', 'Central Texas'),
 city('Navasota', 'Central Texas'),
 city('Rockdale', 'Central Texas'),
 city('Meridian', 'Central Texas'),
 city('Hearne', 'Central Texas'),
 city('Madisonville', 'Central Texas'),
 city('Fairfield', 'Central Texas'),
 city('Mexia', 'Central Texas'),
 city('Groesbeck', 'Central Texas'),
 city('Marlin', 'Central Texas'),
 city('Harker Heights', 'Central Texas'),

 // ─── East Texas ──────────────────────────────────────────────────
 city('Tyler', 'East Texas'),
 city('Longview', 'East Texas'),
 city('Marshall', 'East Texas'),
 city('Nacogdoches', 'East Texas'),
 city('Lufkin', 'East Texas'),
 city('Texarkana', 'East Texas'),
 city('Palestine', 'East Texas'),
 city('Jacksonville', 'East Texas'),
 city('Kilgore', 'East Texas'),
 city('Henderson', 'East Texas'),
 city('Mount Pleasant', 'East Texas'),
 city('Paris', 'East Texas'),
 city('Sulphur Springs', 'East Texas'),
 city('Carthage', 'East Texas'),
 city('Center', 'East Texas'),
 city('Whitehouse', 'East Texas'),
 city('Lindale', 'East Texas'),
 city('Bullard', 'East Texas'),
 city('Athens', 'East Texas'),
 city('Canton', 'East Texas'),
 city('Bonham', 'East Texas'),
 city('Crockett', 'East Texas'),
 city('Gilmer', 'East Texas'),
 city('Clarksville', 'East Texas'),
 city('Rusk', 'East Texas'),
 city('Gladewater', 'East Texas'),

 // ─── West Texas ──────────────────────────────────────────────────
 city('El Paso', 'West Texas', true),
 city('Midland', 'West Texas'),
 city('Odessa', 'West Texas'),
 city('San Angelo', 'West Texas'),
 city('Abilene', 'West Texas'),
 city('Big Spring', 'West Texas'),
 city('Andrews', 'West Texas'),
 city('Pecos', 'West Texas'),
 city('Fort Stockton', 'West Texas'),
 city('Alpine', 'West Texas'),
 city('Snyder', 'West Texas'),
 city('Sweetwater', 'West Texas'),
 city('Socorro', 'West Texas'),
 city('Horizon City', 'West Texas'),
 city('Anthony', 'West Texas'),
 city('Canutillo', 'West Texas'),
 city('Lamesa', 'West Texas'),
 city('Seminole', 'West Texas'),
 city('Monahans', 'West Texas'),

 // ─── South Texas ─────────────────────────────────────────────────
 city('San Antonio', 'South Texas', true),
 city('Laredo', 'South Texas', true),
 city('McAllen', 'South Texas', true),
 city('Victoria', 'South Texas'),
 city('Alice', 'South Texas'),
 city('Pleasanton', 'South Texas'),
 city('Edinburg', 'South Texas'),
 city('Mission', 'South Texas'),
 city('Pharr', 'South Texas'),
 city('Brownsville', 'South Texas'),
 city('Harlingen', 'South Texas'),
 city('Kingsville', 'South Texas'),
 city('Uvalde', 'South Texas'),
 city('Eagle Pass', 'South Texas'),
 city('Del Rio', 'South Texas'),
 city('Beeville', 'South Texas'),
 city('Floresville', 'South Texas'),
 city('Rio Bravo', 'South Texas'),
 city('Hidalgo', 'South Texas'),
 city('Cuero', 'South Texas'),
 city('Goliad', 'South Texas'),
 city('Edna', 'South Texas'),
 city('Orange Grove', 'South Texas'),
 city('Premont', 'South Texas'),
 city('Jourdanton', 'South Texas'),
 city('Poteet', 'South Texas'),
 city('Charlotte', 'South Texas'),
 city('Gonzales', 'South Texas'),
 city('Yoakum', 'South Texas'),
 city('Karnes City', 'South Texas'),
 city('Pearsall', 'South Texas'),
 city('Yorktown', 'South Texas'),
 city('Kenedy', 'South Texas'),
 city('Refugio', 'South Texas'),
 city('Cotulla', 'South Texas'),
 city('Carrizo Springs', 'South Texas'),

 // ─── Panhandle ───────────────────────────────────────────────────
 city('Amarillo', 'Panhandle', true),
 city('Lubbock', 'Panhandle', true),
 city('Plainview', 'Panhandle'),
 city('Pampa', 'Panhandle'),
 city('Borger', 'Panhandle'),
 city('Dumas', 'Panhandle'),
 city('Hereford', 'Panhandle'),
 city('Canyon', 'Panhandle'),
 city('Levelland', 'Panhandle'),
 city('Dalhart', 'Panhandle'),
 city('Wolfforth', 'Panhandle'),
 city('Shallowater', 'Panhandle'),
 city('Idalou', 'Panhandle'),
 city('Littlefield', 'Panhandle'),
 city('Muleshoe', 'Panhandle'),
 city('Tulia', 'Panhandle'),
 city('Perryton', 'Panhandle'),
 city('Spearman', 'Panhandle'),
 city('Canadian', 'Panhandle'),
 city('Shamrock', 'Panhandle'),
 city('Clarendon', 'Panhandle'),
 city('Brownfield', 'Panhandle'),
 city('Slaton', 'Panhandle'),
 city('Post', 'Panhandle'),

 // ─── Gulf Coast ──────────────────────────────────────────────────
 city('Corpus Christi', 'Gulf Coast', true),
 city('Galveston', 'Gulf Coast'),
 city('Texas City', 'Gulf Coast'),
 city('Port Arthur', 'Gulf Coast'),
 city('Beaumont', 'Gulf Coast'),
 city('Orange', 'Gulf Coast'),
 city('Rockport', 'Gulf Coast'),
 city('Port Lavaca', 'Gulf Coast'),
 city('Wharton', 'Gulf Coast'),
 city('El Campo', 'Gulf Coast'),
 city('Freeport', 'Gulf Coast'),
 city('Port Aransas', 'Gulf Coast'),
 city('Alvin', 'Gulf Coast'),
 city('Portland', 'Gulf Coast'),
 city('Ingleside', 'Gulf Coast'),
 city('Robstown', 'Gulf Coast'),
 city('Aransas Pass', 'Gulf Coast'),
 city('Sinton', 'Gulf Coast'),

 // ─── DFW ─────────────────────────────────────────────────────────
 city('Dallas', 'DFW', true),
 city('Fort Worth', 'DFW', true),
 city('Arlington', 'DFW'),
 city('Plano', 'DFW'),
 city('Irving', 'DFW'),
 city('Garland', 'DFW'),
 city('Grand Prairie', 'DFW'),
 city('McKinney', 'DFW'),
 city('Frisco', 'DFW'),
 city('Denton', 'DFW'),
 city('Mesquite', 'DFW'),
 city('Carrollton', 'DFW'),
 city('Waxahachie', 'DFW'),
 city('Cleburne', 'DFW'),
 city('Ennis', 'DFW'),
 city('Terrell', 'DFW'),
 city('Rockwall', 'DFW'),
 city('Weatherford', 'DFW'),
 city('Decatur', 'DFW'),
 city('Corsicana', 'DFW'),
 city('Richardson', 'DFW'),
 city('Granbury', 'DFW'),
 city('Stephenville', 'DFW'),
 city('Glen Rose', 'DFW'),
 city('Mineral Wells', 'DFW'),
 city('Burleson', 'DFW'),
 city('Midlothian', 'DFW'),
 city('Kaufman', 'DFW'),
 city('Greenville', 'DFW'),
 city('Commerce', 'DFW'),
 city('Royse City', 'DFW'),
 city('Sherman', 'DFW'),
 city('Denison', 'DFW'),
 city('Gainesville', 'DFW'),
 city('Bowie', 'DFW'),
 city('Jacksboro', 'DFW'),

 // ─── Greater Houston ─────────────────────────────────────────────
 city('Houston', 'Greater Houston', true),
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
