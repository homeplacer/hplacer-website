// Concise buyer answers (AEO). Each answer is a self-contained 40–60 word
// response a search engine or AI assistant can quote directly. The same text
// renders on the page and in that page's FAQPage JSON-LD, so the structured
// data always matches what visitors see. Keep claims within what the rest of
// the site already states: no prices, approval promises, or invented numbers.
// The Forturro Group is described as based in Myrtle Beach, SC.

export interface BuyerAnswer {
  q: string;
  a: string;
}

export const homeAnswers: BuyerAnswer[] = [
  {
    q: "What is a land-and-home package?",
    a: "A land-and-home package pairs a new manufactured home with a specific lot and the setup work needed to live there, such as delivery, installation, and utility connections. Home Placer coordinates the home and lot together, and your written agreement lists the included work, allowances, exclusions, and closing arrangements for that property.",
  },
  {
    q: "Where does Home Placer place manufactured homes?",
    a: "Home Placer places new Clayton, Cavco, and Champion manufactured homes across Horry and Georgetown counties in South Carolina, including Myrtle Beach, Conway, and the Grand Strand, and in Brunswick and Columbus counties in North Carolina. Each lot still needs its own review of zoning, restrictions, access, and utilities before a home is ordered.",
  },
  {
    q: "Can I put a manufactured home on land I already own?",
    a: "Often, yes, but it depends on the parcel. Zoning, recorded restrictions or HOA rules, flood zone, road access for delivery, and water, sewer, or septic options all matter. Send Home Placer the address or tax map number, and we will help you review the lot and price a written home-and-setup scope.",
  },
  {
    q: "How do I find land if I don't have a lot yet?",
    a: "You can browse land listings with The Forturro Group, a separate real estate team based in Myrtle Beach, SC, through our Find Land page. Before you commit to a lot, send the listing to Home Placer so we can help check whether it suits the home, installation, and utilities you need.",
  },
];

export const landPackageAnswers: BuyerAnswer[] = [
  {
    q: "What is included in a Home Placer land-home package?",
    a: "Each package is different. An active MLS package lists a specific home and lot; your written scope confirms what is included, such as delivery, installation, foundation, utility connections, and site work, plus allowances, exclusions, and closing arrangements. Ask for that itemized scope before comparing a package with another home or lot.",
  },
  {
    q: "Where are Home Placer's land-home packages located?",
    a: "Active packages come from the MLS and change as homes sell. Home Placer's recorded projects are concentrated in inland Horry County, SC, including Conway, Aynor, Loris, and Longs, with service across the Grand Strand and southeastern North Carolina. Check the listings on this page or call for current availability near your preferred town.",
  },
  {
    q: "Can I get a land-home package on my own lot?",
    a: "Yes, Home Placer can price a package around land you already own or are buying. We need the parcel address or tax map number, any HOA or deed-restriction documents, and what you know about water, sewer or septic, and power. The responsible office and your lender still review the actual property.",
  },
  {
    q: "How are land-home packages financed?",
    a: "Buyers may be able to finance the home and land together with a conventional, FHA, VA, or USDA loan, depending on the borrower, property, and lender. Home Placer is not a lender, but we can help you connect with one. Your lender's written disclosures and approval determine the actual rate, payment, down payment, and terms.",
  },
];

export const financingAnswers: BuyerAnswer[] = [
  {
    q: "Can you get a mortgage on a manufactured home and land?",
    a: "Often, yes. When the home and land are financed together, lenders may offer conventional, FHA, VA, or USDA options, depending on the borrower, the home's documentation, the foundation, title, and appraisal. Owning land does not guarantee approval or real-property classification, so ask a lender to review your actual home and lot.",
  },
  {
    q: "Is there a no-down-payment option for manufactured homes in SC?",
    a: "USDA and VA loans can offer no down payment for qualifying borrowers and properties. USDA eligibility depends on the specific address, household income, and the home; VA depends on entitlement and lender review. Closing costs may still apply. Check USDA's address tool, then ask a participating lender about your situation.",
  },
  {
    q: "Is Home Placer a lender?",
    a: "No. Home Placer is a licensed manufactured-home dealer, not a lender. We can explain the home and setup scope your lender will ask about and help you connect with a lender that finances manufactured homes. Your lender provides the actual rate, payment, fees, down payment, and approval decision in its written disclosures.",
  },
];
