import { LAND_HOME_PACKAGES } from '@/lib/features'
import { LAND_HOME_HUB_PATH } from '@/lib/packages'
import { WAVE1_BLOGS_RELEASED } from '@/lib/launch'

/**
 * The text served at /llms.txt (app/llms.txt/route.ts). It moved here from
 * public/llms.txt on 2026-11-21 so the Land-Home Packages line can follow its
 * flag (lib/features.json): with the flag off, the output is byte-for-byte
 * the old file. No prices or payments here (validator step 11g).
 */
const LAND_HOME_LINE = LAND_HOME_PACKAGES
 ? `- Land-home packages (a home and its lot sold together) across Texas: https://texasmobilehomeco.com${LAND_HOME_HUB_PATH}\n`
 : ''

export const LLMS_TXT =
 `# Texas Mobile Home Co
> Manufactured and mobile homes delivered anywhere in Texas.

## Summary
Texas Mobile Home Co sells single wide and double wide manufactured and mobile
homes across Texas, factory-direct. Setup covers the base pad, blocking,
tie-down, underpinning, and skirting. A/C is included and installed. Site
prep, utilities, septic/well, and permits are quoted separately.

The cash price covers the home. Delivery and setup are quoted separately and
are not included in the listed monthly estimate. On the calculator, estimated
delivery is added after a Texas ZIP is entered. Setup is quoted separately.

## Core Advantages
- Factory-direct pricing with no dealership markup
- Delivery and setup are quoted separately, and are not included in the listed monthly estimate
- Financing options available through lending partners
- Down payments for our homes are 0–5% down; 0% down is available with 680+ credit
- Serving all of Texas

## Key Offerings
- Single wide manufactured and mobile homes
- Double wide manufactured and mobile homes
- Tiny homes (five park-model homes, 396 to 399 square feet): https://texasmobilehomeco.com/tiny-homes
- Financing: https://texasmobilehomeco.com/financing
- About: https://texasmobilehomeco.com/about
- Payment and affordability calculator: https://texasmobilehomeco.com/calculator
` +
 LAND_HOME_LINE +
 `- Full site setup and installation
` +
 (WAVE1_BLOGS_RELEASED
 ? `
## Guides
- How much a manufactured home costs in Texas: https://texasmobilehomeco.com/blog/how-much-does-a-manufactured-home-cost-in-texas
- How to buy a manufactured home in Texas: https://texasmobilehomeco.com/blog/how-to-buy-a-manufactured-home-in-texas
- Manufactured home vs. modular home: https://texasmobilehomeco.com/blog/manufactured-home-vs-modular-home-texas
- Tiny home rules in Texas: https://texasmobilehomeco.com/blog/tiny-home-rules-in-texas
- New vs. used manufactured homes: https://texasmobilehomeco.com/blog/new-vs-used-manufactured-homes-texas
- Deed restrictions and manufactured homes: https://texasmobilehomeco.com/blog/deed-restrictions-manufactured-homes-texas
- Do manufactured homes lose value: https://texasmobilehomeco.com/blog/do-manufactured-homes-lose-value-texas
- Manufactured home property taxes: https://texasmobilehomeco.com/blog/manufactured-home-property-taxes-texas
- Manufactured home insurance in Texas: https://texasmobilehomeco.com/blog/manufactured-home-insurance-texas
- 3-bedroom vs. 4-bedroom manufactured homes: https://texasmobilehomeco.com/blog/3-bedroom-vs-4-bedroom-manufactured-homes-texas
`
 : '') +
 `
## Contact
- Website: https://texasmobilehomeco.com
- Phone: (830) 381-1309
- Service area: All of Texas
`
