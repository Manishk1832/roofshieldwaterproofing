import type { LocationData } from "@/lib/locationData";

/**
 * Area-cluster location pages.
 *
 * SEO approach: one strong page per nearby cluster (not one thin page per
 * sector). Every sector/locality the business serves is named in the
 * coverage list, keywords, FAQs and schema of its cluster page, so the
 * page can rank for the whole cluster without 150+ near-duplicate
 * doorway pages that Google usually refuses to index.
 *
 * URL pattern matches the existing city pages:
 *   /waterproofing-services-in-<slug>
 * (rewritten to /locations/<slug> in next.config.ts)
 */

type PropertyKind = "high-rise" | "independent" | "commercial" | "mixed";

interface AreaCluster {
  slug: string;
  /** Display name, e.g. "Sector 62, Noida" — used as `city` in the template. */
  name: string;
  group: "Noida" | "Ghaziabad" | "East Delhi" | "Gurugram" | "Greater Noida";
  image: string;
  kind: PropertyKind;
  /** What the buildings here are like — keeps each page's copy distinct. */
  propertyFocus: string;
  /** One local, factual sentence about the cluster. */
  localContext: string;
  /** The leakage pattern typical for this cluster. */
  challenge: string;
  areas: string[];
}

const CLUSTERS: AreaCluster[] = [
  // ---------------- Noida ----------------
  {
    slug: "sector-62-noida",
    name: "Sector 62, Noida",
    group: "Noida",
    image: "/images/site/building.jpg",
    kind: "commercial",
    propertyFocus:
      "IT offices, commercial towers, hotels and the residential pockets around the Sector 62 metro corridor",
    localContext:
      "Sector 62 is Noida's oldest IT hub, and RoofShield's own base in Khora Colony sits right next to it, so inspection teams reach this cluster faster than anywhere else we serve.",
    challenge:
      "Large flat commercial roofs here pond monsoon water around AC plants and parapet joints, while older office basements and lift pits take in water through construction joints during heavy rain.",
    areas: [
      "Sector 62, Noida", "Sector 62A, Noida", "Sector 63, Noida", "Sector 63A, Noida",
      "Sector 64, Noida", "Sector 65, Noida", "Sector 66, Noida", "Sector 67, Noida",
      "Sector 68, Noida",
    ],
  },
  {
    slug: "sectors-50-to-61-noida",
    name: "Sectors 50–61, Noida",
    group: "Noida",
    image: "/images/site/roof-terrace.jpg",
    kind: "independent",
    propertyFocus:
      "independent kothis, builder floors and low-rise societies in central Noida's established residential sectors",
    localContext:
      "Sectors 50 to 61 are among Noida's most settled residential pockets, where many houses are now 15–25 years old and their original terrace treatments have reached end of life.",
    challenge:
      "Ageing brick-bat coba and worn-out terrace coatings crack under Noida's summer heat, then monsoon water sits in the screed and shows up as ceiling seelan weeks after the rain stops.",
    areas: [
      "Sector 50, Noida", "Sector 51, Noida", "Sector 52, Noida", "Sector 55, Noida",
      "Sector 56, Noida", "Sector 57, Noida", "Sector 58, Noida", "Sector 59, Noida",
      "Sector 60, Noida", "Sector 61, Noida",
    ],
  },
  {
    slug: "sectors-70-to-79-noida",
    name: "Sectors 70–79, Noida",
    group: "Noida",
    image: "/images/site/building.jpg",
    kind: "high-rise",
    propertyFocus:
      "high-rise apartment societies, group-housing towers and their podium and basement parking levels",
    localContext:
      "The Sector 70–79 belt, together with Sectors 32 and 34, is dense group housing where most leakage complaints come from balconies, bathroom shafts and society terraces rather than independent roofs.",
    challenge:
      "In these towers, water travels through balcony and bathroom sunken slabs into the flat below, and podium waterproofing failures show up as basement parking dampness long before the source is visible.",
    areas: [
      "Sector 70, Noida", "Sector 71, Noida", "Sector 72, Noida", "Sector 73, Noida",
      "Sector 74, Noida", "Sector 75, Noida", "Sector 76, Noida", "Sector 77, Noida",
      "Sector 78, Noida", "Sector 79, Noida", "Sector 32, Noida", "Sector 34, Noida",
    ],
  },
  {
    slug: "sector-18-noida",
    name: "Sector 18, Noida",
    group: "Noida",
    image: "/images/site/facade.jpg",
    kind: "commercial",
    propertyFocus:
      "malls, commercial complexes, offices and the older residential sectors around Noida's main market",
    localContext:
      "Sector 18 is Noida's commercial centre, and the surrounding Sectors 15, 16, 22 and 24 mix markets, offices and some of the city's earliest housing.",
    challenge:
      "Commercial terraces here carry heavy footfall, signage structures and HVAC loads that puncture old membranes, while older residential blocks suffer parapet and external-wall seepage every monsoon.",
    areas: [
      "Sector 18, Noida", "Sector 15, Noida", "Sector 16, Noida", "Sector 16A, Noida",
      "Sector 22, Noida", "Sector 24, Noida", "Sector 25A, Noida",
    ],
  },
  {
    slug: "sectors-1-to-12-noida",
    name: "Sectors 1–12, Noida",
    group: "Noida",
    image: "/images/site/roof-terrace.jpg",
    kind: "mixed",
    propertyFocus:
      "older residential blocks, DDA-style flats and small commercial properties near the Delhi border",
    localContext:
      "Sectors 1 to 12 sit along the DND and Ashok Nagar side of Noida, minutes from East Delhi, and include some of the city's oldest housing stock.",
    challenge:
      "Decades-old roofs and shared walls in this belt absorb rainwater through hairline cracks, and because construction is dense, one leaking terrace often dampens two or three homes below and beside it.",
    areas: [
      "Sector 1, Noida", "Sector 2, Noida", "Sector 3, Noida", "Sector 4, Noida",
      "Sector 5, Noida", "Sector 6, Noida", "Sector 10, Noida", "Sector 11, Noida",
      "Sector 12, Noida",
    ],
  },

  // ---------------- Ghaziabad ----------------
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    group: "Ghaziabad",
    image: "/images/site/building.jpg",
    kind: "mixed",
    propertyFocus:
      "high-rise societies in Indirapuram and Vaishali, independent houses in Vasundhara and Sahibabad, and commercial properties across the city",
    localContext:
      "Ghaziabad is RoofShield's home base — our team works out of the Sector 62 / Khora Colony side of the city, with a 5.0-star Google profile built largely on Ghaziabad and Noida jobs.",
    challenge:
      "Ghaziabad homes see the full cycle: extreme summer heat cracking terrace coatings, then intense monsoon spells forcing water through joints, balconies and bathroom slabs into ceilings and walls below.",
    areas: [
      "Indirapuram, Ghaziabad", "Vaishali, Ghaziabad", "Vasundhara, Ghaziabad",
      "Kaushambi, Ghaziabad", "Sahibabad, Ghaziabad", "Siddharth Vihar, Ghaziabad",
      "Pratap Vihar, Ghaziabad",
    ],
  },
  {
    slug: "indirapuram-ghaziabad",
    name: "Indirapuram, Ghaziabad",
    group: "Ghaziabad",
    image: "/images/site/building.jpg",
    kind: "high-rise",
    propertyFocus:
      "apartment societies across all the Khands, from Ahinsa and Shakti Khand towers to Gyan, Niti and Nyay Khand blocks",
    localContext:
      "Indirapuram's Khand-wise societies are now 10–20 years old, which is exactly when original balcony, bathroom and terrace waterproofing starts failing flat by flat.",
    challenge:
      "The most common Indirapuram complaint is seelan in the room below a balcony or bathroom — water entering through tile joints and drain points, travelling through the sunken slab, and surfacing far from the actual leak.",
    areas: [
      "Abhay Khand, Indirapuram", "Ahinsa Khand I, Indirapuram", "Ahinsa Khand II, Indirapuram",
      "Gyan Khand I, Indirapuram", "Gyan Khand II, Indirapuram", "Gyan Khand III, Indirapuram",
      "Gyan Khand IV, Indirapuram", "Niti Khand I, Indirapuram", "Niti Khand II, Indirapuram",
      "Niti Khand III, Indirapuram", "Nyay Khand I, Indirapuram", "Nyay Khand II, Indirapuram",
      "Nyay Khand III, Indirapuram", "Shakti Khand I, Indirapuram", "Shakti Khand II, Indirapuram",
      "Shakti Khand III, Indirapuram", "Shakti Khand IV, Indirapuram", "Vaibhav Khand, Indirapuram",
    ],
  },
  {
    slug: "vaishali-ghaziabad",
    name: "Vaishali, Ghaziabad",
    group: "Ghaziabad",
    image: "/images/site/roof-terrace.jpg",
    kind: "mixed",
    propertyFocus:
      "apartment societies, builder floors and independent houses across Vaishali's sectors, next to the metro station",
    localContext:
      "Vaishali sits on the Delhi–Ghaziabad border with a mix of society flats and plotted houses, so leakage here ranges from balcony seepage in towers to full terrace failure in older kothis.",
    challenge:
      "Builder-floor terraces in Vaishali often have thin, poorly sloped screeds that pond water, while society flats report bathroom and shaft seepage that builders' original treatments no longer hold back.",
    areas: [
      "Vaishali Sector 1, Ghaziabad", "Vaishali Sector 2, Ghaziabad", "Vaishali Sector 2A, Ghaziabad",
      "Vaishali Sector 3, Ghaziabad", "Vaishali Sector 4, Ghaziabad", "Vaishali Sector 5, Ghaziabad",
      "Vaishali Sector 6, Ghaziabad", "Vaishali Sector 9, Ghaziabad",
    ],
  },
  {
    slug: "vasundhara-ghaziabad",
    name: "Vasundhara, Ghaziabad",
    group: "Ghaziabad",
    image: "/images/site/roof-terrace.jpg",
    kind: "independent",
    propertyFocus:
      "independent houses, duplexes and builder floors across Vasundhara's nineteen sectors",
    localContext:
      "Vasundhara is largely plotted housing, so most jobs here are full terraces, external walls and water-tank areas of independent homes rather than society flats.",
    challenge:
      "Overhead tank overflow and leaking tank bases keep the slab below permanently wet in many Vasundhara homes, and sun-exposed terraces lose their coating to UV cracking within a few summers if the wrong system was used.",
    areas: [
      "Vasundhara Sector 1, Ghaziabad", "Vasundhara Sector 2A, Ghaziabad",
      "Vasundhara Sector 2B, Ghaziabad", "Vasundhara Sector 2C, Ghaziabad",
      "Vasundhara Sector 3, Ghaziabad", "Vasundhara Sector 4, Ghaziabad",
      "Vasundhara Sector 5, Ghaziabad", "Vasundhara Sector 6, Ghaziabad",
      "Vasundhara Sector 7, Ghaziabad", "Vasundhara Sector 8, Ghaziabad",
      "Vasundhara Sector 9, Ghaziabad", "Vasundhara Sector 10, Ghaziabad",
      "Vasundhara Sector 11, Ghaziabad", "Vasundhara Sector 12, Ghaziabad",
      "Vasundhara Sector 13, Ghaziabad", "Vasundhara Sector 14, Ghaziabad",
      "Vasundhara Sector 15, Ghaziabad", "Vasundhara Sector 16, Ghaziabad",
      "Vasundhara Sector 17, Ghaziabad", "Vasundhara Sector 18, Ghaziabad",
      "Vasundhara Sector 19, Ghaziabad",
    ],
  },
  {
    slug: "kaushambi-ghaziabad",
    name: "Kaushambi, Ghaziabad",
    group: "Ghaziabad",
    image: "/images/site/building.jpg",
    kind: "high-rise",
    propertyFocus:
      "high-rise residential societies and commercial complexes around Kaushambi metro and the Anand Vihar border",
    localContext:
      "Kaushambi's societies are among Ghaziabad's older high-rises, and many are now re-doing terrace, podium and basement waterproofing at society level rather than flat by flat.",
    challenge:
      "Society terraces and podium decks here have expansion joints that open up with temperature movement, letting monsoon water into parking basements and top-floor ceilings below.",
    areas: ["Kaushambi, Ghaziabad"],
  },
  {
    slug: "sahibabad-ghaziabad",
    name: "Sahibabad, Ghaziabad",
    group: "Ghaziabad",
    image: "/images/site/industrial.jpg",
    kind: "mixed",
    propertyFocus:
      "independent houses, new high-rise projects in Siddharth Vihar and Pratap Vihar, and industrial units around Sahibabad",
    localContext:
      "Sahibabad, Siddharth Vihar and Pratap Vihar mix older plotted housing and industry with large new residential projects, so both home terraces and factory roofs come to us from this belt.",
    challenge:
      "Industrial sheds here leak at sheet laps and fasteners, while new-project flats in Siddharth Vihar and Pratap Vihar already show balcony and bathroom joint seepage where handover waterproofing was rushed.",
    areas: [
      "Sahibabad, Ghaziabad", "Siddharth Vihar, Ghaziabad", "Pratap Vihar, Ghaziabad",
    ],
  },

  // ---------------- East Delhi ----------------
  {
    slug: "east-delhi",
    name: "East Delhi",
    group: "East Delhi",
    image: "/images/site/facade.jpg",
    kind: "mixed",
    propertyFocus:
      "DDA flats and societies in Mayur Vihar and Patparganj, builder floors in Preet Vihar and Laxmi Nagar, and older colonies around Shahdara",
    localContext:
      "East Delhi is a short run from our Sector 62 base across the Yamuna, and its mix of DDA housing, builder floors and old colonies produces a different leakage pattern in almost every locality.",
    challenge:
      "Shared walls, ageing DDA terrace treatments and builder-floor coba saturation are the recurring East Delhi problems — water rarely enters where the damp patch finally appears.",
    areas: [
      "Mayur Vihar, Delhi", "Preet Vihar, Delhi", "Laxmi Nagar, Delhi", "Anand Vihar, Delhi",
      "Patparganj, Delhi", "Shahdara, Delhi", "Krishna Nagar, Delhi", "Karkardooma, Delhi",
      "Nirman Vihar, Delhi", "Pandav Nagar, Delhi", "Mandawali, Delhi", "Kondli, Delhi",
      "Ghazipur, Delhi", "New Ashok Nagar, Delhi", "Vasundhara Enclave, Delhi",
    ],
  },
  {
    slug: "mayur-vihar-delhi",
    name: "Mayur Vihar, Delhi",
    group: "East Delhi",
    image: "/images/site/building.jpg",
    kind: "high-rise",
    propertyFocus:
      "DDA flats and group-housing societies across Mayur Vihar Phase 1, 2 and 3, plus Vasundhara Enclave and New Ashok Nagar",
    localContext:
      "Mayur Vihar's phases are largely society housing near the Yamuna, where top-floor terrace leakage and bathroom-shaft seepage dominate our inspection calls.",
    challenge:
      "Society terraces here were waterproofed years ago with systems that have now cracked and debonded, so monsoon water enters at parapets and rainwater outlets and dampens top-floor ceilings.",
    areas: [
      "Mayur Vihar Phase 1, Delhi", "Mayur Vihar Phase 1 Extension, Delhi",
      "Mayur Vihar Phase 2, Delhi", "Mayur Vihar Phase 3, Delhi",
      "Vasundhara Enclave, Delhi", "New Ashok Nagar, Delhi", "Kondli, Delhi", "Ghazipur, Delhi",
    ],
  },
  {
    slug: "preet-vihar-delhi",
    name: "Preet Vihar, Delhi",
    group: "East Delhi",
    image: "/images/site/facade.jpg",
    kind: "independent",
    propertyFocus:
      "builder floors, independent houses and commercial properties in Preet Vihar, Nirman Vihar and Laxmi Nagar",
    localContext:
      "Preet Vihar, Nirman Vihar and Laxmi Nagar are dense builder-floor territory, where the top floor carries the full terrace risk and lower floors inherit bathroom and shaft seepage.",
    challenge:
      "Thin builder-grade terrace treatments and saturated coba screeds keep leaking for weeks after rain, and shared party walls carry damp from one property into the next.",
    areas: ["Preet Vihar, Delhi", "Nirman Vihar, Delhi", "Laxmi Nagar, Delhi"],
  },
  {
    slug: "anand-vihar-delhi",
    name: "Anand Vihar, Delhi",
    group: "East Delhi",
    image: "/images/site/building.jpg",
    kind: "mixed",
    propertyFocus:
      "residential colonies, societies and commercial buildings around Anand Vihar and Karkardooma",
    localContext:
      "Anand Vihar and Karkardooma sit at Delhi's eastern gateway, mixing established colonies with institutional and commercial buildings that need larger terrace and basement systems.",
    challenge:
      "Basements and lower-ground floors in this belt take hydrostatic pressure during monsoon waterlogging, while colony terraces fail at parapet corners and old rainwater outlets.",
    areas: ["Anand Vihar, Delhi", "Karkardooma, Delhi"],
  },
  {
    slug: "patparganj-delhi",
    name: "Patparganj, Delhi",
    group: "East Delhi",
    image: "/images/site/building.jpg",
    kind: "high-rise",
    propertyFocus:
      "group-housing societies in I.P. Extension and Patparganj, plus builder floors in Pandav Nagar and Mandawali",
    localContext:
      "Patparganj and I.P. Extension are society-heavy, while Pandav Nagar and Mandawali are dense builder-floor colonies — both patterns need different diagnosis before any coating is quoted.",
    challenge:
      "Society podium and terrace joints open with building movement, and in the builder-floor lanes, bathroom sunken slabs leak into rooms below because original joint sealing has perished.",
    areas: [
      "Patparganj, Delhi", "I.P. Extension, Delhi", "Pandav Nagar, Delhi", "Mandawali, Delhi",
    ],
  },
  {
    slug: "shahdara-delhi",
    name: "Shahdara, Delhi",
    group: "East Delhi",
    image: "/images/site/roof-terrace.jpg",
    kind: "independent",
    propertyFocus:
      "older independent houses, builder floors and commercial properties in Shahdara and Krishna Nagar",
    localContext:
      "Shahdara and Krishna Nagar have some of East Delhi's oldest housing, where roofs have often been re-coated many times without the underlying cracks and slopes ever being fixed.",
    challenge:
      "Layers of failed paint over cracked screeds trap moisture inside the slab, so ceilings stay damp and plaster keeps falling even in dry months until the system is rebuilt properly.",
    areas: ["Shahdara, Delhi", "Krishna Nagar, Delhi"],
  },

  // ---------------- Greater Noida ----------------
  {
    slug: "pari-chowk-greater-noida",
    name: "Pari Chowk, Greater Noida",
    group: "Greater Noida",
    image: "/images/site/roof-terrace.jpg",
    kind: "independent",
    propertyFocus:
      "independent houses and builder floors in Greater Noida's original Alpha, Beta, Gamma and Delta sectors around Pari Chowk",
    localContext:
      "Alpha, Beta, Gamma and Delta are Greater Noida's oldest, fully built sectors, so most homes here are on their second terrace treatment and know exactly where the last one failed.",
    challenge:
      "Ageing terrace screeds around Pari Chowk crack in summer heat and pond monsoon water against parapets, while Swarn Nagri and older blocks show wall seepage from years of absorbed rain.",
    areas: [
      "Alpha 1, Greater Noida", "Alpha 2, Greater Noida", "Beta 1, Greater Noida",
      "Beta 2, Greater Noida", "Gamma 1, Greater Noida", "Gamma 2, Greater Noida",
      "Delta 1, Greater Noida", "Delta 2, Greater Noida", "Delta 3, Greater Noida",
      "Swarn Nagri, Greater Noida",
    ],
  },
  {
    slug: "chi-phi-greater-noida",
    name: "Chi–Phi, Greater Noida",
    group: "Greater Noida",
    image: "/images/site/building.jpg",
    kind: "mixed",
    propertyFocus:
      "apartment societies, villa plots and independent houses across the Chi, Phi and Omega sectors",
    localContext:
      "The Chi–Phi belt mixes group-housing societies with large villa plots, so jobs here range from a single balcony leak to full villa terraces and society podiums.",
    challenge:
      "Society flats report balcony and bathroom seepage to floors below, while villa terraces in Chi 3, Chi 4 and Phi leak at parapet corners and expansion joints.",
    areas: [
      "Chi 1, Greater Noida", "Chi 2, Greater Noida", "Chi 3, Greater Noida",
      "Chi 4, Greater Noida", "Chi 5, Greater Noida", "Phi 1, Greater Noida",
      "Phi 2, Greater Noida", "Phi 3, Greater Noida", "Phi 4, Greater Noida",
      "Omega 1, Greater Noida", "Omega 2, Greater Noida",
    ],
  },
  {
    slug: "zeta-eta-omicron-greater-noida",
    name: "Zeta–Eta–Omicron, Greater Noida",
    group: "Greater Noida",
    image: "/images/site/building.jpg",
    kind: "mixed",
    propertyFocus:
      "societies, villas and plotted houses across Zeta, Eta, Omicron, Mu and Xu sectors",
    localContext:
      "Zeta, Eta and Omicron have filled in with societies and plotted homes over the last decade, and many are now hitting the first big waterproofing failure cycle.",
    challenge:
      "Newer construction here often has rushed balcony and bathroom joint sealing, while plotted houses face terrace ponding where slope was never corrected before coating.",
    areas: [
      "Zeta 1, Greater Noida", "Zeta 2, Greater Noida", "Eta 1, Greater Noida",
      "Eta 2, Greater Noida", "Omicron 1, Greater Noida", "Omicron 1A, Greater Noida",
      "Omicron 2, Greater Noida", "Omicron 3, Greater Noida", "Mu 1, Greater Noida",
      "Mu 2, Greater Noida", "Xu 1, Greater Noida", "Xu 2, Greater Noida",
      "Xu 3, Greater Noida",
    ],
  },
  {
    slug: "pi-sigma-greater-noida",
    name: "Pi–Sigma, Greater Noida",
    group: "Greater Noida",
    image: "/images/site/roof-terrace.jpg",
    kind: "independent",
    propertyFocus:
      "plotted houses and group-housing societies in Pi, Sigma and the numbered sectors near them",
    localContext:
      "Pi and Sigma sectors combine plotted housing with societies, and both patterns show up in our inspection calls from this side of Greater Noida.",
    challenge:
      "Independent terraces here lose coatings to UV cracking, while society blocks report shaft and bathroom seepage travelling between floors.",
    areas: [
      "Pi 1, Greater Noida", "Pi 2, Greater Noida", "Sigma 1, Greater Noida",
      "Sigma 2, Greater Noida", "Sigma 3, Greater Noida", "Sigma 4, Greater Noida",
      "Sector 27, Greater Noida", "Sector 36, Greater Noida", "Sector 37, Greater Noida",
    ],
  },
  {
    slug: "knowledge-park-greater-noida",
    name: "Knowledge Park, Greater Noida",
    group: "Greater Noida",
    image: "/images/site/building.jpg",
    kind: "commercial",
    propertyFocus:
      "colleges, institutional campuses, offices and hostels across Knowledge Park I to V",
    localContext:
      "Knowledge Park is Greater Noida's institutional belt, where large campus roofs, hostel bathrooms and basement areas need systems planned around academic schedules.",
    challenge:
      "Big flat institutional roofs pond water around services and parapets, and hostel wet areas leak into rooms below when joint sealing perishes under daily heavy use.",
    areas: [
      "Knowledge Park I, Greater Noida", "Knowledge Park II, Greater Noida",
      "Knowledge Park III, Greater Noida", "Knowledge Park IV, Greater Noida",
      "Knowledge Park V, Greater Noida",
    ],
  },
  {
    slug: "ecotech-greater-noida",
    name: "Ecotech, Greater Noida",
    group: "Greater Noida",
    image: "/images/site/industrial.jpg",
    kind: "commercial",
    propertyFocus:
      "factories, warehouses and industrial units across the Ecotech sectors, Surajpur and Kasna industrial areas",
    localContext:
      "Ecotech, Surajpur and Kasna form Greater Noida's industrial belt, where a leaking shed roof stops production and damages stock, so repairs are planned around operations.",
    challenge:
      "Metal sheet roofs leak at laps, fasteners and gutters after thermal movement, while RCC factory roofs and basements take water through joints during monsoon downpours.",
    areas: [
      "Ecotech 1, Greater Noida", "Ecotech 2, Greater Noida", "Ecotech 3, Greater Noida",
      "Ecotech 6, Greater Noida", "Ecotech 9, Greater Noida", "Ecotech 11, Greater Noida",
      "Ecotech 12, Greater Noida", "Surajpur Industrial Area, Greater Noida",
      "Kasna Industrial Area, Greater Noida",
    ],
  },
  {
    slug: "greater-noida-west",
    name: "Greater Noida West (Noida Extension)",
    group: "Greater Noida",
    image: "/images/site/building.jpg",
    kind: "high-rise",
    propertyFocus:
      "high-rise apartment societies across Sectors 1, 2, 3, 10, 12, 16, 16B and Techzone 4",
    localContext:
      "Greater Noida West — still called Noida Extension by most residents — is dense tower living, and most leakage here is balcony, bathroom and society-terrace seepage rather than independent roofs.",
    challenge:
      "Fast-built towers here show balcony and bathroom joint seepage within a few years of possession, and society terraces and podiums leak into top floors and parking basements.",
    areas: [
      "Sector 1, Greater Noida West", "Sector 2, Greater Noida West",
      "Sector 3, Greater Noida West", "Sector 10, Greater Noida West",
      "Sector 12, Greater Noida West", "Sector 16, Greater Noida West",
      "Sector 16B, Greater Noida West", "Techzone 4, Greater Noida West",
      "Shahberi, Greater Noida West",
    ],
  },
  {
    slug: "gaur-city-greater-noida-west",
    name: "Gaur City, Greater Noida West",
    group: "Greater Noida",
    image: "/images/site/building.jpg",
    kind: "high-rise",
    propertyFocus:
      "township apartment towers in Gaur City 1 (Sector 4) and Gaur City 2 (Sector 16C) around Gaur Chowk",
    localContext:
      "Gaur City 1 and 2 together house tens of thousands of flats around Gaur Chowk, so even a small balcony or bathroom leak rate means a steady stream of seepage complaints.",
    challenge:
      "In these towers, water from balconies and bathrooms travels through sunken slabs into flats below, and residents often blame the wrong flat until the entry point is properly traced.",
    areas: [
      "Gaur City 1, Greater Noida West", "Sector 4, Greater Noida West",
      "Gaur City 2, Greater Noida West", "Sector 16C, Greater Noida West",
    ],
  },

  // ---------------- Gurugram ----------------
  {
    slug: "sectors-1-to-9-gurugram",
    name: "Sectors 1–9, Gurugram",
    group: "Gurugram",
    image: "/images/site/roof-terrace.jpg",
    kind: "independent",
    propertyFocus:
      "independent houses and builder floors in Old Gurugram's original HUDA sectors",
    localContext:
      "Sectors 1 to 9 are Old Gurugram's first plotted sectors, and many houses here are on their second or third terrace treatment — usually because earlier coats were applied over unresolved cracks.",
    challenge:
      "Old terrace screeds in these sectors have settled and cracked, ponding rainwater against parapets, while external walls show salt efflorescence from years of absorbed moisture.",
    areas: [
      "Sector 1, Gurugram", "Sector 2, Gurugram", "Sector 3, Gurugram", "Sector 3A, Gurugram",
      "Sector 4, Gurugram", "Sector 5, Gurugram", "Sector 6, Gurugram", "Sector 7, Gurugram",
      "Sector 8, Gurugram", "Sector 9, Gurugram", "Sector 9A, Gurugram",
    ],
  },
  {
    slug: "sectors-10-to-17-gurugram",
    name: "Sectors 10–17, Gurugram",
    group: "Gurugram",
    image: "/images/site/roof-terrace.jpg",
    kind: "independent",
    propertyFocus:
      "independent kothis, duplexes and builder floors across Old Gurugram's Sectors 10 to 17",
    localContext:
      "Sectors 10–17, including both parts of Sector 15, are established plotted housing where full-terrace and external-wall jobs are the norm.",
    challenge:
      "Sun-facing terraces here lose acrylic coatings to UV within a few years, and water-tank overflow keeps the slab below tanks permanently damp, weakening plaster underneath.",
    areas: [
      "Sector 10, Gurugram", "Sector 10A, Gurugram", "Sector 11, Gurugram",
      "Sector 12, Gurugram", "Sector 12A, Gurugram", "Sector 13, Gurugram",
      "Sector 14, Gurugram", "Sector 15 Part 1, Gurugram", "Sector 15 Part 2, Gurugram",
      "Sector 16, Gurugram", "Sector 17, Gurugram",
    ],
  },
  {
    slug: "sectors-29-to-46-gurugram",
    name: "Sectors 29–46, Gurugram",
    group: "Gurugram",
    image: "/images/site/building.jpg",
    kind: "mixed",
    propertyFocus:
      "HUDA-sector houses, apartments, offices and commercial buildings in central Gurugram",
    localContext:
      "Central Gurugram's Sectors 29 to 46 mix plotted houses with offices and markets, so terrace systems here must handle both residential use and commercial footfall and services.",
    challenge:
      "Commercial terraces carry AC plants, ducts and signage that puncture membranes, while residential blocks in the same sectors report balcony and bathroom seepage into lower floors.",
    areas: [
      "Sector 29, Gurugram", "Sector 30, Gurugram", "Sector 31, Gurugram",
      "Sector 32, Gurugram", "Sector 33, Gurugram", "Sector 34, Gurugram",
      "Sector 37, Gurugram", "Sector 37C, Gurugram", "Sector 37D, Gurugram",
      "Sector 38, Gurugram", "Sector 39, Gurugram", "Sector 40, Gurugram",
      "Sector 41, Gurugram", "Sector 44, Gurugram", "Sector 45, Gurugram",
      "Sector 46, Gurugram",
    ],
  },
  {
    slug: "sushant-lok-gurugram",
    name: "Sushant Lok, Gurugram",
    group: "Gurugram",
    image: "/images/site/facade.jpg",
    kind: "independent",
    propertyFocus:
      "independent houses, villas and builder floors across Sushant Lok Phase I, II and III",
    localContext:
      "Sushant Lok's phases are premium plotted housing where owners expect terrace systems that survive Gurugram's heat and monsoon without annual re-coating.",
    challenge:
      "Large exposed terraces and balcony decks here crack at tile joints and parapet corners, and basement or stilt levels take damp through retaining walls during heavy rain.",
    areas: [
      "Sushant Lok Phase I, Gurugram", "Sushant Lok Phase II, Gurugram",
      "Sushant Lok Phase III, Gurugram",
    ],
  },
  {
    slug: "south-city-gurugram",
    name: "South City, Gurugram",
    group: "Gurugram",
    image: "/images/site/facade.jpg",
    kind: "mixed",
    propertyFocus:
      "villas, independent houses and apartment blocks in South City I & II, Ardee City and Nirvana Country",
    localContext:
      "South City, Ardee City and Nirvana Country combine plotted villas with apartment blocks, so jobs range from single balconies to full villa terraces and society podiums.",
    challenge:
      "Villa terraces and landscaped decks leak at planter and drain details, while apartment blocks report shaft and bathroom seepage travelling between floors.",
    areas: [
      "South City I, Gurugram", "South City II, Gurugram", "Ardee City, Gurugram",
      "Nirvana Country, Gurugram",
    ],
  },
];

