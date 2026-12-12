// Town-specific buyer guidance for service-area pages that do not yet have a
// recorded project in data/placed-homes.json.
//
// Indexation policy (docs/operations/semrush-indexation-review.md): a town page
// is indexable only with meaningful local project evidence OR genuinely
// distinct, source-linked buyer guidance. These entries are the second kind.
// Every statement is about which public office covers a parcel, what to check,
// and what Home Placer needs to quote — linked to the responsible official
// source. No projects, addresses, prices, reviews, counts, or approval claims.
// Re-check the official links when sourceCheckedAt is updated.

export interface LocalGuideSource {
  label: string;
  url: string;
}

export interface LocalGuide {
  /** Which government office is responsible, in plain language. */
  jurisdiction: string;
  /** Town-specific buyer questions (also emitted as FAQPage JSON-LD). */
  questions: { q: string; a: string }[];
  /** Official sources the guidance points buyers to. */
  sources: LocalGuideSource[];
  sourceCheckedAt: string;
}

export const localGuides: Record<string, LocalGuide> = {
  "surfside-beach": {
    "jurisdiction": "Land inside the Town of Surfside Beach limits follows the town's own planning, building, and zoning rules. Many nearby addresses outside the town limits are in unincorporated Horry County, where Horry County Planning and Zoning and Code Enforcement apply. Confirm which one covers the parcel before you choose a model.",
    "questions": [
      {
        "q": "Can I put a manufactured home on a lot in Surfside Beach, SC?",
        "a": "It depends on the parcel's zoning, recorded restrictions, and which government covers it. Ask the Town of Surfside Beach Planning, Building & Zoning office for land inside town limits, or Horry County Planning and Zoning for land outside them, whether a manufactured home is allowed on that parcel before you commit."
      },
      {
        "q": "What should I check on a coastal lot near Surfside Beach?",
        "a": "Look up the parcel's flood zone on FEMA's Flood Map Service Center, then ask the permitting office which elevation, foundation, and installation requirements apply. Flood zone and elevation can affect site work, insurance, and lender review, so get answers for the actual address rather than the neighborhood."
      },
      {
        "q": "What does Home Placer need to price a Surfside Beach-area package?",
        "a": "Send the parcel address or tax map number, any HOA or deed-restriction documents, and what you know about water, sewer, and power at the lot. With that, we can discuss a model and a written scope that lists included site work, allowances, and exclusions for that property."
      }
    ],
    "sources": [
      {
        "label": "Town of Surfside Beach Planning, Building & Zoning",
        "url": "https://surfsidebeach.org/184/Planning-Building-Zoning"
      },
      {
        "label": "Horry County Planning and Zoning",
        "url": "https://www.horrycountysc.gov/departments/planning-and-zoning/"
      },
      {
        "label": "Horry County Code Enforcement (building permits and inspections)",
        "url": "https://www.horrycountysc.gov/Departments/Code-Enforcement"
      },
      {
        "label": "FEMA Flood Map Service Center (look up the parcel's flood zone)",
        "url": "https://msc.fema.gov/portal/home"
      }
    ],
    "sourceCheckedAt": "2026-12-12"
  },
  "socastee": {
    "jurisdiction": "Socastee is an unincorporated community, so most parcels are under Horry County Planning and Zoning for zoning and Horry County Code Enforcement for permits and inspections. Confirm the parcel has not been annexed into a city before relying on county rules.",
    "questions": [
      {
        "q": "Who approves a manufactured home in Socastee, SC?",
        "a": "For most Socastee parcels, Horry County decides: Planning and Zoning confirms whether the zoning allows a manufactured home, and Code Enforcement handles the placement permit and inspections. Recorded deed restrictions or an HOA can still limit home type, so review those documents for the specific lot too."
      },
      {
        "q": "Do lots near the Intracoastal Waterway need extra review?",
        "a": "Often. Land near the Intracoastal Waterway and area creeks can fall in a mapped flood zone. Check the parcel on FEMA's Flood Map Service Center and ask the county which elevation and foundation requirements apply, because those answers can change site work, insurance, and what a lender will require."
      },
      {
        "q": "What utilities serve Socastee lots?",
        "a": "Many Horry County lots use Grand Strand Water & Sewer Authority or a city system for water and sewer, while some rural parcels rely on a private well and septic. Power may come from Horry Electric Cooperative, Santee Cooper, or Duke Energy. Confirm the actual providers and connection points for your parcel."
      }
    ],
    "sources": [
      {
        "label": "Horry County Planning and Zoning",
        "url": "https://www.horrycountysc.gov/departments/planning-and-zoning/"
      },
      {
        "label": "Horry County Code Enforcement (building permits and inspections)",
        "url": "https://www.horrycountysc.gov/Departments/Code-Enforcement"
      },
      {
        "label": "FEMA Flood Map Service Center (look up the parcel's flood zone)",
        "url": "https://msc.fema.gov/portal/home"
      }
    ],
    "sourceCheckedAt": "2026-12-12"
  },
  "carolina-forest": {
    "jurisdiction": "Carolina Forest is an unincorporated area of Horry County, so zoning and placement permits generally run through Horry County Planning and Zoning and Code Enforcement. Much of the area was developed as planned subdivisions, so recorded covenants and HOA rules often matter as much as zoning.",
    "questions": [
      {
        "q": "Are manufactured homes allowed in Carolina Forest neighborhoods?",
        "a": "Many Carolina Forest neighborhoods are planned subdivisions with recorded covenants and HOAs, and those documents can restrict home type, size, or foundation. Read the recorded restrictions for the specific lot, then confirm the zoning with Horry County Planning and Zoning before you choose a model or sign a land contract."
      },
      {
        "q": "What if the Carolina Forest-area lot is outside a subdivision?",
        "a": "Then zoning, road access, and utilities usually decide the question. Ask Horry County Planning and Zoning whether the parcel's zoning allows a manufactured home, check whether delivery trucks can reach the site, and confirm water, sewer or septic, and power before Home Placer prices a written home-and-setup scope."
      },
      {
        "q": "How do I start a package for a Carolina Forest-area lot?",
        "a": "Send Home Placer the parcel address or tax map number and any HOA or covenant documents. We can help you shortlist models that fit the lot, list the questions for the county and your lender, and prepare a written scope that separates the home, site work, allowances, and exclusions."
      }
    ],
    "sources": [
      {
        "label": "Horry County Planning and Zoning",
        "url": "https://www.horrycountysc.gov/departments/planning-and-zoning/"
      },
      {
        "label": "Horry County Code Enforcement (building permits and inspections)",
        "url": "https://www.horrycountysc.gov/Departments/Code-Enforcement"
      },
      {
        "label": "FEMA Flood Map Service Center (look up the parcel's flood zone)",
        "url": "https://msc.fema.gov/portal/home"
      }
    ],
    "sourceCheckedAt": "2026-12-12"
  },
  "little-river": {
    "jurisdiction": "Little River is an unincorporated community, so most parcels fall under Horry County zoning and permitting. Some nearby land lies inside North Myrtle Beach city limits, which has its own planning and permitting offices. Confirm which jurisdiction covers the parcel before you choose a model.",
    "questions": [
      {
        "q": "Can I place a manufactured home in Little River, SC?",
        "a": "Possibly, if the parcel's zoning and recorded restrictions allow it. For land in unincorporated Little River, ask Horry County Planning and Zoning; for land inside North Myrtle Beach city limits, ask the city. Check any HOA or deed restrictions too, then bring the parcel details to Home Placer."
      },
      {
        "q": "What should I check on land near the Intracoastal Waterway in Little River?",
        "a": "Start with the parcel's flood zone on FEMA's Flood Map Service Center, then ask the permitting office about elevation, foundation, and installation requirements for that address. Waterfront and low-lying lots can need extra site work and insurance review, so confirm these answers before committing to the land."
      },
      {
        "q": "What does Home Placer need to quote a Little River-area package?",
        "a": "The parcel address or tax map number, any HOA or deed-restriction documents, and what you know about water, sewer or septic, and power at the lot. We use that to discuss models that fit and to prepare a written scope with included work, allowances, and exclusions."
      }
    ],
    "sources": [
      {
        "label": "Horry County Planning and Zoning",
        "url": "https://www.horrycountysc.gov/departments/planning-and-zoning/"
      },
      {
        "label": "Horry County Code Enforcement (building permits and inspections)",
        "url": "https://www.horrycountysc.gov/Departments/Code-Enforcement"
      },
      {
        "label": "City of North Myrtle Beach",
        "url": "https://www.nmb.us/"
      },
      {
        "label": "FEMA Flood Map Service Center (look up the parcel's flood zone)",
        "url": "https://msc.fema.gov/portal/home"
      }
    ],
    "sourceCheckedAt": "2026-12-12"
  },
  "georgetown": {
    "jurisdiction": "Parcels inside the City of Georgetown follow the city's planning and zoning rules, and land in the city's historic district can involve additional design review. Land outside city limits is handled by Georgetown County Building, Planning & Zoning. Confirm which office covers the parcel first.",
    "questions": [
      {
        "q": "Who approves a manufactured home in Georgetown, SC?",
        "a": "It depends on where the parcel sits. Inside city limits, ask the City of Georgetown Planning and Community Development office; outside them, ask Georgetown County Building, Planning & Zoning. Either office can tell you whether the zoning allows a manufactured home and which application and documents the placement requires."
      },
      {
        "q": "Does flooding affect lots around Georgetown and Winyah Bay?",
        "a": "It can. Low-lying land near Winyah Bay and the area's rivers may fall in a mapped flood zone. Check the parcel on FEMA's Flood Map Service Center and ask the permitting office about elevation and foundation requirements, since those can change site work, insurance, and lender review."
      },
      {
        "q": "What should I gather before asking Home Placer for a Georgetown-area quote?",
        "a": "Have the parcel address or tax map number, any deed restrictions or HOA documents, and what you know about public water or a well and public sewer or septic. Georgetown County's application asks about those separately, and we use the same details to prepare a written home-and-setup scope."
      }
    ],
    "sources": [
      {
        "label": "City of Georgetown Planning and Community Development",
        "url": "https://www.georgetownsc.gov/governmental_services/departments/planning___community_development/index.php"
      },
      {
        "label": "Georgetown County Building, Planning & Zoning",
        "url": "https://www.gtcountysc.gov/175/Building-Planning-Zoning"
      },
      {
        "label": "Georgetown County manufactured-home FAQ",
        "url": "https://www.gtcounty.org/Faq.aspx?QID=408"
      },
      {
        "label": "FEMA Flood Map Service Center (look up the parcel's flood zone)",
        "url": "https://msc.fema.gov/portal/home"
      }
    ],
    "sourceCheckedAt": "2026-12-12"
  },
  "pawleys-island": {
    "jurisdiction": "The Town of Pawleys Island governs the barrier island itself. Most land sold with a Pawleys Island mailing address is on the mainland in unincorporated Georgetown County, where Georgetown County Building, Planning & Zoning handles zoning and placement permits. Confirm which applies to the parcel.",
    "questions": [
      {
        "q": "Can I put a manufactured home near Pawleys Island, SC?",
        "a": "Possibly, on a mainland parcel whose zoning and recorded restrictions allow it. Ask Georgetown County Building, Planning & Zoning about the specific parcel, and review any HOA or deed restrictions, which are common in planned communities. Land on the island itself is governed separately by the Town of Pawleys Island."
      },
      {
        "q": "What should I check on a lot near the marsh or creeks?",
        "a": "Look up the parcel's flood zone on FEMA's Flood Map Service Center and ask the permitting office about elevation, foundation, and installation requirements. Marsh-side and low-lying lots can need more site work and insurance review, so get answers for the actual address before choosing a home."
      },
      {
        "q": "How do I start a Pawleys Island-area land-home package?",
        "a": "Send Home Placer the parcel address or tax map number, any covenant or HOA documents, and what you know about water, sewer or septic, and power. We can then discuss models that fit the lot and prepare a written scope listing included work, allowances, and exclusions."
      }
    ],
    "sources": [
      {
        "label": "Georgetown County Building, Planning & Zoning",
        "url": "https://www.gtcountysc.gov/175/Building-Planning-Zoning"
      },
      {
        "label": "Georgetown County manufactured-home FAQ",
        "url": "https://www.gtcounty.org/Faq.aspx?QID=408"
      },
      {
        "label": "Town of Pawleys Island",
        "url": "https://www.townofpawleysisland.com/"
      },
      {
        "label": "FEMA Flood Map Service Center (look up the parcel's flood zone)",
        "url": "https://msc.fema.gov/portal/home"
      }
    ],
    "sourceCheckedAt": "2026-12-12"
  }
};

export function getLocalGuide(slug: string): LocalGuide | undefined {
  return localGuides[slug];
}
