/**
 * Alt text for in-scope pages (city pages and any other non-inventory use).
 * Suggested alts from the batch-1 alt list, keyed by src. Inventory pages
 * and the homepage do not import this.
 */
const ALT_BY_SRC: Record<string, string> = {
 '/homes/smithville-texas-1-bed-1-bath-single-wide/photo-01.jpeg': 'The Smithville exterior, available from Texas Mobile Home Co',
 '/homes/la-vernia-texas-1-bed-1-bath-tiny-home/photo-01.jpg': 'Double wide manufactured home exterior, available from Texas Mobile Home Co',
 '/homes/sealy-texas-3-bed-2-bath-double-wide/photo-01.jpg': 'The Sealy exterior, available from Texas Mobile Home Co',
 '/homes/brownwood-texas-3-bed-2-bath-double-wide/photo-01.jpg': 'Single wide manufactured home exterior, available from Texas Mobile Home Co',
 '/homes/site/aec9b1127c.jpg': 'Single wide manufactured home exterior, available from Texas Mobile Home Co',
 '/homes/chandler-texas-4-bed-2-bath-double-wide/photo-02.webp': 'Single wide manufactured home exterior, available from Texas Mobile Home Co',
 '/homes/coldspring-texas-1-bed-1-bath-single-wide/photo-01.jpg': 'Single wide manufactured home with agave and limestone landscaping, available from Texas Mobile Home Co',
 '/homes/san-saba-texas-4-bed-2-bath-double-wide/photo-01.jpeg': 'Black double wide manufactured home with wood steps on cleared land, available from Texas Mobile Home Co',
 '/homes/navasota-texas-4-bed-2-bath-double-wide/photo-01.jpeg': 'White double wide mobile home with black trim and a planted front yard, available from Texas Mobile Home Co',
 '/homes/mineola-texas-2-bed-1-bath/photo-01.jpg': 'The Mineola exterior, available from Texas Mobile Home Co',
 '/homes/lockhart-texas-3-bed-2-bath-double-wide/photo-01.jpeg': 'White double wide manufactured home with stone skirting and rolling hills in the background, available from Texas Mobile Home Co',
 '/homes/forney-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Two-tone single wide mobile home set under live oaks, available from Texas Mobile Home Co',
 '/homes/brazoria-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Black mobile home with a cedar front porch and wooded hills behind it, available from Texas Mobile Home Co',
 '/homes/brenham-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Gray single wide manufactured home with a covered entry under live oaks, available from Texas Mobile Home Co',
 '/homes/rosenberg-texas-4-bed-2-bath-double-wide/photo-01.jpeg': 'Double wide manufactured home with a lit front walkway at sunset, available from Texas Mobile Home Co',
 '/homes/greenville-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Dark single wide mobile home on a gravel drive beside an oak, available from Texas Mobile Home Co',
 '/homes/willis-texas-3-bed-2-bath-double-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/woodville-texas-1-bed-1-bath-tiny-home/photo-01.png': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/magnolia-texas-3-bed-2-bath-single-wide/photo-01.png': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/carthage-texas-3-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/giddings-texas-4-bed-2-bath-double-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/whitehouse-texas-1-bed-1-bath-tiny-home/photo-01.png': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/vidor-texas-1-bed-1-bath-tiny-home/photo-01.png': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/terrell-texas-3-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/van-texas-1-bed-1-bath-tiny-home-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/quitman-texas-3-bed-2-bath-double-wide/photo-01.jpeg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/splendora-texas-3-bed-2-bath-double-wide/photo-01.jpeg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/wills-point-texas-3-bed-2-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/gilmer-texas-4-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/rusk-texas-3-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/sweeny-texas-3-bed-2-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/livingston-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/bellville-texas-3-bed-2-bath-double-wide/photo-01.jpeg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/canton-texas-3-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/cleveland-texas-4-bed-2-bath-double-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/shepard-texas-3-bed-2-bath/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/jacksonville-texas-2-bed-2-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/onalaska-texas-3-bed-2-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/trinity-texas-3-bed-2-bath-double-wide/photo-01.jpeg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/new-caney-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/montgomery-texas-3-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/conroe-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/quinlan-texas-4-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/bullard-texas-3-bed-2-bath-single-wide/photo-01.png': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/austin-texas-4-bed-2-bath-double-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/kaufman-texas-2-bed-2-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/henderson-texas-4-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/schulenburg-texas-2-bed-2-bath-single-wide-floorplan.png': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/chandler-texas-4-bed-2-bath-double-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/jasper-texas-2-bed-2-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/dayton-texas-3-bed-2-bath-double-wide/photo-01.png': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/kountze-texas-2-bed-1-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/porter-texas-3-bed-2-bath-double-wide/photo-01.jpeg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/lampasas-texas-5-bed-3-bath-double-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/silsbee-texas-2-bed-1-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/crockett-texas-4-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/seguin-texas-3-bed-2-bath-single-wide/photo-01.jpg': 'Exterior of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/gonzales-texas-2-bed-2-bath-single-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/floorplans/sulphur-springs-texas-3-bed-2-bath-double-wide-floorplan.webp': 'Floor plan of a manufactured home available from Texas Mobile Home Co',
 '/homes/site/a3e63c50ff.jpeg': 'Double wide manufactured home with a lit porch and desert landscaping, available from Texas Mobile Home Co',
 '/homes/site/58443085aa.jpg': 'Double wide mobile home with wood steps and a cactus garden, available from Texas Mobile Home Co',
}

const FLOOR_PLAN_ALT = 'Floor plan of a manufactured home available from Texas Mobile Home Co'

export function inScopeImageAlt(src: string, current: string): string {
 const path = src.split('?')[0]
 if (ALT_BY_SRC[path]) return ALT_BY_SRC[path]
 if (path.includes('/homes/floorplans/')) return FLOOR_PLAN_ALT
 if (/near\s+[^,]{1,60},\s*TX/i.test(current)) {
 const stripped = current
 .replace(/\s*near\s+[^,]{1,60},\s*TX/gi, '')
 .replace(/\s{2,}/g, ' ')
 .replace(/\s+,/g, ',')
 .replace(/,\s*$/, '')
 .trim()
 if (/available from Texas Mobile Home Co/i.test(stripped)) return stripped
 return `${stripped}, available from Texas Mobile Home Co`
 }
 return current
}