const PROBLEMS: Record<PropertyKind, LocationData["commonProblems"]> = {
  "high-rise": [
    {
      title: "Balcony & Bathroom Seepage to the Flat Below",
      description:
        "Water enters through balcony tile joints, drain points and bathroom sunken slabs, then surfaces as seelan and peeling paint in the home underneath.",
      treatment:
        "Joint re-sealing with epoxy/PU, drain-point treatment and a flexible cementitious-acrylic system — often without breaking tiles.",
    },
    {
      title: "Society Terrace & Parapet Leakage",
      description:
        "Old terrace membranes crack and debond at parapets and rainwater outlets, dampening top-floor ceilings every monsoon.",
      treatment:
        "Crack repair, parapet cove treatment and a UV-resistant elastomeric coating system with water testing before handover.",
    },
    {
      title: "Podium & Basement Parking Dampness",
      description:
        "Podium waterproofing failures and open expansion joints let rainwater into basement parking and lift pits below.",
      treatment:
        "Expansion-joint resealing plus PU injection grouting and crystalline coating on the negative side where access allows.",
    },
  ],
  independent: [
    {
      title: "Terrace Cracking & Ceiling Seelan",
      description:
        "Heat-cracked screeds and failed coatings let monsoon water saturate the slab, showing up as damp patches and falling plaster below.",
      treatment:
        "Structural crack filling, slope correction where water ponds, and a multi-coat elastomeric system built for UV exposure.",
    },
    {
      title: "Water Tank Overflow Dampening the Slab",
      description:
        "Overflowing or leaking overhead tanks keep the slab beneath permanently wet, weakening plaster and paint in rooms below.",
      treatment:
        "Float-valve/overflow correction first, then waterproof coating of the tank base and the slab area around and below it.",
    },
    {
      title: "External Wall Dampness & Salt (Efflorescence)",
      description:
        "Rain absorbed through external walls and parapets pushes salts out through paint, causing bubbling and white patches inside.",
      treatment:
        "Crack sealing, damp-proof barrier coats and breathable exterior systems that stop absorption without trapping moisture.",
    },
  ],
  commercial: [
    {
      title: "Flat Commercial Roof Ponding",
      description:
        "Large roofs pond water around AC plants, ducts and parapets, and every punctured lap or joint becomes an active leak below.",
      treatment:
        "Detail treatment at plants and penetrations, joint reinforcement and a seamless liquid-applied membrane over the full roof.",
    },
    {
      title: "Basement & Lift Pit Water Ingress",
      description:
        "Construction joints and retaining walls weep during heavy rain, flooding lift pits and damaging stored material and equipment.",
      treatment:
        "High-pressure PU injection grouting to seal active leaks, followed by crystalline negative-side coating.",
    },
    {
      title: "Facade & Expansion Joint Leakage",
      description:
        "Open facade joints and failed sealants let wind-driven rain into offices and showrooms, staining ceilings far from the entry point.",
      treatment:
        "Joint re-sealing with PU sealant systems and facade water-repellent treatment matched to the cladding type.",
    },
  ],
  mixed: [
    {
      title: "Roof Leakage Through Cracked Screeds",
      description:
        "Aged terrace screeds crack under summer heat and absorb monsoon water, which then leaks into top-floor rooms for weeks.",
      treatment:
        "Crack repair, ponding correction and an elastomeric terrace system with parapet and outlet detailing.",
    },
    {
      title: "Bathroom & Balcony Joint Seepage",
      description:
        "Perished tile-joint grout and unsealed drain points let daily-use water into slabs and the rooms below.",
      treatment:
        "Epoxy/PU joint sealing and wet-area coating, without breaking tiles where the existing floor is sound.",
    },
    {
      title: "Wall Seepage From Shared & External Walls",
      description:
        "Dense construction means a neighbour's leaking terrace or an unprotected external wall dampens your rooms through the shared wall.",
      treatment:
        "Source diagnosis first, then internal damp-proof barriers and salt-resistant finishes where the source is outside your control.",
    },
  ],
};

