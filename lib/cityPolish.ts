/** Unique local copy for the five live city pages. Source: titles-and-cities-polish spec, Dec 28, 2026. */

export type CityPolishFaq = { q: string; a: string }
export type CityPolishSection = { heading: string; body: string }
export type CityPolish = {
  intro: string
  sections: [CityPolishSection, CityPolishSection, CityPolishSection]
  faq: CityPolishFaq[]
}

export const CITY_POLISH: Record<string, CityPolish> = {
  "austin": {
    intro: "Many Austin-area buyers already have land, or are close to it: a family tract in Bastrop or Caldwell County, acreage west of town toward the Hill Country, or a parcel they are still closing on. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Central Texas with its own crew. Start with the floor plan that fits your household, then send us the property address. We confirm the delivery route and quote delivery per mile for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "County rules and land placement around Austin",
        body: "Where the land sits decides who you ask. Inside Austin, Round Rock, Georgetown, San Marcos or another city with zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification. That does not clear every property, and recorded deed restrictions can still rule a home out, so call the city about your address and read the restrictions. Outside city limits, the county handles permits. In unincorporated Travis County, a septic system needs a permit from Travis County Transportation and Natural Resources before it goes in, and Williamson, Hays, Bastrop and Caldwell counties each run their own offices. Travis, Williamson, Hays, Bastrop and Caldwell counties are all in Wind Zone I under Texas Occupations Code Section 1201.256. Send us the address and we will confirm the delivery plan for that site.",
      },
      {
        heading: "Soil, pad and utilities on Central Texas land",
        body: "Central Texas changes quickly from east to west. East of Austin, much of eastern Travis County, Williamson County and western Bastrop County sits on Blackland Prairie clay, which swells when wet and shrinks when dry, so the pad and base under the home need to be prepared with that movement in mind. To the west, the Hill Country in western Travis and Hays counties is limestone and caliche, where digging for utility lines or a septic system can mean working through rock. Many rural tracts outside the cities use a private well or a rural water supply corporation, and electric service depends on the provider for that address. Utility work is estimated first, then bid exactly after a contractor visits the property. See [what's included in setup](/whats-included-in-setup) for the full list.",
      },
      {
        heading: "From choosing a home to delivery around Austin",
        body: "Most Austin-area purchases start with the home. Compare single wide and double wide floor plans when you [browse our homes](/browse), and look at [tiny homes](/tiny-homes) if one bedroom is enough. If you are weighing one section against two, [single-wide vs. double-wide manufactured homes in Texas](/blog/single-wide-vs-double-wide-texas) walks through the tradeoffs. If you still need land, [land and home packages](/land-home-packages) shows how a home and land can be sold together. Before delivery, confirm the route to the site: a double wide travels as two sections, so the driveway or county road needs room for the transport and the setup crew. Low branches, narrow gates, creek crossings and soft ground after rain can all affect access. Send photos of the entrance with the address, and we will confirm the delivery plan. Once the home is set, the crew handles blocking, anchoring, and underpinning. Utility connections are quoted separately. [What's included in setup](/whats-included-in-setup) lists each setup item.",
      },
    ],
    faq: [
      {
        q: "Can I put a manufactured home on family land in Bastrop or Caldwell County?",
        a: "Often, yes, but check the land first. Outside city limits, the county where the tract sits handles septic and development permits, and recorded deed restrictions can limit what goes on a property. Send us the address and we will go over delivery access and setup for that site.",
      },
      {
        q: "Is the Austin area in Wind Zone I or Wind Zone II?",
        a: "Wind Zone I. Texas Occupations Code Section 1201.256 lists the Wind Zone II counties along the Gulf Coast and places every other Texas county in Wind Zone I, so Travis, Williamson, Hays, Bastrop and Caldwell counties are all Wind Zone I.",
      },
      {
        q: "Do Hill Country properties west of Austin need different site prep?",
        a: "They can. Hill Country ground west of Austin is often limestone and caliche, which can make trenching for water, septic or electric lines harder than on deeper soil, and sloped tracts may need more leveling. A contractor's visit to the property sets the exact site-work bid.",
      },
      {
        q: "How long does delivery and setup take for a home near Austin?",
        a: "It depends on the home, the site and the schedule, so we do not quote one timeline for every delivery. Site work such as the pad and utility connections can add time before move-in. See [how long delivery and setup take in Texas](/blog/how-long-manufactured-home-delivery-and-setup-take-in-texas), and ask us about your site.",
      },
    ],
  },
  "dallas": {
    intro: "Inside Dallas itself, most residential land is already built out and governed by city zoning, so many Dallas-area buyers place a manufactured home on acreage farther out: east toward Kaufman and Terrell, south toward Ellis County, or northeast toward Hunt County. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across North Texas with its own crew. Tell us the county and the property address, and we will confirm the delivery route and quote delivery per mile. Call (830) 381-1309 or send a request through the contact form.",
    sections: [
      {
        heading: "City limits, ETJ and county rules around Dallas",
        body: "DFW is a patchwork of cities, so start by finding out whether the land is inside a city, inside a city's extraterritorial jurisdiction (ETJ), or in unincorporated county land. Inside a city with zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification, though deed restrictions can still say no. Land in an ETJ can fall under city subdivision rules as well as county rules, so ask both offices which requirements apply to your tract. In unincorporated areas, the county handles septic permits, and Dallas, Kaufman, Ellis, Rockwall, Hunt and Johnson counties each have their own office. All of these counties are in Wind Zone I under Texas Occupations Code Section 1201.256. Ask the city or county about your specific tract before you buy.",
      },
      {
        heading: "Blackland clay, pads and rural utilities in North Texas",
        body: "Much of Dallas County and the counties east and south of it, including Kaufman and Ellis, lies on Blackland Prairie. Its dark clay takes on water and swells, then shrinks and cracks in dry spells, and that movement is hard on anything resting on it. For a manufactured home, that makes a well-prepared, level pad and correct blocking and anchoring worth getting right. Have the installer follow the home's installation instructions for the soil at your site. Outside city water and sewer service, rural tracts often rely on a water supply corporation and a septic system, and the electric provider depends on the address. Utility work is estimated first, then bid exactly after a contractor visits. The full setup list is on [what's included in setup](/whats-included-in-setup).",
      },
      {
        heading: "Planning delivery to acreage around Dallas",
        body: "North Texas acreage often sits at the end of a county road, so delivery access is worth checking early. Look at the road surface, the width of the gate or entrance, culverts, low power lines and trees along the route. A double wide arrives in two sections, and each section needs room to reach the pad and be set. If the ground is soft after heavy rain, delivery may need to wait until the site can carry the transport. Send us the address and a few photos of the entrance, and we will confirm the plan for that property. Delivery is priced per mile and quoted separately from the home's cash price; [how delivery is priced in Texas](/blog/how-manufactured-home-delivery-is-priced-in-texas) explains what goes into that quote. To compare homes first, start with [browse our homes](/browse) or see [tiny homes](/tiny-homes) for one-bedroom options. If you still need land, see [land and home packages](/land-home-packages).",
      },
    ],
    faq: [
      {
        q: "Who sets the rules for land in a Dallas suburb's ETJ?",
        a: "It depends on the tract. Land in a city's extraterritorial jurisdiction sits outside city limits but can still fall under city subdivision rules, while the county handles septic permits in unincorporated areas. Deed restrictions can also apply. Ask both the city and the county before you buy.",
      },
      {
        q: "Why does Blackland Prairie clay matter for a manufactured home near Dallas?",
        a: "Blackland Prairie clay swells when wet and shrinks when dry. That movement makes the pad, blocking and anchoring under the home important, so the site should be prepared for the soil and the home installed to its installation instructions. A contractor's site visit sets the exact site-work bid.",
      },
      {
        q: "Which counties around Dallas do buyers look at for acreage?",
        a: "Buyers who want acreage near Dallas often look east to Kaufman County, south to Ellis County, northeast to Hunt County, or southwest to Johnson County, where unincorporated land is more common than inside Dallas. Send us the property address and we will confirm delivery for that site.",
      },
      {
        q: "What should I check before a manufactured home is delivered to rural land near Dallas?",
        a: "Check the route in. Look at the county road, gate width, culverts, low lines and trees, and whether the ground can carry the transport after rain. A double wide arrives in two sections, so each needs room to reach the pad. Send photos of the entrance with the address.",
      },
    ],
  },
  "san-antonio": {
    intro: "San Antonio spreads across Bexar County, and the land changes from the limestone hills to the north to flatter country to the south and east. Buyers who want room for a manufactured home often look past the city limits toward Medina County to the west, Atascosa County to the south, Wilson County to the southeast, or Bandera County in the Hill Country. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across South and Central Texas with its own crew. Send us the property address and we will confirm delivery and quote it per mile. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Bexar County, the Edwards Aquifer and nearby counties",
        body: "Inside San Antonio or another city with zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification, but recorded deed restrictions can still rule one out. Outside city limits, Bexar County Public Works permits septic systems. Part of northern Bexar County sits over the Edwards Aquifer recharge zone, where state rules in 30 TAC Section 285.40 add septic requirements, so ask the county whether your tract is in that zone before planning a septic system. South and east of San Antonio, Atascosa and Wilson counties handle their own permits, and to the west and north, Medina and Bandera counties do the same. Bexar, Medina, Atascosa, Wilson, Bandera and Guadalupe counties are all in Wind Zone I under Texas Occupations Code Section 1201.256. We do not list permit fees, because those come from the county.",
      },
      {
        heading: "Limestone, caliche and clay: site prep around San Antonio",
        body: "North of San Antonio, the Hill Country edge of Bexar County and neighboring Bandera County are mostly limestone and caliche, with thin soil over rock. Trenching for water, septic or electric lines there can take more work than on deep soil. South and east of the city, toward Atascosa and Wilson counties, soils are deeper and include clays that shrink and swell with moisture, so the pad and base should be prepared for that movement. Rural properties outside city service may use a well or a rural water supplier, and the electric provider depends on the location. Utility work is estimated first, then bid exactly after a contractor visits the property. See [what's included in setup](/whats-included-in-setup) for each setup item.",
      },
      {
        heading: "Single wide or double wide on land around San Antonio",
        body: "The right size depends on the household and the land. A single wide is one section, which can suit a smaller tract or a tighter budget. A double wide arrives in two sections that are joined on site, and it gives a larger family more bedrooms and living space. Around San Antonio, a rural tract in Medina, Atascosa or Wilson County often has room for either, while a smaller property may fit a single wide more easily. Compare current floor plans when you [browse our homes](/browse), see [tiny homes](/tiny-homes) for one-bedroom homes, and read [single-wide vs. double-wide manufactured homes in Texas](/blog/single-wide-vs-double-wide-texas) for a side-by-side look. If you are buying land and a home together, [land and home packages](/land-home-packages) shows current options. Before delivery, check that the entrance and the route to the pad can take the transport, and send us photos with the address so we can confirm the plan.",
      },
    ],
    faq: [
      {
        q: "Does the Edwards Aquifer recharge zone affect a septic system in Bexar County?",
        a: "It can. Part of northern Bexar County lies over the Edwards Aquifer recharge zone, where 30 TAC Section 285.40 adds requirements for septic systems. A septic system in Bexar County needs a permit through Bexar County Public Works, which can tell you whether your tract is in the recharge zone.",
      },
      {
        q: "Where do buyers find land for a manufactured home outside San Antonio?",
        a: "Many look beyond the Bexar County city limits: west into Medina County, south into Atascosa County, southeast into Wilson County, or north and west into Bandera County. Each county handles permits for its unincorporated areas, so check with the county where the land sits.",
      },
      {
        q: "Is San Antonio in a hurricane wind zone?",
        a: "No. Bexar County is in Wind Zone I. Texas Occupations Code Section 1201.256 names 15 Wind Zone II counties, all along the Gulf Coast, and places every other Texas county in Wind Zone I. Medina, Atascosa, Wilson and Bandera counties are Wind Zone I as well.",
      },
      {
        q: "Should I choose a single wide or a double wide for land near San Antonio?",
        a: "It depends on your household and the property. A single wide is one section and can fit a smaller tract or budget. A double wide comes in two sections joined on site and offers more space. Browse our homes to compare floor plans, and we can go over which fits your land.",
      },
    ],
  },
  "houston": {
    intro: "Houston is unusual among large Texas cities because it has no zoning ordinance, so inside the city, recorded deed restrictions do much of the work that zoning does elsewhere. Many buyers who want acreage look outside Harris County, north into Montgomery County, west into Waller County, or east into Liberty and Chambers counties. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across the Gulf Coast and East Texas with its own crew. Send us the property address and we will confirm the delivery route and quote delivery per mile. Call (830) 381-1309 or send a request through the contact form.",
    sections: [
      {
        heading: "Deed restrictions, floodplain permits and wind zones around Houston",
        body: "Inside Houston, check the recorded deed restrictions for the subdivision, which are kept in the county's real property records and differ from one subdivision to the next. In unincorporated Harris County, development needs a permit from the Harris County Office of the County Engineer, and property in a mapped floodplain has added requirements. Fort Bend, Montgomery, Liberty, Waller, Brazoria and Chambers counties set their own rules. Wind zone matters here more than anywhere else we serve. Harris, Fort Bend, Montgomery, Liberty and Waller counties are in Wind Zone I, but Brazoria, Chambers and Galveston counties are in Wind Zone II under Texas Occupations Code Section 1201.256. A manufactured home built on or after September 1, 1997, must meet HUD Wind Zone II standards to be installed in a Wind Zone II county. Confirm the county and the home's wind zone rating before you buy.",
      },
      {
        heading: "Gulf Coast clay, drainage and elevation near Houston",
        body: "The Houston area sits on the Gulf Coast prairie, where flat ground and heavy clay soils drain slowly. That makes drainage and elevation the first site questions for many properties. Check whether the land is in a mapped floodplain, using the county's floodplain lookup or FEMA flood maps, and ask the county whether the home must sit at a set elevation. A pad should be graded so water drains away from the home, not under it. In the Wind Zone II counties along the coast, the home also has to be built and anchored to the higher wind standard. Outside city utilities, rural tracts may use a water well, a water supply corporation and a septic system. Utility work is estimated first, then bid exactly after a contractor visits. See [what's included in setup](/whats-included-in-setup).",
      },
      {
        heading: "Timing and access for delivery around Houston",
        body: "Gulf Coast weather affects delivery timing. Heavy rain can leave rural roads and homesites soft, and a transport needs firm ground to reach the pad, so a delivery date can move when the site is wet. Plan the route as well: check the driveway or county road, gate width, culverts, low lines and trees. If the property is in a mapped floodplain, settle the county's elevation requirements before the pad is built, because changing the pad later costs time. [How long delivery and setup take in Texas](/blog/how-long-manufactured-home-delivery-and-setup-take-in-texas) explains the steps from order to move-in. To compare homes, start with [browse our homes](/browse), or see [tiny homes](/tiny-homes) for one-bedroom options. If you still need land, [land and home packages](/land-home-packages) shows how a home and land can be sold together. Send us the address and photos of the entrance, and we will confirm the delivery plan.",
      },
    ],
    faq: [
      {
        q: "Which counties near Houston are in Wind Zone II?",
        a: "Brazoria, Chambers and Galveston counties are in Wind Zone II under Texas Occupations Code Section 1201.256. Harris, Fort Bend, Montgomery, Liberty and Waller counties are in Wind Zone I. A manufactured home built on or after September 1, 1997, must meet HUD Wind Zone II standards to be installed in a Wind Zone II county.",
      },
      {
        q: "Do I need a floodplain permit for a manufactured home in unincorporated Harris County?",
        a: "Development in unincorporated Harris County needs a permit from the Harris County Office of the County Engineer, and property in a mapped floodplain has added requirements. Check the county's floodplain information for the address, and call the office before you plan the placement.",
      },
      {
        q: "Can deed restrictions stop me from placing a manufactured home in Houston?",
        a: "Yes. Houston has no zoning ordinance, so recorded deed restrictions govern land use where a subdivision has them. They differ by subdivision and are kept in the county's real property records. Read the restrictions for your property before you buy a home.",
      },
      {
        q: "Can heavy rain delay a manufactured home delivery near Houston?",
        a: "It can. Soft ground after heavy rain can keep a transport from reaching the pad safely, so delivery may wait until the site is firm. If the property is in a mapped floodplain, settle any county elevation requirements before the pad is built.",
      },
    ],
  },
  "new-braunfels": {
    intro: "New Braunfels sits where the Hill Country meets the plains, along the Guadalupe and Comal rivers, and the city stretches across both Comal and Guadalupe counties. Buyers here often place a manufactured home on acreage outside the city, toward the Hill Country in northern Comal County and western Hays County, or east and south into Guadalupe and Caldwell counties. Texas Mobile Home Co sells new single wide and double wide manufactured homes, from compact single-section layouts to four-bedroom double wides, and delivers them with its own crew. Send us the property address and we will confirm delivery and quote it per mile. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Comal, Guadalupe, Hays and Caldwell county rules",
        body: "Inside New Braunfels city limits, city rules apply, and in a city with zoning, Texas Occupations Code Section 1201.008 requires the city to allow a new HUD-code manufactured home in at least one residential classification. Recorded deed restrictions can still rule a home out. Outside city limits, the county where the land sits handles permits, and because New Braunfels crosses county lines, confirm whether your tract is in Comal or Guadalupe County. Parts of Comal and Hays counties lie over the Edwards Aquifer recharge zone, where 30 TAC Section 285.40 adds septic requirements. If you plan a private well in Comal County, check with the Comal Trinity Groundwater Conservation District and the county about the rules for that location. Comal, Guadalupe, Hays and Caldwell counties are all in Wind Zone I under Texas Occupations Code Section 1201.256. Ask the city or county about your tract before you buy.",
      },
      {
        heading: "Hill Country rock, clay soils and rural utilities near New Braunfels",
        body: "North and west of New Braunfels, the Hill Country in Comal and Hays counties is limestone with thin, rocky soil and caliche. Digging for a septic system, water line or electric trench there can mean cutting through rock, and some tracts have enough slope that leveling the pad takes extra work. East and south of town, toward Guadalupe and Caldwell counties, the ground turns to deeper prairie soils that include clays that swell when wet and shrink when dry. Many rural properties outside the city rely on a private well or a rural water supply corporation, plus a septic system, and the electric provider depends on the address. Utility work is estimated first, then bid exactly after a contractor visits the property. The full list of setup items is on [what's included in setup](/whats-included-in-setup).",
      },
      {
        heading: "Buying a manufactured home near New Braunfels, step by step",
        body: "Start with the household. Count the bedrooms you need, then compare floor plans when you [browse our homes](/browse), from compact single-section homes to four-bedroom double wides. If one bedroom is enough, see [tiny homes](/tiny-homes). Next, look at the land. If you already own a tract or are buying one, check the county, any deed restrictions, water, septic and electric, and the route in for delivery. [What to check on Texas land before a manufactured home](/blog/what-to-check-on-texas-land-before-a-manufactured-home) has the full checklist, and [how to put a mobile home on your land in Texas](/blog/how-to-put-a-mobile-home-on-your-land-in-texas) explains the licensed-installer rule. If you need land and a home together, see [land and home packages](/land-home-packages). Hill Country tracts north and west of town can be sloped or rocky, so a site visit matters before anyone quotes the pad and utility work. Send us the address and photos of the entrance, and we will confirm delivery and setup for that property. Then review [how pricing works](/how-pricing-works) so you know what the cash price covers and what is quoted separately.",
      },
    ],
    faq: [
      {
        q: "Is my New Braunfels property in Comal County or Guadalupe County?",
        a: "It could be either. New Braunfels extends across both Comal and Guadalupe counties, and the county decides which office handles permits outside city limits. Your property tax statement or the county appraisal district record shows the county. Check with that county before planning septic or site work.",
      },
      {
        q: "Do I need a permit for a water well on land in Comal County?",
        a: "Check before you drill. The Comal Trinity Groundwater Conservation District oversees Trinity Aquifer wells in Comal County, and county rules on lot size and sewage can apply to wells in new subdivisions. Contact the district and the county about your tract. A rural water supply corporation may be an option where one serves the area.",
      },
      {
        q: "Is rocky Hill Country ground a problem for setting a manufactured home near New Braunfels?",
        a: "Not usually a problem, but it can change the site work. Limestone and caliche north and west of New Braunfels can make trenching for utilities or a septic system harder, and sloped tracts may need more leveling. A contractor's visit to the property sets the exact site-work bid.",
      },
      {
        q: "What should I check on Hill Country land near New Braunfels before delivery?",
        a: "Check slope, rock and access. Sloped tracts may need more leveling, limestone and caliche can make trenching harder, and a narrow or steep entrance can complicate delivery. Also confirm water, septic and electric. Send us the address and photos of the entrance so we can review the site.",
      },
    ],
  },
  "el-paso": {
    intro: "El Paso sits in El Paso County, in far West Texas. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Start with the floor plan, then send the property address so we can confirm the delivery route and quote delivery for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Where a manufactured home may be placed in El Paso",
        body: "Inside El Paso city limits, the zoning code defines a HUD-code manufactured home and requires a placement permit from the building official before a home is placed for occupancy. The residential manufactured home subdivision rules require skirting, anchoring to a permanent foundation, and no more than one manufactured home on a subdivision lot. A separate rule allows a secondary manufactured home in the ranch and farm district on a site of at least one acre, with its own placement permit, skirting, and setbacks. Those city rules do not apply to every tract, and recorded deed restrictions can still limit a home. Outside city limits, El Paso County says it does not issue building permits and does not have zoning authority, so confirm the jurisdiction for the address before you buy.",
      },
      {
        heading: "Septic permits and floodplain offices in El Paso County",
        body: "If the land is not on public sewer, an on-site sewage facility needs a county permit. El Paso County Public Works runs the On-Site Sewage Facility program and lists a construction permit and a license to operate. Inside a city on public sewer, that county septic step may not apply, so ask which office covers the tract. For floodplain questions inside city limits, the City of El Paso Planning and Inspections department publishes the city flood-zone information. El Paso County is Wind Zone I under Texas Occupations Code Section 1201.256. Utility hookups are estimated by phone, then bid after a contractor visits the land. See [what's included in setup](/whats-included-in-setup) for the setup list.",
      },
      {
        heading: "Choosing a home for an El Paso County site",
        body: "Compare single wide and double wide floor plans when you [browse our homes](/browse). If you still need land, [land and home packages](/land-home-packages) shows how a home and land can be sold together. A double wide travels as two sections, so the driveway or road needs room for the transport. Send photos of the entrance with the address, and we will confirm the delivery plan. See [how pricing works](/how-pricing-works) for what the cash price covers.",
      },
    ],
    faq: [
      {
        q: "Does El Paso require a permit to place a manufactured home?",
        a: "Yes, inside city limits. The El Paso zoning code says a manufactured home cannot be placed for occupancy until the owner has a placement permit from the building official.",
      },
      {
        q: "Who issues a septic permit in unincorporated El Paso County?",
        a: "El Paso County Public Works runs the On-Site Sewage Facility program. It lists a construction permit and, after the work is approved, a license to operate.",
      },
      {
        q: "Does El Paso County issue building permits outside the city?",
        a: "No. The county permits page says the county does not issue building permits and does not have zoning authority. Confirm whether the tract is inside a city before you ask that office.",
      },
      {
        q: "Is El Paso County in Wind Zone I or Wind Zone II?",
        a: "Wind Zone I. Texas Occupations Code Section 1201.256 lists the Wind Zone II counties and places every other Texas county in Wind Zone I. El Paso County is not on the Wind Zone II list.",
      },
    ],
  },
  "lubbock": {
    intro: "Lubbock is in Lubbock County on the South Plains. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Pick a floor plan, then send the property address so delivery can be quoted for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Septic permits for Lubbock and Lubbock County",
        body: "Lubbock County Public Works handles septic and on-site sewage facility permitting. The county publishes both a Lubbock County permit application and a City of Lubbock permit application, plus an electronic septic permitting link. A new system generally needs that permit before it is installed. Ask the county which application matches the address, because a city lot and an unincorporated tract are not the same filing. Recorded deed restrictions can still limit a manufactured home even when the land is outside a city.",
      },
      {
        heading: "Floodplain permits in the City of Lubbock and the county",
        body: "Inside Lubbock city limits, the city floodplain page says development in the city floodplain needs a permit, and it points permit questions to Development Engineering. Outside city limits, Lubbock County Public Works publishes the county floodplain management information. The Lubbock Central Appraisal District appraises property in Lubbock County and does not issue floodplain permits. Lubbock County is Wind Zone I under Texas Occupations Code Section 1201.256. Utility work is estimated by phone, then bid after a contractor visits. The setup list is on [what's included in setup](/whats-included-in-setup).",
      },
      {
        heading: "From a floor plan to delivery near Lubbock",
        body: "[Browse our homes](/browse) to compare floor plans. The [single-wide and double-wide guide](/blog/single-wide-vs-double-wide-texas) explains what changes besides price. If the land is not settled yet, see [land and home packages](/land-home-packages). Send the address and photos of the entrance so we can confirm access for the transport.",
      },
    ],
    faq: [
      {
        q: "Who handles septic permits in Lubbock County?",
        a: "Lubbock County Public Works handles septic and on-site sewage facility permitting. It publishes a county application and a City of Lubbock application.",
      },
      {
        q: "Where do I ask about a floodplain permit in the City of Lubbock?",
        a: "The City of Lubbock floodplain page says development in the city floodplain requires a permit, and it directs permit questions to Development Engineering.",
      },
      {
        q: "Who handles floodplain questions in unincorporated Lubbock County?",
        a: "Lubbock County Public Works publishes the county floodplain management information for unincorporated Lubbock County.",
      },
      {
        q: "Is Lubbock County in Wind Zone II?",
        a: "No. Lubbock County is Wind Zone I. Texas Occupations Code Section 1201.256 lists the Wind Zone II counties, and Lubbock County is not on that list.",
      },
    ],
  },
  "corpus-christi": {
    intro: "Corpus Christi is in Nueces County on the Gulf Coast. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Choose a floor plan, then send the property address so we can quote delivery for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Coastal windstorm rules for Corpus Christi",
        body: "Nueces County is a designated windstorm catastrophe area. The Texas Department of Insurance windstorm map places structures in Corpus Christi under the Inland I requirements, including a 120 mph design wind speed, even where the city is split by the Inland I and Inland II line. Nueces County is also on the Wind Zone II list in Texas Occupations Code Section 1201.256, so a home placed there has to meet that manufactured-home wind standard. Ask the insurer and the local building office what inspection applies to the exact address. A Corpus Christi mailing address is not always inside Nueces County.",
      },
      {
        heading: "Septic and floodplain offices around Corpus Christi",
        body: "The Corpus Christi-Nueces County Public Health District takes applications for on-site sewage facilities. Outside city limits, Nueces County Public Works handles floodplain development permits for unincorporated Nueces County. Inside Corpus Christi city limits, ask the city floodplain office about the address. The Nueces Central Appraisal District appraises property in Nueces County. Utility costs are estimated by phone, then bid after a contractor visits the land. Setup items are listed on [what's included in setup](/whats-included-in-setup).",
      },
      {
        heading: "Choosing a home for a Nueces County site",
        body: "[Browse our homes](/browse) to compare floor plans. If you are weighing one section against two, read the [single-wide and double-wide guide](/blog/single-wide-vs-double-wide-texas). If you still need land, see [land and home packages](/land-home-packages). Send the address and photos of the entrance, and we will confirm the delivery plan.",
      },
    ],
    faq: [
      {
        q: "Is Corpus Christi in a windstorm catastrophe area?",
        a: "Yes. Nueces County is a designated catastrophe area, and the Texas Department of Insurance map says structures in Corpus Christi are subject to the Inland I windstorm requirements.",
      },
      {
        q: "Is Nueces County in Wind Zone II?",
        a: "Yes. Texas Occupations Code Section 1201.256 lists Nueces County among the Wind Zone II counties.",
      },
      {
        q: "Who takes septic applications in Nueces County?",
        a: "The Corpus Christi-Nueces County Public Health District publishes the septic application page for the area.",
      },
      {
        q: "Who handles floodplain permits outside Corpus Christi city limits?",
        a: "Nueces County Public Works handles floodplain development for areas of Nueces County outside city limits.",
      },
    ],
  },
  "amarillo": {
    intro: "Amarillo sits in both Potter County and Randall County. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Start with the floor plan, then send the property address so delivery can be quoted for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Septic permits in Amarillo, Potter County, and Randall County",
        body: "The Amarillo Area Public Health District permits and inspects on-site sewage facilities in the City of Amarillo, the City of Canyon, Potter County, and Randall County. A permit is required to install, repair, replace, or alter a system in those areas. The health district also publishes lot-size notes for properties with a private well and properties on a public water supply. Confirm the county and whether the tract is inside city limits before you file. The Potter-Randall Appraisal District appraises property in both counties.",
      },
      {
        heading: "Floodplain questions for an Amarillo-area tract",
        body: "Inside Amarillo, the city's flood-damage rules apply to special flood hazard areas in city jurisdiction. Outside the city, ask the county for that tract. Randall County's floodplain FAQ says floodplain questions can be sent to the county floodplain administrator. Potter County and Randall County are Wind Zone I under Texas Occupations Code Section 1201.256. Utility hookups are bid after a contractor visits. See [what's included in setup](/whats-included-in-setup) for the setup list.",
      },
      {
        heading: "Choosing a home for an Amarillo-area site",
        body: "[Browse our homes](/browse) to compare current homes. If one section or two is still an open question, read the [single-wide and double-wide guide](/blog/single-wide-vs-double-wide-texas). If you still need land, see [land and home packages](/land-home-packages). Send the address and photos of the entrance so we can confirm the delivery plan.",
      },
    ],
    faq: [
      {
        q: "Who permits septic systems in Potter and Randall counties?",
        a: "The Amarillo Area Public Health District permits on-site sewage facilities in Amarillo, Canyon, Potter County, and Randall County.",
      },
      {
        q: "Is Amarillo only in Potter County?",
        a: "No. Amarillo sits in both Potter County and Randall County. Confirm the county for the exact tract before you ask about permits.",
      },
      {
        q: "Are Potter and Randall counties in Wind Zone II?",
        a: "No. Both are Wind Zone I. Texas Occupations Code Section 1201.256 lists the Wind Zone II counties, and neither Potter County nor Randall County is on that list.",
      },
      {
        q: "Who answers floodplain questions in Randall County?",
        a: "Randall County's floodplain FAQ says you can ask the county floodplain administrator whether a property is in a floodplain. Inside Amarillo city limits, the city's flood rules apply.",
      },
    ],
  },
  "mcallen": {
    intro: "McAllen is in Hidalgo County in the Rio Grande Valley. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Choose a floor plan, then send the property address so we can quote delivery for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Septic permits around McAllen and Hidalgo County",
        body: "Hidalgo County Planning lists the county as the septic permitting office for unincorporated Hidalgo County and for several cities, including McAllen, where the county administers the program. The county permitting procedure says an on-site sewage facility application needs Environmental Health approval, and a lot under half an acre without sanitary sewer needs a design plan from a licensed engineer. Properties in a designated flood zone also need floodplain administrator approval before a county permit is issued. Ask the county whether the exact address is in its program or in a city that runs its own office.",
      },
      {
        heading: "McAllen floodplain review and Hidalgo County appraisal",
        body: "Inside McAllen city limits, the city code names the city engineer as the floodplain administrator, and a development permit is required for work covered by that floodplain article. The City of McAllen GIS site includes a FEMA flood-zone map. The Hidalgo County Appraisal District appraises property in Hidalgo County. Hidalgo County is Wind Zone I under Texas Occupations Code Section 1201.256. Utility costs are estimated by phone, then bid after a contractor visits. Setup items are on [what's included in setup](/whats-included-in-setup).",
      },
      {
        heading: "Choosing a home for a McAllen-area site",
        body: "[Browse our homes](/browse) to compare floor plans. See [how pricing works](/how-pricing-works) for what the cash price covers. If you still need land, [land and home packages](/land-home-packages) shows current packages. Send the address and photos of the entrance, and we will confirm the delivery plan.",
      },
    ],
    faq: [
      {
        q: "Who handles septic permits for McAllen addresses?",
        a: "Texas Commission on Environmental Quality records list Hidalgo County as the authorized agent for the City of McAllen septic program. Confirm the office for the exact address before you file.",
      },
      {
        q: "Who is the floodplain administrator for the City of McAllen?",
        a: "McAllen's city code names the city engineer as the floodplain administrator and requires a development permit for covered work in a special flood hazard area.",
      },
      {
        q: "Is Hidalgo County in Wind Zone II?",
        a: "No. Hidalgo County is Wind Zone I. It is not on the Wind Zone II list in Texas Occupations Code Section 1201.256.",
      },
      {
        q: "Where can I look up a McAllen flood zone?",
        a: "The City of McAllen GIS site includes a FEMA flood-zone map. Confirm the result with the city for the exact address.",
      },
    ],
  },
  "laredo": {
    intro: "Laredo is in Webb County on the Rio Grande. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Pick a floor plan, then send the property address so delivery can be quoted for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Septic permits inside Laredo and in Webb County",
        body: "Inside Laredo city limits, the City of Laredo Health Department lists on-site sewage facility septic permits. Outside city limits, Webb County Planning publishes the county on-site sewage facility application and requires a development determination before other county applications. The county application packet asks for installer information, a site evaluation, and proof of ownership. Ask which office covers the tract, because a Laredo city lot and an unincorporated Webb County tract are filed with different offices.",
      },
      {
        heading: "Laredo floodplain permits and Webb County appraisal",
        body: "Inside Laredo city limits, the City of Laredo Building Development Services page lists the floodplain development permit. The city's land development code requires that permit before development in a special flood hazard area. City planning maps include a floodplain layer. The Webb County Appraisal District appraises property in Webb County. Webb County is Wind Zone I under Texas Occupations Code Section 1201.256. Utility hookups are estimated by phone, then bid after a contractor visits. See [what's included in setup](/whats-included-in-setup) and [how pricing works](/how-pricing-works).",
      },
      {
        heading: "Choosing a home for a Webb County site",
        body: "[Browse our homes](/browse) to compare current homes. If you still need land, see [land and home packages](/land-home-packages). A double wide needs room on the road and the driveway for two sections. Send the address and photos of the entrance so we can confirm access.",
      },
    ],
    faq: [
      {
        q: "Who issues a septic permit inside Laredo city limits?",
        a: "The City of Laredo Health Department lists on-site sewage facility septic permits for addresses inside the city.",
      },
      {
        q: "Who issues a septic permit in unincorporated Webb County?",
        a: "Webb County Planning publishes the county on-site sewage facility application for unincorporated Webb County.",
      },
      {
        q: "Where do I get a floodplain development permit in Laredo?",
        a: "The City of Laredo Building Development Services page lists the floodplain development permit application for work in the city.",
      },
      {
        q: "Is Webb County in Wind Zone II?",
        a: "No. Webb County is Wind Zone I. It is not on the Wind Zone II list in Texas Occupations Code Section 1201.256.",
      },
    ],
  },
  "waco": {
    intro: "Waco is in McLennan County in Central Texas. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Start with the floor plan, then send the property address so we can quote delivery for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Septic permits in Waco and McLennan County",
        body: "The Waco-McLennan County Public Health District runs the on-site sewage facility program for McLennan County, the cities in the county, and the City of Waco. A permit is required, and the county order says permits apply regardless of lot size. The application asks for a site and soil evaluation and a system design. If the property is inside Waco or its extraterritorial jurisdiction, the health district's instructions also point applicants to City of Waco Planning. Outside that area, they point to the McLennan County Engineer's office.",
      },
      {
        heading: "Waco and McLennan County floodplain offices",
        body: "Inside Waco city limits, City of Waco Watershed Engineering administers the city floodplain program and publishes a floodplain viewer. Outside city limits, the McLennan County Engineer's Office handles floodplain determinations and permits for unincorporated McLennan County. The McLennan Central Appraisal District appraises property in McLennan County. McLennan County is Wind Zone I under Texas Occupations Code Section 1201.256. Utility costs are estimated by phone, then bid after a contractor visits. See [what's included in setup](/whats-included-in-setup).",
      },
      {
        heading: "Choosing a home for a McLennan County site",
        body: "[Browse our homes](/browse) to compare floor plans. The [single-wide and double-wide guide](/blog/single-wide-vs-double-wide-texas) covers the tradeoffs. If you still need land, see [land and home packages](/land-home-packages). Send the address and photos of the entrance, and we will confirm the delivery plan.",
      },
    ],
    faq: [
      {
        q: "Who issues septic permits in McLennan County?",
        a: "The Waco-McLennan County Public Health District administers the on-site sewage facility program for McLennan County, cities in the county, and the City of Waco.",
      },
      {
        q: "Who handles floodplain questions inside Waco city limits?",
        a: "City of Waco Watershed Engineering administers the city floodplain program and publishes a floodplain viewer.",
      },
      {
        q: "Who handles floodplain questions in unincorporated McLennan County?",
        a: "The McLennan County Engineer's Office handles floodplain determinations and permits for unincorporated areas of the county.",
      },
      {
        q: "Is McLennan County in Wind Zone II?",
        a: "No. McLennan County is Wind Zone I. It is not on the Wind Zone II list in Texas Occupations Code Section 1201.256.",
      },
    ],
  },
  "fort-worth": {
    intro: "Fort Worth is in Tarrant County. Texas Mobile Home Co sells new single wide and double wide manufactured homes and delivers them across Texas. Choose a floor plan, then send the property address so delivery can be quoted for that site. Call (830) 381-1309 or use the contact form.",
    sections: [
      {
        heading: "Septic permits in Fort Worth and Tarrant County",
        body: "Inside Fort Worth city limits, the City of Fort Worth Environmental Services Department permits and inspects on-site sewage facilities. Outside the city, Tarrant County Engineering Services issues the county septic permit, and the county order requires lots of at least one acre, net of drainage and floodplain easements, for subdivisions of single-family dwellings. The county FAQ says Fort Worth, Arlington, Burleson, and a few other local offices also handle septic in their own areas. Confirm the city and the county for the exact tract. The Tarrant Appraisal District appraises property in Tarrant County.",
      },
      {
        heading: "Fort Worth floodplain review",
        body: "Inside Fort Worth city limits, the City of Fort Worth Floodplain Management group reviews applications to build in the floodplain and can say whether an address is in a regulatory floodplain. Tarrant County is Wind Zone I under Texas Occupations Code Section 1201.256. Fort Worth extends toward nearby counties, so confirm the county for the exact tract. Utility hookups are estimated by phone, then bid after a contractor visits. See [what's included in setup](/whats-included-in-setup) and [how pricing works](/how-pricing-works).",
      },
      {
        heading: "Choosing a home for a Fort Worth-area site",
        body: "[Browse our homes](/browse) to compare current homes. If you still need land, see [land and home packages](/land-home-packages). If you are also looking east, see homes in [Dallas](/mobile-homes-dallas-tx). Send the address and photos of the entrance so we can confirm the delivery plan.",
      },
    ],
    faq: [
      {
        q: "Who permits a septic system inside Fort Worth city limits?",
        a: "The City of Fort Worth Environmental Services Department permits and inspects on-site sewage facilities inside the city.",
      },
      {
        q: "What lot size does Tarrant County require for a new septic system?",
        a: "Tarrant County's November 11, 2025 order says subdivisions of single-family dwellings need lots of at least one acre, net of drainage and floodplain easements.",
      },
      {
        q: "Who reviews floodplain building questions in Fort Worth?",
        a: "The City of Fort Worth Floodplain Management group reviews applications to build in the floodplain and provides floodplain information for an address.",
      },
      {
        q: "Is Tarrant County in Wind Zone II?",
        a: "No. Tarrant County is Wind Zone I. It is not on the Wind Zone II list in Texas Occupations Code Section 1201.256.",
      },
    ],
  },

}

export function cityPolish(slug: string): CityPolish | undefined {
  return CITY_POLISH[slug]
}
