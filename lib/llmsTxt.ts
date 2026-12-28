import { LAND_HOME_PACKAGES } from '@/lib/features'
import { LAND_HOME_HUB_PATH } from '@/lib/packages'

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
homes across Texas, factory-direct. We handle full site setup — water,
septic, electric, base pad, underpinning, and skirting — and those costs can
be rolled into financing rather than paid out of pocket.

The cash price covers the home. Delivery and setup are quoted separately. If
you finance, delivery and setup are included in your estimated monthly
payment.

## Core Advantages
- Factory-direct pricing with no dealership markup
- Full turnkey site setup, rollable into your loan
- Financing options available through lending partners
- Serving all of Texas

## Key Offerings
- Single wide manufactured and mobile homes
- Double wide manufactured and mobile homes
- Tiny homes (one-bedroom homes, including park models): https://texasmobilehomeco.com/tiny-homes
- Payment and affordability calculator: https://texasmobilehomeco.com/calculator
` +
 LAND_HOME_LINE +
 `- Full site setup and installation

## Contact
- Website: https://texasmobilehomeco.com
- Phone: (830) 381-1309
- Service area: All of Texas
`