const SERVICES: Record<PropertyKind, LocationData["recommendedServices"]> = {
  "high-rise": [
    {
      title: "Balcony & Bathroom Waterproofing",
      description: "Joint, drain and sunken-slab treatment that stops seepage to the flat below.",
      bestFor: "Society flats with seelan in rooms below balconies or bathrooms.",
    },
    {
      title: "Terrace Waterproofing",
      description: "UV-resistant elastomeric systems for society terraces and top-floor roofs.",
      bestFor: "Top-floor ceiling leakage and society-level terrace re-doing.",
    },
    {
      title: "PU Injection Grouting",
      description: "Pressure-injected resin that seals active cracks in basements, podiums and lift pits.",
      bestFor: "Basement parking, podium decks and lift pits with running leakage.",
    },
  ],
  independent: [
    {
      title: "Terrace Waterproofing",
      description: "Crack repair, slope correction and multi-coat elastomeric protection for full terraces.",
      bestFor: "Independent houses and builder-floor top floors with ceiling seelan.",
    },
    {
      title: "Wall Seepage Treatment",
      description: "Damp-proof barriers and exterior systems that stop salt, bubbling paint and damp walls.",
      bestFor: "External walls, parapets and rooms with recurring damp patches.",
    },
    {
      title: "Water Tank & Bathroom Waterproofing",
      description: "Tank-base, overflow-area and wet-area treatment to protect slabs below.",
      bestFor: "Slabs below overhead tanks and bathrooms leaking into rooms beneath.",
    },
  ],
  commercial: [
    {
      title: "Commercial Roof Waterproofing",
      description: "Seamless liquid membranes with detailing around plants, ducts and penetrations.",
      bestFor: "Office, mall, hotel and warehouse roofs with ponding and joint leaks.",
    },
    {
      title: "Basement Waterproofing & PU Grouting",
      description: "Injection grouting and crystalline systems for retaining walls and lift pits.",
      bestFor: "Basements and lift pits with active water ingress in monsoon.",
    },
    {
      title: "Facade & Joint Sealing",
      description: "Expansion-joint and facade sealant systems against wind-driven rain.",
      bestFor: "Commercial facades staining ceilings and walls inside.",
    },
  ],
  mixed: [
    {
      title: "Terrace & Roof Waterproofing",
      description: "Inspection-led terrace systems matched to screed condition and slope.",
      bestFor: "Homes and shops with monsoon roof leakage and ceiling dampness.",
    },
    {
      title: "Bathroom & Balcony Waterproofing",
      description: "Without-breaking-tiles joint and drain treatment where floors are sound.",
      bestFor: "Seepage into rooms below bathrooms and balconies.",
    },
    {
      title: "Wall Dampness Treatment",
      description: "Source diagnosis plus damp-proof barriers for shared and external walls.",
      bestFor: "Recurring seelan, salt patches and peeling paint on walls.",
    },
  ],
};

