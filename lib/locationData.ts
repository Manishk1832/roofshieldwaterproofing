export interface LocationFAQ {
  question: string;
  answer: string;
}

export interface LocationProblem {
  title: string;
  description: string;
  treatment: string;
}

export interface LocationData {
  slug: string;
  routePath: string;
  city: string;
  /** Area-cluster pages only: parent region, e.g. "Ghaziabad". */
  group?: string;
  /** Hero image override; city pages fall back to the template map. */
  image?: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCta: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  introTitle: string;
  introDescription: string;
  coverageAreas: string[];
  localChallenges: string;
  commonProblems: LocationProblem[];
  recommendedServices: {
    title: string;
    description: string;
    bestFor: string;
  }[];
  faqs: LocationFAQ[];
}

export const LOCATIONS: Record<string, LocationData> = {
  noida: {
    slug: "noida",
    routePath: "/waterproofing-services-in-noida",
    city: "Noida",
    heroHeadline: "Professional Waterproofing Services in Noida",
    heroSubheadline:
      "Protect your roof, terrace, walls, and property from leakage and seepage with professional waterproofing solutions across Noida.",
    heroCta: "Book a Noida Site Inspection",
    metaTitle: "Waterproofing Services in Noida | RoofShield Waterproofing Solutions",
    metaDescription:
      "Expert roof, terrace, wall seepage, and basement waterproofing across Noida sectors (62, 75, 137, Expressway). Inspection-led treatments with technical precision.",
    keywords: [
      "Waterproofing services in Noida",
      "Roof waterproofing in Noida",
      "Terrace waterproofing Noida",
      "Wall seepage treatment in Noida",
      "Basement waterproofing Noida",
      "PU injection grouting Noida",
      "Waterproofing contractors Noida Sector 62",
      "Waterproofing contractors Noida Sector 137",
    ],
    introTitle: "Engineering-Grade Waterproofing Tailored for Noida Properties",
    introDescription:
      "From high-rise residential societies along the Noida-Greater Noida Expressway to independent kothis and commercial hubs, Noida structures experience severe thermal expansion, monsoon water logging, and expansion joint stresses. RoofShield delivers certified diagnostic inspections and long-lasting barrier installations across all key Noida sectors.",
    coverageAreas: [
      "Sector 62 & IT Hub",
      "Sector 74, 75, 76 & 78 Hub",
      "Sector 137 & Expressway High-Rises",
      "Sector 50, 51 & Central Noida",
      "Sector 128, 134 & Jaypee Greens",
      "Sector 18 & Commercial Belt",
      "Sector 15, 16 & 27 Residential",
      "Sector 93 & Grand Omaxe Sector",
    ],
    localChallenges:
      "Noida's intense summer heat reaching 46°C causes rapid expansion and micro-cracking in concrete terraces, followed by sudden torrential monsoons that force water deep into cold joints and parapet junctions. Standard paint coats fail within months; flexible polymer membranes and crystalline barriers are required.",
    commonProblems: [
      {
        title: "Terrace Thermal Cracking & Joint Leakage",
        description: "Expansion and contraction cycles breach parapet edges and flat roof tile screeds, leading to ceiling dampness in top floors.",
        treatment: "Multi-layered elastomeric liquid polyurethane (PU) membrane reinforced with non-woven geotextile scrim."
      },
      {
        title: "Shaft & Wet-Area Internal Seepage",
        description: "Plumbing shafts and internal bathrooms in high-rise towers seep into adjoining bedrooms, ruining luxury wall finishes.",
        treatment: "Targeted crystalline slurry coating combined with low-pressure polyurethane foam grouting."
      },
      {
        title: "Podium & Basement Slab Water Ingress",
        description: "High water tables and poor drainage around tower podiums cause structural basement weeping.",
        treatment: "Negative-side crystalline waterproofing and high-pressure PU hydrophobic injection."
      }
    ],
    recommendedServices: [
      {
        title: "High-Elongation Roof Waterproofing",
        description: "UV-resistant, seamless cold-applied PU system capable of bridging thermal structural cracks up to 2mm.",
        bestFor: "Top-floor terraces, penthouse decks, and corporate rooftops."
      },
      {
        title: "Wall Dampness & Anti-Efflorescence Barrier",
        description: "Deep-penetrating silane-siloxane impregnators that stop salt leaching and wall paint bubbling permanently.",
        bestFor: "Independent villas and external high-rise facades."
      },
      {
        title: "PU Injection Grouting",
        description: "Hydrophobic resin injection under 100+ bar pressure that expands 20x to instantly plug running water cracks.",
        bestFor: "Basement retaining walls and expansion joints."
      }
    ],
    faqs: [
      {
        question: "How do you treat roof leakage in Noida high-rise apartments?",
        answer: "We perform a non-invasive moisture audit to locate entry points, seal perimeter parapet joints with polymer sealants, and apply a 5-coat hybrid polyurethane system that flexes during Noida's extreme temperature swings."
      },
      {
        question: "Which Noida sectors do you provide on-site inspections for?",
        answer: "Our diagnostic teams provide site inspections across Noida Sector 62, 75, 78, 128, 137, Expressway corridors, and surrounding sectors upon prior booking."
      },
      {
        question: "Is breaking the existing terrace tiles necessary?",
        answer: "Not necessarily. When tile adhesion is sound, we clean, acid-etch, regrout joints with epoxy, and apply transparent or pigmented aliphatic polyurethanes without destructive demolition."
      },
      {
        question: "How soon after inspection can work begin in Noida?",
        answer: "Following the diagnostic report and detailed scope agreement, our application crew typically mobilizes within 24 to 48 hours."
      }
    ]
  },

  delhi: {
    slug: "delhi",
    routePath: "/waterproofing-services-in-delhi",
    city: "Delhi",
    heroHeadline: "Reliable Waterproofing Services in Delhi",
    heroSubheadline:
      "Find practical waterproofing solutions for roof leakage, wall seepage, basements, and commercial properties across Delhi.",
    heroCta: "Book a Delhi Site Inspection",
    metaTitle: "Waterproofing Services in Delhi | RoofShield Waterproofing Solutions",
    metaDescription:
      "Specialized waterproofing contractors in Delhi for heritage kothis, builder floors, and commercial basements. Roof leakage, wall seepage, and PU grouting.",
    keywords: [
      "Waterproofing services in Delhi",
      "Roof waterproofing Delhi",
      "Wall seepage treatment Delhi",
      "Basement waterproofing in Delhi",
      "PU injection grouting Delhi",
      "Builder floor roof leakage Delhi",
      "Waterproofing contractors South Delhi",
      "Terrace waterproofing Dwarka",
    ],
    introTitle: "Preserving Delhi's Residential Heritage & Modern Builder Floors",
    introDescription:
      "Delhi features a mix of older residential bungalows, 4-storey builder floors, and sprawling commercial markets. Dense construction and shared structural walls frequently result in cross-property seepage, failing brick-bat coba systems, and efflorescence. RoofShield delivers engineered, mess-free solutions tailored to Delhi's unique urban topography.",
    coverageAreas: [
      "South Delhi (GK, Hauz Khas, Saket, Vasant Kunj)",
      "West Delhi (Punjabi Bagh, Rajouri Garden, Janakpuri)",
      "Dwarka (Subcity Societies & DDA Pockets)",
      "North & Civil Lines (Model Town, Pitampura, Rohini)",
      "Central Delhi (Connaught Place, Karol Bagh)",
      "East Delhi (Mayur Vihar, Preet Vihar, Laxmi Nagar)",
      "Chhatarpur & South Delhi Farmhouses",
      "Okhla & Naraina Industrial Areas",
    ],
    localChallenges:
      "Many Delhi roofs suffer from aging brick-bat coba layers that absorb water like a sponge once surface hairline cracks develop. Trapped moisture continuously leaks into lower apartments for months after rain stops. We use specialized moisture meters to differentiate between fresh leaks and trapped saturation.",
    commonProblems: [
      {
        title: "Brick-Bat Coba Saturation on Builder Floors",
        description: "Older porous screeds store hundreds of liters of trapped monsoon water, causing ceiling plaster to fall in top-floor living rooms.",
        treatment: "Core venting to relieve vapor pressure, structural crack repair with micro-concrete, and hybrid elastomeric polyurea coating."
      },
      {
        title: "Shared Party Wall Seepage",
        description: "Water penetration from neighboring un-waterproofed exterior walls or faulty rain pipes bleeding through party brickwork.",
        treatment: "Internal crystalline damp-proof barriers combined with salt-resistant anti-efflorescence basecoats."
      },
      {
        title: "Commercial & Residential Basement Damp",
        description: "High subsoil moisture in South Delhi and Yamuna-adjacent areas causing paint peeling and mildew in basements.",
        treatment: "Dual-barrier negative pressure crystalline coating with PU injection at construction cold joints."
      }
    ],
    recommendedServices: [
      {
        title: "Coba Restoration & Roof Membrane",
        description: "Non-destructive rejuvenation of existing roof slopes with heavy-duty acrylic polymer and aliphatic polyurethane.",
        bestFor: "Independent Delhi builder floors and bungalows."
      },
      {
        title: "External Facade Silane Impregnation",
        description: "Hydrophobic clear barrier that prevents rainwater absorption without altering external brick or stone aesthetics.",
        bestFor: "Heritage houses, exposed brick, and modern exterior cladding."
      },
      {
        title: "Basement Tanking & Moisture Sealing",
        description: "Structural barrier systems engineered to withstand hydrostatic head pressure in lower ground levels.",
        bestFor: "Commercial basements, storage facilities, and home theaters."
      }
    ],
    faqs: [
      {
        question: "How do you handle dispute-sensitive shared wall seepage in Delhi builder floors?",
        answer: "We perform thermal imaging and moisture profiling to pinpoint whether the source is external rainwater or internal plumbing, providing clear diagnostic proof to help owners resolve issues without conflict."
      },
      {
        question: "Can you fix roof leakage in Delhi without removing existing flooring?",
        answer: "Yes. Our seamless elastomeric coatings can be bonded directly over sound existing tiles or screeds after mechanical grinding and priming, avoiding costly and disruptive rubble removal."
      },
      {
        question: "What is the typical lifespan of a RoofShield roof treatment in Delhi?",
        answer: "When applied over properly prepared substrates, our premium polyurethane and polymer hybrid systems provide durable protection typically lasting 7 to 10+ years with standard maintenance."
      },
      {
        question: "Do you serve both South Delhi and West Delhi areas?",
        answer: "Yes, our technical teams cover South Delhi, West Delhi, Dwarka, Central Delhi, and North Delhi with dedicated mobile equipment."
      }
    ]
  },

  gurugram: {
    slug: "gurugram",
    routePath: "/waterproofing-services-in-gurugram",
    city: "Gurugram",
    heroHeadline: "Premium Waterproofing Solutions in Gurugram",
    heroSubheadline:
      "Professional waterproofing solutions for residential communities, villas, commercial buildings, and industrial properties across Gurugram.",
    heroCta: "Book a Gurugram Site Inspection",
    metaTitle: "Waterproofing Services in Gurugram | RoofShield Waterproofing Solutions",
    metaDescription:
      "High-performance waterproofing for Gurugram villas, condominium terraces, corporate towers, and Manesar industrial facilities. Inspection-first methodology.",
    keywords: [
      "Waterproofing services in Gurugram",
      "Roof waterproofing Gurugram",
      "Terrace waterproofing Golf Course Road",
      "Basement waterproofing Gurugram",
      "Commercial waterproofing Gurugram",
      "Industrial waterproofing Manesar",
      "PU injection grouting Gurugram",
      "Villa waterproofing DLF Phase",
    ],
    introTitle: "Architectural & Industrial Grade Waterproofing in Gurugram",
    introDescription:
      "Gurugram's skyline combines ultra-luxury condominiums, corporate headquarters along Cyber City and Golf Course Road, and vast industrial complexes in Manesar. High subterranean water levels, complex landscaped podiums, and expansive metal deck roofs require industrial-grade chemical engineering. RoofShield provides high-specification elastomeric, crystalline, and injection systems.",
    coverageAreas: [
      "Golf Course Road & Golf Course Extension",
      "DLF Phase 1, 2, 3, 4 & 5",
      "Cyber City & Udyog Vihar",
      "Sohna Road & Southern Peripheral Road (SPR)",
      "Sector 54, 56, 57 & New Gurugram",
      "Dwarka Expressway Condominiums (Sectors 102-113)",
      "IMT Manesar Industrial Zone",
      "Sushant Lok & South City",
    ],
    localChallenges:
      "Gurugram's rapid water table shifts and heavy urban runoff create substantial hydrostatic pressure on basement parking basements. Meanwhile, expansive rooftop terraces and swimming pools in luxury villas demand zero-tolerance waterproofing with crack-bridging elasticity.",
    commonProblems: [
      {
        title: "Basement Multi-Level Water Ingress",
        description: "Underground parking basements in high-rise towers suffering from high hydrostatic pressure through retaining wall joints.",
        treatment: "High-pressure multi-point polyurethane chemical injection followed by crystalline negative-side slurry coats."
      },
      {
        title: "Landscaped Podium & Planter Box Leaks",
        description: "Root penetration and standing irrigation water rotting standard bitumen coats under condominium podium gardens.",
        treatment: "Root-resistant polyurea or SBS-modified bituminous membrane with dimpled drainage sheet protection."
      },
      {
        title: "Industrial Metal & Asbestos Roof Leakage",
        description: "Thermal movement around J-bolts, screw fixings, and end laps in Manesar industrial warehouses causing factory floor dampness.",
        treatment: "Elastomeric liquid rubber coating with fiber reinforcement across all laps and bolt heads."
      }
    ],
    recommendedServices: [
      {
        title: "Commercial & Industrial Polyurea Coating",
        description: "Instant-curing, high-durability seamless protective membrane with extreme tensile and tear resistance.",
        bestFor: "Industrial roofs, logistics parks, and corporate podiums."
      },
      {
        title: "Luxury Terrace & Balcony Systems",
        description: "Low-odor, UV-stable aliphatic coatings compatible with aesthetic deck tiling and outdoor living areas.",
        bestFor: "Gurugram villas, penthouses, and clubhouses."
      },
      {
        title: "High-Pressure Injection Grouting",
        description: "Water-reactive single and two-component PU resins designed to stop active flowing water leaks in seconds.",
        bestFor: "Commercial basements, lift pits, and retaining structures."
      }
    ],
    faqs: [
      {
        question: "Can you stop active water leakage in Gurugram basement parking?",
        answer: "Yes. Using high-pressure PU injection grouting, our technicians inject hydrophobic resins directly into leaking cracks. The resin expands on contact with water to form an impermeable closed-cell seal."
      },
      {
        question: "Do you service industrial plants and warehouses in Manesar?",
        answer: "Yes, we regularly execute industrial roof waterproofing, structural joint sealing, and warehouse floor moisture barrier projects across IMT Manesar and Udyog Vihar."
      },
      {
        question: "Are your terrace coatings resistant to standing water from heavy rains?",
        answer: "Our polyurethane and polyurea systems are fully hydrolysis-resistant, engineered specifically to withstand ponding water conditions common during Gurugram monsoon downpours."
      },
      {
        question: "How do you provide estimates for large commercial societies in Gurugram?",
        answer: "We arrange a comprehensive site audit, conduct moisture scanning, prepare an itemized technical proposal, and can present findings directly to RWA boards or facility management teams."
      }
    ]
  },

  "greater-noida": {
    slug: "greater-noida",
    routePath: "/waterproofing-services-in-greater-noida",
    city: "Greater Noida",
    heroHeadline: "Expert Roof and Terrace Waterproofing in Greater Noida",
    heroSubheadline:
      "Protect apartments, villas, terraces, and commercial properties with inspection-led waterproofing solutions across Greater Noida.",
    heroCta: "Book a Greater Noida Site Inspection",
    metaTitle: "Waterproofing Services in Greater Noida | RoofShield Waterproofing Solutions",
    metaDescription:
      "Trusted waterproofing contractor in Greater Noida & Noida Extension (West). Specializing in apartment terrace leakage, balcony seepage, and villa roof treatments.",
    keywords: [
      "Waterproofing services in Greater Noida",
      "Roof waterproofing Greater Noida",
      "Terrace waterproofing Greater Noida West",
      "Noida Extension waterproofing contractors",
      "Wall seepage treatment Greater Noida",
      "Basement waterproofing Pari Chowk",
      "Apartment balcony waterproofing Greater Noida",
      "PU injection grouting Greater Noida",
    ],
    introTitle: "Modern Waterproofing Engineering for Greater Noida & Noida Extension",
    introDescription:
      "Greater Noida and Greater Noida West (Noida Extension) house hundreds of newly occupied residential townships and commercial plazas. Due to accelerated construction timelines, settling soil, and intense seasonal climate extremes, new buildings frequently face premature joint leaks, balcony seepage, and terrace ponding. RoofShield applies advanced engineering diagnostics to resolve these issues permanently.",
    coverageAreas: [
      "Greater Noida West (Noida Extension)",
      "Pari Chowk & Alpha 1, Alpha 2",
      "Beta, Gamma & Delta Sectors",
      "Chi, Phi, Omicron & Zeta Sectors",
      "Yamuna Expressway Residential Townships",
      "Ecotech & Industrial Zones",
      "Knowledge Park Institutional Belts",
      "Surajpur & Jaypee Sports City Environs",
    ],
    localChallenges:
      "Fast-paced multi-story construction often results in inadequate terrace slope grading and micro-voids in mortar beds. During monsoon storms, water ponds around rain gutters and migrates laterally beneath apartment flooring, surfacing as efflorescence and peeling paint in bedrooms.",
    commonProblems: [
      {
        title: "Flat Terrace Ponding & Drainage Failure",
        description: "Insufficient slope causes heavy water accumulation on apartment terraces, penetrating cold joints and ceiling slabs.",
        treatment: "Slope correction using lightweight polymer-modified screed followed by 5-step UV elastomeric waterproofing membrane."
      },
      {
        title: "Balcony & Sunken Slab Seepage",
        description: "Water draining from upper floor balconies leaking through perimeter slabs into lower apartments.",
        treatment: "Perimeter cove creation, flexible acrylic-cementitious dual coating, and polyurethane joint sealing."
      },
      {
        title: "Expansion Joint Movement & Leaks",
        description: "Structural expansion joints in sprawling residential societies parting during temperature shifts and leaking into podiums.",
        treatment: "Hypalon bandaged expansion joint systems combined with elastomeric polysulfide or PU sealants."
      }
    ],
    recommendedServices: [
      {
        title: "Slope Rectification & Polymer Terrace Coating",
        description: "Engineered re-grading of ponding areas combined with seamless elastomeric membrane protection.",
        bestFor: "Apartment complex rooftops and independent duplexes."
      },
      {
        title: "Balcony & Utility Area Waterproofing",
        description: "Elastomeric water-barrier treatments applied beneath or over balcony tiles to prevent downward water transmission.",
        bestFor: "Residential society flats and high-rise balconies."
      },
      {
        title: "Institutional & Factory Roof Waterproofing",
        description: "Comprehensive weatherproofing for large institutional educational buildings and commercial warehouses.",
        bestFor: "Knowledge Park colleges, corporate offices, and Ecotech units."
      }
    ],
    faqs: [
      {
        question: "Why do relatively new flats in Greater Noida West develop wall seepage?",
        answer: "Settling movements, unsealed electrical/plumbing conduits, and porous outer brickwork allow driving rainwater to penetrate. Our targeted silane wall treatments and joint sealants address the root entry points."
      },
      {
        question: "Can you fix the slope on a flat terrace that collects standing water?",
        answer: "Yes. Before coating, we identify low spots with digital levels and install lightweight polymer-modified cementitious screeds to direct water cleanly to rain spouts."
      },
      {
        question: "Do you offer services in Greater Noida West (Noida Extension)?",
        answer: "Yes, Greater Noida West is one of our primary service corridors. We inspect and execute residential and commercial projects throughout Gaur City, Techzone, and surrounding sectors."
      },
      {
        question: "What safety procedures do you follow for high-rise exterior work in Greater Noida?",
        answer: "Our technicians are trained in rope access and cradle operations, fully insured, and comply with strict national safety standards including double-lanyard harnesses and certified rigging equipment."
      }
    ]
  }
};

export const ALL_LOCATION_SLUGS = Object.keys(LOCATIONS);

export function getLocationBySlug(slug: string): LocationData | undefined {
  return LOCATIONS[slug.toLowerCase()];
}

export function getLocationByRoute(routePath: string): LocationData | undefined {
  return Object.values(LOCATIONS).find((loc) => loc.routePath === routePath);
}