function buildLocation(cluster: AreaCluster): LocationData {
  const { name, areas } = cluster;
  const areaList = areas.join(", ");

  return {
    slug: cluster.slug,
    routePath: `/waterproofing-services-in-${cluster.slug}`,
    city: name,
    group: cluster.group,
    image: cluster.image,
    heroHeadline: `Waterproofing Services in ${name}`,
    heroSubheadline: `Terrace, bathroom, balcony and wall-seepage waterproofing for ${cluster.propertyFocus} — inspection first, then the right system, with a verifiable warranty certificate.`,
    heroCta: `Book a Free Inspection in ${name}`,
    metaTitle:
      name.length > 28
        ? `Waterproofing in ${name} | RoofShield`
        : `Waterproofing Services in ${name} | RoofShield`,
    metaDescription: `Terrace, bathroom, balcony & wall seepage waterproofing in ${name}. Free inspection, water testing & warranty. Call 8799761140.`,
    keywords: [
      `Waterproofing services in ${name}`,
      `Terrace waterproofing in ${name}`,
      `Roof leakage repair in ${name}`,
      `Wall seepage treatment in ${name}`,
      `Bathroom waterproofing in ${name}`,
      `Balcony waterproofing in ${name}`,
      `Waterproofing contractor near me ${cluster.group}`,
      ...areas.slice(0, 6).map((area) => `Waterproofing services in ${area}`),
    ],
    introTitle: `Waterproofing in ${name}, Done After Proper Diagnosis`,
    introDescription: `${cluster.localContext} We work on ${cluster.propertyFocus} across ${areaList}. Every job starts with finding where the water actually enters — terrace cracks, tile joints, drain points, tank overflow or shared walls — because coating over the damp patch without fixing the source is why most waterproofing fails within a season.`,
    coverageAreas: areas,
    localChallenges: cluster.challenge,
    commonProblems: PROBLEMS[cluster.kind],
    recommendedServices: SERVICES[cluster.kind],
    faqs: [
      {
        question: `Which areas near ${name} do you cover?`,
        answer: `Our inspection teams cover ${areaList}. If your exact sector or locality is next to these, call 8799761140 — coverage is confirmed on the call before booking.`,
      },
      {
        question: `Do you charge for inspection in ${name}?`,
        answer:
          "The site inspection and diagnosis are free. We check the leakage source, moisture condition and existing treatment, then give a written scope and quotation before any work starts.",
      },
      {
        question: "Will you need to break my terrace or bathroom tiles?",
        answer:
          "Not always. Where tiles and screed are sound, we seal joints and drains and apply systems over the existing floor. Tiles are removed only when the bed below is saturated, hollow or badly cracked — and we tell you that during inspection, not after starting.",
      },
      {
        question: "Do I get a warranty?",
        answer:
          "Yes. Completed work is water-tested and issued a RoofShield warranty certificate with a certificate number you can verify on our website with your phone number. Warranty duration depends on the system chosen and is written in your quotation.",
      },
    ],
  };
}

export const AREA_LOCATIONS: LocationData[] = CLUSTERS.map(buildLocation);

export const AREA_LOCATION_SLUGS = AREA_LOCATIONS.map((loc) => loc.slug);

export function getAreaLocationBySlug(slug: string): LocationData | undefined {
  return AREA_LOCATIONS.find((loc) => loc.slug === slug.toLowerCase());
}

/** Same-group cluster pages, for internal linking. */
export function getRelatedAreaLocations(location: LocationData): LocationData[] {
  return AREA_LOCATIONS.filter(
    (loc) => loc.group === location.group && loc.slug !== location.slug,
  );
}
