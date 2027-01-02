/**
 * Central Static Data Repository (datas.ts)
 * -------------------------------------------------------------
 * Houses all static copy, navigation links, services, processes,
 * project case studies, differentiators, reviews, FAQs, contact info,
 * and operational metadata for RoofShield Waterproofing Solutions.
 */

import {
  FaHouse,
  FaBuilding,
  FaIndustry,
  FaShop,
  FaGraduationCap,
  FaWrench,
  FaVial,
} from "react-icons/fa6";
import {
  FiSearch,
  FiFileText,
  FiShield,
  FiLayers,
  FiAward,
} from "react-icons/fi";
import { HiOutlineClipboardDocumentCheck } from "react-icons/hi2";

// ==========================================
// 1. COMPANY & CONTACT INFORMATION
// ==========================================
export const COMPANY_INFO = {
  name: "RoofShield",
  fullName: "RoofShield Waterproofing Solutions",
  legalName: "RoofShield Waterproofing Solutions",
  tagline: "Protecting Every Roof. Building a Stronger Tomorrow.",
  establishedYear: 2026,
  phone: "+91 8799761140",
  phoneRaw: "+918799761140",
  phoneTel: "tel:+918799761140",
  whatsappNumber: "+91 8799761140",
  whatsappRaw: "918799761140",
  whatsappUrl: "https://wa.me/918799761140",
  email: "info@roofshieldwaterproofing.com",
  address: "Noida, Ghaziabad, Delhi NCR, India",
  operatingHours: "Open daily: 7:00 AM – 11:00 PM",
  primaryServiceAreas: "Noida, Ghaziabad, Delhi, Gurugram, Greater Noida & Delhi NCR",
  websiteUrl: "https://roofshieldwaterproofing.com",
  googleBusinessUrl: "https://maps.app.goo.gl/qFLMTqTownmqAUgc6",
  facebookUrl: "https://www.facebook.com/profile.php?id=61594772297355",
  instagramUrl: "https://www.instagram.com/roofshieldwaterproofing/reels/?hl=en",
  youtubeUrl: "https://www.youtube.com/@RoofShieldWaterproofing",
  googleMapsUrl: "https://maps.app.goo.gl/GbwRXFSZDhWob4XZ6",
  logoPath: "/images/roofshield-logo.png",
  disclaimer:
    "RoofShield Waterproofing Solutions provides verified on-site inspection before issuing firm quotations. Treatment specifications, duration, and workmanship guarantees are governed by physical substrate testing, joint conditions, and the written project agreement. We do not make generic \"eternal warranty\" claims.",
};

// ==========================================
// 2. NAVIGATION & FOOTER LINKS
// ==========================================
export interface NavLink {
  name: string;
  href: string;
}

export interface NavLocation {
  name: string;
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { name: "Services", href: "#services" },
  { name: "Solutions", href: "#problem-solution" },
  { name: "Process", href: "#process" },
  { name: "Industries", href: "#industries" },
  { name: "Projects", href: "#projects" },
  { name: "Why Us", href: "#why-us" },
  { name: "FAQs", href: "#faqs" },
  { name: "Verify Warranty", href: "#verify-warranty" },
];

export const NAV_LOCATIONS: NavLocation[] = [
  {
    name: "Noida",
    href: "/waterproofing-services-in-noida",
    label: "Sectors 62, 75, 137, Expressway",
  },
  {
    name: "Delhi",
    href: "/waterproofing-services-in-delhi",
    label: "South Delhi, Dwarka, Builder Floors",
  },
  {
    name: "Gurugram",
    href: "/waterproofing-services-in-gurugram",
    label: "DLF, Golf Course, Manesar",
  },
  {
    name: "Greater Noida",
    href: "/waterproofing-services-in-greater-noida",
    label: "Noida Extension, Gaur City",
  },
  {
    name: "Ghaziabad",
    href: "/waterproofing-services-in-ghaziabad",
    label: "Indirapuram, Vaishali, Vasundhara",
  },
  {
    name: "East Delhi",
    href: "/waterproofing-services-in-east-delhi",
    label: "Mayur Vihar, Preet Vihar, Laxmi Nagar",
  },
];

export const FOOTER_SERVICE_LINKS = [
  { name: "Roof & Terrace Waterproofing", href: "#services" },
  { name: "Wall Seepage Treatment", href: "#services" },
  { name: "PU Injection Grouting", href: "#services" },
  { name: "Basement Waterproofing", href: "#services" },
  { name: "Industrial Roof Coatings", href: "#services" },
  { name: "Bathroom & Wet-Area Tanking", href: "#services" },
];

export const FOOTER_COMPANY_LINKS = [
  { name: "About Us", href: "/about-us" },
  { name: "Contact Us", href: "/contact-us" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Problem & Diagnosis", href: "/#problem-solution" },
  { name: "5-Step Engineering Workflow", href: "/#process" },
  { name: "Why Choose RoofShield", href: "/#why-us" },
  { name: "Waterproofing FAQs", href: "/#faqs" },
];

// ==========================================
// 3. HERO SECTION STATIC DATA
// ==========================================
export const HERO_DATA = {
  badge: "Serving Noida • Ghaziabad • Delhi • Gurugram",
  defaultHeadlinePart1: "Waterproofing That ",
  defaultHeadlinePart2: "Protects What Matters.",
  defaultSubheadline:
    "Advanced roof, terrace, wall, and structural waterproofing solutions for homes and commercial properties across Delhi NCR.",
  primaryCta: "Book a Free Inspection",
  secondaryCta: "Explore Our Solutions",
  trustTag: "Inspection-led recommendations • Transparent quotations • No guesswork",
  videoSrc: "/videos/roofshield-hero.mp4",
  posterSrc: "/images/hero-poster.svg",
  scrollPrompt: "Scroll To Explore",

  stage1: {
    number: "01",
    label: "STAGE 01 • THE PROBLEM",
    title: "The Problem",
    headlinePart1: "Waterproofing That ",
    headlinePart2: "Protects What Matters.",
    description:
      "Advanced roof, terrace, wall, and structural waterproofing solutions for homes and commercial properties across Delhi NCR.",
  },

  stage2: {
    number: "02",
    label: "STAGE 02 • THE ENGINEERING SOLUTION",
    title: "Engineering Solution",
    headline: "Root-Cause Diagnosis. ",
    headlineHighlight: "Advanced Chemistry.",
    description:
      "We never mask water issues with superficial paint coats. Our specialists conduct deep moisture scanning, prepare substrates with diamond grinding, and apply high-tensile elastomeric membranes tailored to thermal movement.",
    stats: [
      { title: "Thermal Audits", subtitle: "Moisture profiling" },
      { title: "Elastomeric PU", subtitle: "Crack-bridging elasticity" },
      { title: "100+ Bar", subtitle: "PU Injection pressure" },
    ],
  },

  stage3: {
    number: "03",
    label: "STAGE 03 • THE RESULT",
    title: "Protected Result",
    headline: "A Fortified Structure. ",
    headlineHighlight: "Zero Water Seepage.",
    description:
      "Enjoy peace of mind through torrential monsoons and intense summers. RoofShield delivers verified, long-term barrier protection for apartments, builder floors, villas, and industrial roofs.",
    cta: "Request Your Free Inspection",
  },
};

// ==========================================
// 4. TRUST & EXPERTISE SECTION DATA
// ==========================================
export interface TrustPillar {
  icon: typeof FaHouse | typeof FaBuilding | typeof FaIndustry | typeof FiSearch;
  title: string;
  headline: string;
  description: string;
  tag: string;
}

export const TRUST_SECTION_DATA = {
  badge: "Engineering Discipline & Expertise",
  headline: "Built on Rigorous Inspection. ",
  headlineHighlight: "Not Guesswork.",
  description:
    "Every property across Noida, Ghaziabad, and Delhi NCR encounters distinct structural and climatic pressures. We specify waterproofing systems strictly according to diagnosed substrate chemistry and movement patterns.",
  transparencyNote:
    "We do not publish unverified marketing figures. Every recommendation is backed by on-site moisture readings and material safety documentation.",
  transparencyLinkText: "Schedule diagnostic visit →",

  proofPillars: [
    {
      icon: FaHouse,
      title: "Residential Waterproofing",
      headline: "Apartments, Builder Floors & Villas",
      description:
        "Engineered terrace coatings, balcony waterproofing, and internal wall anti-efflorescence treatments across Delhi NCR residential belts.",
      tag: "Residential Scope",
    },
    {
      icon: FaBuilding,
      title: "Commercial & Corporate",
      headline: "Offices, Retail & Tech Podiums",
      description:
        "High-performance polyurethane elastomeric systems designed for commercial buildings, plaza decks, and high-traffic roofs.",
      tag: "Commercial Scope",
    },
    {
      icon: FaIndustry,
      title: "Industrial Waterproofing",
      headline: "Warehouses & Production Plants",
      description:
        "Corrugated metal deck leak repairs, heavy-duty polyurea membranes, and chemical-resistant industrial slab containment.",
      tag: "Industrial Scope",
    },
    {
      icon: FiSearch,
      title: "Inspection & Diagnostics",
      headline: "Non-Invasive Moisture Audits",
      description:
        "Root-cause diagnosis using electronic moisture meters and thermal imaging to prevent unnecessary breaking and expense.",
      tag: "Diagnostic Led",
    },
  ] as TrustPillar[],
};

// ==========================================
// 5. SERVICES SECTION DATA
// ==========================================
export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  highlights: string[];
  systemSpecs: string;
}

export const SERVICES_SECTION_DATA = {
  badge: "Complete Waterproofing Portfolio",
  headline: "Engineered Waterproofing Services. ",
  headlineHighlight: "Zero Compromise.",
  description:
    "From residential terraces in Noida to commercial basements in Gurugram, we deploy certified material specifications matched to your building's exact substrate condition.",
  consultationBox: {
    title: "Unsure which waterproofing system is right for your property?",
    description:
      "Our site engineers conduct non-destructive moisture mapping before proposing any quote.",
    buttonText: "Book Substrate Audit",
  },
  services: [
    {
      id: "roof-terrace",
      title: "Roof & Terrace Waterproofing",
      category: "Terrace & Slab Engineering",
      description:
        "Seamless multi-layered liquid polyurethane and elastomeric polymer coating systems engineered to withstand thermal expansion, heavy monsoon rain ponding, and UV radiation.",
      image: "/images/service-roof-terrace.svg",
      highlights: [
        "Elastomeric crack bridging up to 2mm",
        "UV-reflective topcoats reduce terrace heat",
        "Zero-joint monolithic seamless barrier",
      ],
      systemSpecs: "Cold-applied Polyurethane / Acrylic Polymer Hybrid",
    },
    {
      id: "wall-seepage",
      title: "Internal & External Wall Seepage Treatment",
      category: "Facade & Wall Seepage",
      description:
        "Advanced deep-penetrating silane-siloxane hydrophobic barriers and anti-efflorescence slurry coats that permanently arrest paint peeling, bubbling, and fungal bloom.",
      image: "/images/service-wall-seepage.svg",
      highlights: [
        "Deep pore crystalline impregnation",
        "Stops moisture wick without altering facade look",
        "Long-lasting anti-mold protection",
      ],
      systemSpecs: "Silane-Siloxane Impregnator & Polymer Basecoats",
    },
    {
      id: "injection-grouting",
      title: "PU Injection Grouting",
      category: "Structural Leak Repair",
      description:
        "Targeted high-pressure injection of hydrophobic and hydrophilic polyurethane resins under 100+ bar pressure to rapidly halt flowing water leaks inside cracks and honeycombed concrete.",
      image: "/images/service-injection-grouting.svg",
      highlights: [
        "Expands up to 20x upon contact with water",
        "Instant stopping of live structural leaks",
        "Minimal disruption with small drilled packer ports",
      ],
      systemSpecs: "100+ Bar High-Pressure Closed-Cell PU Resin",
    },
    {
      id: "basement",
      title: "Basement Waterproofing",
      category: "Subterranean Protection",
      description:
        "Comprehensive positive and negative side crystalline waterproofing combined with expansion joint bandages to resist intense hydrostatic head pressure in basements and lift pits.",
      image: "/images/service-basement.svg",
      highlights: [
        "Withstands high hydrostatic groundwater pressure",
        "Negative side crystalline reactive penetration",
        "Flexible expansion joint bandage systems",
      ],
      systemSpecs: "Crystalline Slurry & High-Tear Elastomeric Bandages",
    },
    {
      id: "industrial",
      title: "Industrial Waterproofing",
      category: "Commercial & Industrial Plants",
      description:
        "Heavy-duty waterproofing for factory metal roofs, warehouses, industrial floors, and logistics hubs with instant-cure polyurea coatings and lap-joint weatherproofing.",
      image: "/images/service-industrial.svg",
      highlights: [
        "Rapid turnaround minimizing operational downtime",
        "Fastens around J-bolts, skylights & gutters",
        "Extreme chemical, abrasion & puncture resistance",
      ],
      systemSpecs: "Pure Polyurea & Liquid Rubber Membranes",
    },
    {
      id: "bathroom",
      title: "Bathroom & Wet-Area Waterproofing",
      category: "Wet Area Containment",
      description:
        "Robust sunken slab tanking, pipe penetration collar seals, and tile adhesive water-barrier systems to eliminate inter-floor seepage into adjoining bedrooms and ceilings below.",
      image: "/images/service-bathroom.svg",
      highlights: [
        "Specialized pipe collar elastomer bandages",
        "Sunken slab multi-coat flexible tanking",
        "Non-destructive tile regrouting options",
      ],
      systemSpecs: "Elastomeric Cementitious 2K Polymer & PU Sealants",
    },
  ] as ServiceItem[],
};

// ==========================================
// 6. PROBLEM & SOLUTION STORYTELLING DATA
// ==========================================
export interface ProblemCase {
  id: string;
  name: string;
  symptoms: string;
  underlyingCause: string;
  engineeringSolution: string;
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
}

export const PROBLEM_SOLUTION_DATA = {
  badge: "Interactive Diagnostic Story",
  headline: "The Problem vs. ",
  headlineHighlight: "The Right Solution.",
  description:
    "Quick fixes and cheap wall sealers fail because they treat superficial symptoms rather than hydro-structural causes. Discover how RoofShield engineers permanent relief.",
  principleNote:
    "Engineering Principle: No two water seepage issues are identical. A successful treatment depends on substrate moisture levels, structural movement tolerances, and joint geometry confirmed via physical inspection.",
  cases: [
    {
      id: "roof-leak",
      name: "Roof & Terrace Leakage",
      symptoms: "Ceiling dampness, water dripping during monsoons, ceiling plaster falling.",
      underlyingCause: "Thermal hairline cracks in concrete, breached parapet joints, failed brick-bat coba screed.",
      engineeringSolution: "Diamond mechanical grinding of substrate, polymer joint fillet, and 5-coat elastomeric PU barrier membrane.",
      beforeImg: "/images/problem-leakage.svg",
      afterImg: "/images/solution-waterproofed.svg",
      beforeAlt: "Damaged roof with severe water leakage and cracks",
      afterAlt: "Restored seamless waterproof roof membrane",
    },
    {
      id: "wall-dampness",
      name: "Wall Dampness & Efflorescence",
      symptoms: "White powdery salt patches (shora), bubbling paint, peeling wallpaper in bedrooms.",
      underlyingCause: "Capillary rise of moisture through brickwork or unsealed exterior plaster absorbing rainwater.",
      engineeringSolution: "Plaster desalinization, deep silane-siloxane impregnator barrier, and breathable waterproof polymer plaster coat.",
      beforeImg: "/images/service-wall-seepage.svg",
      afterImg: "/images/solution-waterproofed.svg",
      beforeAlt: "Wall dampness with salt efflorescence and flaking paint",
      afterAlt: "Treated wall with hydrophobic breathable barrier",
    },
    {
      id: "basement-seepage",
      name: "Basement & Podium Ingress",
      symptoms: "Water accumulating in underground parking, wet retaining walls, damp lift pits.",
      underlyingCause: "High hydrostatic water table pressure pushing through cold joints and construction seams.",
      engineeringSolution: "High-pressure PU chemical injection into active seams followed by negative-side crystalline crystallization slurry.",
      beforeImg: "/images/service-basement.svg",
      afterImg: "/images/solution-waterproofed.svg",
      beforeAlt: "Flooded basement wall with active seepage",
      afterAlt: "Dry, sealed basement wall with crystalline barrier",
    },
  ] as ProblemCase[],
};

// ==========================================
// 7. PROCESS SECTION DATA
// ==========================================
export interface StepItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  icon: typeof HiOutlineClipboardDocumentCheck | typeof FiSearch | typeof FaWrench | typeof FiLayers | typeof FiAward;
}

export const PROCESS_SECTION_DATA = {
  badge: "Engineering Workflow",
  headline: "Our 5-Step Waterproofing Process. ",
  headlineHighlight: "Engineered Precision.",
  description:
    "Over 80% of waterproofing failures in Delhi NCR are caused by poor surface preparation and incorrect application sequencing. We execute a strict 5-stage protocol on every project.",
  bottomCta: {
    title: "Ready to begin with Step 01 (Site Inspection)?",
    description: "Direct consultation with qualified waterproofing technicians across Delhi NCR.",
    buttonText: "Schedule Site Visit",
  },
  steps: [
    {
      number: "01",
      title: "Site Inspection",
      subtitle: "Non-Destructive Physical Audit",
      description:
        "Our qualified technical engineers visit your Noida, Delhi, or Gurugram property to inspect the roof, parapet walls, expansion joints, and internal damp patches.",
      deliverable: "Digital moisture mapping & surface gradient audit",
      icon: HiOutlineClipboardDocumentCheck,
    },
    {
      number: "02",
      title: "Root-Cause Identification",
      subtitle: "Diagnostic Substrate Analysis",
      description:
        "We trace water paths using moisture meters and thermal indicators to differentiate between external rainwater ingress, trapped slab saturation, and plumbing leaks.",
      deliverable: "Comprehensive diagnosis & itemized material proposal",
      icon: FiSearch,
    },
    {
      number: "03",
      title: "Surface Preparation",
      subtitle: "The Critical 70% Foundation",
      description:
        "Mechanical diamond grinding, pressure washing, raking of damaged mortar joints, and repair of structural cracks using polymer-modified micro-mortars.",
      deliverable: "Clean, sound, CSP-3 profile concrete substrate",
      icon: FaWrench,
    },
    {
      number: "04",
      title: "Waterproofing Application",
      subtitle: "Precision Polymer Coating",
      description:
        "Systematic application of primer, geotextile reinforcing scrim at stress corners, followed by multi-coat elastomeric polyurethane or crystalline barrier layers.",
      deliverable: "Continuous seamless membrane across joints & coves",
      icon: FiLayers,
    },
    {
      number: "05",
      title: "Quality Check & Handover",
      subtitle: "Ponding Test & Warranty Terms",
      description:
        "Rigorous 48-hour standing water ponding test to verify zero penetration, followed by joint site walkthrough and clear scope documentation handover.",
      deliverable: "Ponding test certification & maintenance roadmap",
      icon: FiAward,
    },
  ] as StepItem[],
};

// ==========================================
// 8. INDUSTRIES SECTION DATA
// ==========================================
export interface IndustryCard {
  title: string;
  category: string;
  description: string;
  scope: string[];
  icon: typeof FaHouse | typeof FaBuilding | typeof FaIndustry | typeof FaShop | typeof FaGraduationCap;
}

export const INDUSTRIES_SECTION_DATA = {
  badge: "Sector-Specific Engineering",
  headline: "Industries We Protect. ",
  headlineHighlight: "Engineered For Scale.",
  description:
    "Waterproofing specifications vary dramatically between high-rise residential balconies, commercial podiums, and sprawling industrial warehouses. We engineer dedicated solutions for each sector.",
  callout: {
    title: "The RoofShield Monolithic Forcefield Principle",
    description:
      "Just as visualized in our 3D engineering simulation, our elastomeric coatings form an unbroken, hydrophobic envelope around the building envelope, preventing lateral water migration.",
  },
  industries: [
    {
      title: "Residential Homes & Apartments",
      category: "Villas, Societies & Builder Floors",
      description:
        "Terrace slabs, penthouse sunshades, balconies, sunken bathroom slabs, and internal seepage barriers for multi-story societies.",
      scope: [
        "Top-floor terrace thermal coatings",
        "Balcony & planter box tanking",
        "Internal wall desalinization & sealants",
      ],
      icon: FaHouse,
    },
    {
      title: "Commercial Buildings & Offices",
      category: "IT Parks, Corporate Towers & Podiums",
      description:
        "High-traffic landscaped podiums, expansion joints, basement parking decks, and corporate rooftop chillers/HVAC platforms.",
      scope: [
        "Heavy elastomeric podium systems",
        "HVAC foundation pad vibration seals",
        "Retaining wall crystalline barriers",
      ],
      icon: FaBuilding,
    },
    {
      title: "Warehouses & Industrial Facilities",
      category: "Manufacturing Units & Logistics Hubs",
      description:
        "Metal corrugated deck roof screw seals, factory floor damp-proof membranes, chemical storage areas, and sump tank linings.",
      scope: [
        "Corrugated metal lap seam coatings",
        "Fast-cure polyurea spray linings",
        "Industrial effluent sump waterproofing",
      ],
      icon: FaIndustry,
    },
    {
      title: "Retail Spaces & Malls",
      category: "Commercial Plazas & Showrooms",
      description:
        "Water barrier installations that safeguard luxury retail interiors, electrical duct risers, and high-traffic underground parking bays.",
      scope: [
        "Electrical shaft water sealing",
        "Pedestrian traffic deck membranes",
        "Washroom cluster tanking",
      ],
      icon: FaShop,
    },
    {
      title: "Institutional Buildings",
      category: "Schools, Universities & Hospitals",
      description:
        "Large-span educational and medical facility roofs, laboratories requiring zero humidity seepage, and public auditorium decks.",
      scope: [
        "Large-span flat roof waterproofing",
        "Hospital basement moisture containment",
        "Auditorium terrace insulation & seals",
      ],
      icon: FaGraduationCap,
    },
  ] as IndustryCard[],
};

// ==========================================
// 9. CASE STUDIES & PROJECTS DATA
// ==========================================
export type ProjectCategory =
  | "all"
  | "roof"
  | "wall-seepage"
  | "injection-grouting"
  | "industrial";

export interface ProjectCaseStudy {
  id: string;
  category: "roof" | "wall-seepage" | "injection-grouting" | "industrial";
  title: string;
  location: string;
  propertyType: string;
  problemIdentified: string;
  treatmentPerformed: string;
  substrate: string;
  duration: string;
  demoBadge: string;
  image: string;
}

export const PROJECTS_SECTION_DATA = {
  badge: "Field Engineering Archives",
  headline: "Featured Projects & Case Studies. ",
  headlineHighlight: "Delhi NCR.",
  description:
    "Examine how our structural waterproofing specialists systematically diagnose moisture pathways and apply site-specific barrier chemistries.",
  disclaimerNote: "Illustrative engineering case studies based on standard Delhi NCR substrate scenarios.",
  filterTabs: [
    { id: "all", label: "All Projects" },
    { id: "roof", label: "Roof & Terrace" },
    { id: "wall-seepage", label: "Wall Seepage" },
    { id: "injection-grouting", label: "PU Injection Grouting" },
    { id: "industrial", label: "Industrial & Metal Roofs" },
  ],
  projects: [
    {
      id: "proj-1",
      category: "roof",
      title: "High-Rise Terrace Thermal Leakage Rectification",
      location: "Sector 137, Noida",
      propertyType: "Residential Society Rooftop",
      problemIdentified:
        "Heavy monsoon water penetration through hairline concrete shrinkage cracks into top-floor penthouses. Standing water ponding near rainwater drain spouts.",
      treatmentPerformed:
        "Substrate diamond grinding, crack chasing with polyurethane sealant, and 5-coat UV-reflective elastomeric polyurethane waterproofing system.",
      substrate: "Reinforced Concrete (RCC) + Screed",
      duration: "6 Working Days",
      demoBadge: "Representative Technical Case",
      image: "/images/service-roof-terrace.svg",
    },
    {
      id: "proj-2",
      category: "wall-seepage",
      title: "Party Wall Seepage & Salt Efflorescence Treatment",
      location: "Greater Kailash, South Delhi",
      propertyType: "Builder Floor 4-Storey",
      problemIdentified:
        "Severe internal wall dampness and white salt crystal blooming (efflorescence) destroying premium bedroom wall paint after consecutive monsoons.",
      treatmentPerformed:
        "Plaster removal to bare brickwork, salt neutralizer wash, deep silane-siloxane hydrophobic barrier injection, and polymer-modified breathable replastering.",
      substrate: "Porous Clay Brick Masonry",
      duration: "4 Working Days",
      demoBadge: "Representative Technical Case",
      image: "/images/service-wall-seepage.svg",
    },
    {
      id: "proj-3",
      category: "injection-grouting",
      title: "Multi-Level Basement Cold Joint Ingress Control",
      location: "Golf Course Road, Gurugram",
      propertyType: "Commercial Corporate Tower",
      problemIdentified:
        "Active water gushing through retaining wall construction cold joints at Basement Level -2 during high groundwater table rise.",
      treatmentPerformed:
        "Drilled high-pressure mechanical packers at 45-degree angles, injected hydrophobic closed-cell polyurethane foam under 120 bar pressure, followed by crystalline negative-side slurry.",
      substrate: "Cast-in-situ Concrete Retaining Wall",
      duration: "3 Working Days",
      demoBadge: "Representative Technical Case",
      image: "/images/service-injection-grouting.svg",
    },
    {
      id: "proj-4",
      category: "industrial",
      title: "Industrial Logistics Center Corrugated Metal Roof Weatherproofing",
      location: "IMT Manesar, Gurugram",
      propertyType: "Logistics Warehouse (45,000 sq ft)",
      problemIdentified:
        "Thermal expansion movement around 12,000+ roof screw fasteners and lap joints leading to water dripping over inventory storage bays.",
      treatmentPerformed:
        "Corrosion primer application, high-tensile fabric reinforcement across all overlap seams and screw heads, sealed with seamless liquid rubber membrane.",
      substrate: "Galvalume Corrugated Metal Decks",
      duration: "10 Working Days",
      demoBadge: "Representative Technical Case",
      image: "/images/service-industrial.svg",
    },
    {
      id: "proj-5",
      category: "roof",
      title: "Apartment Balcony & Terrace Slope Rectification",
      location: "Greater Noida West (Noida Extension)",
      propertyType: "Gaur City Residential Complex",
      problemIdentified:
        "Inadequate terrace slope causing standing water accumulation over 3 inches deep, seeping through balcony threshold into living room wooden flooring.",
      treatmentPerformed:
        "Polymer-modified lightweight screed regrading to rainwater outlets, followed by flexible 2K acrylic-cementitious waterproofing and tile regrouting.",
      substrate: "Screed over RCC Slab",
      duration: "5 Working Days",
      demoBadge: "Representative Technical Case",
      image: "/images/solution-waterproofed.svg",
    },
    {
      id: "proj-6",
      category: "wall-seepage",
      title: "External Facade Rain Water Repellent Barrier",
      location: "Sector 62, Noida",
      propertyType: "Corporate Office Building",
      problemIdentified:
        "Driving rain absorbing into external stone and plastered facade, causing damp stains in perimeter meeting rooms.",
      treatmentPerformed:
        "High-pressure wash, silicone perimeter expansion joint recaulking, and flood coat application of deep-penetrating fluoropolymer impregnator.",
      substrate: "Exterior Sandstone & Plaster",
      duration: "7 Working Days",
      demoBadge: "Representative Technical Case",
      image: "/images/service-wall-seepage.svg",
    },
  ] as ProjectCaseStudy[],
};

// ==========================================
// 10. WHY CHOOSE US SECTION DATA
// ==========================================
export interface Differentiator {
  icon: typeof FiSearch | typeof FaVial | typeof FaWrench | typeof FiFileText | typeof FaBuilding | typeof FiShield;
  title: string;
  tagline: string;
  description: string;
  proof: string;
}

export const WHY_CHOOSE_US_DATA = {
  badge: "The RoofShield Distinction",
  headline: "Why Property Owners Choose ",
  headlineHighlight: "RoofShield.",
  description:
    "In an industry crowded with painters claiming to be waterproofers, RoofShield stands apart through chemical engineering discipline, non-destructive audits, and uncompromising substrate preparation.",
  warrantyCard: {
    title: "Transparent Workmanship Terms",
    description:
      "We never deceive clients with fictional \"25-year unconditional lifetime warranties\". All workmanship agreements and manufacturer material warranties are clearly documented with specific terms following the on-site substrate audit.",
    buttonText: "Speak With Technical Lead",
  },
  differentiators: [
    {
      icon: FiSearch,
      title: "Inspection-Led Recommendations",
      tagline: "No Blind Quotes Over The Phone",
      description:
        "Waterproofing cannot be prescribed without a physical examination. Our engineers test moisture saturation, check terrace slopes, and inspect expansion joints before proposing any technical system.",
      proof: "Electronic moisture testing & thermal scanning on site",
    },
    {
      icon: FaVial,
      title: "Substrate-Specific Material Selection",
      tagline: "The Right Chemistry For The Problem",
      description:
        "We select certified aliphatic polyurethanes, pure polyurea, crystalline matrices, or silane-siloxanes strictly based on whether your structure demands thermal elasticity, hydrostatic resistance, or breathability.",
      proof: "Certified technical data sheets (TDS) provided with every quote",
    },
    {
      icon: FaWrench,
      title: "70% Focus on Surface Preparation",
      tagline: "Where Most Waterproofing Fails",
      description:
        "Chemical coatings will peel if applied over dust, grease, or weak plaster. We invest major effort into mechanical diamond grinding, crack routing, and polymer filleting before applying a single drop of membrane.",
      proof: "CSP-3 mechanical concrete surface profiling protocol",
    },
    {
      icon: FiFileText,
      title: "Itemized Scope & Transparent Quotes",
      tagline: "No Hidden Surcharges or Vague Clauses",
      description:
        "Our proposals specify exact surface areas, number of coats, dry film thickness (DFT), primer types, and joint treatments so you know precisely what is being applied to your property.",
      proof: "Detailed bill of quantities (BOQ) with milestone schedules",
    },
    {
      icon: FaBuilding,
      title: "Residential to Commercial Scale",
      tagline: "Engineered For Homes & Industrial Parks",
      description:
        "Whether sealing a leaking top-floor bedroom ceiling in a Noida apartment or executing 50,000 sq ft of warehouse metal roof waterproofing in Manesar, our crews possess the specialized equipment required.",
      proof: "From rope-access facade work to high-pressure 100+ bar rigs",
    },
    {
      icon: FiShield,
      title: "Clear Workmanship & Handover Terms",
      tagline: "Honest Commitments, Not Gimmick Claims",
      description:
        "We explain the realistic lifespan, scheduled maintenance intervals, and workmanship terms of your specific installation without false promises of 'eternal lifetime guarantees'.",
      proof: "Mandatory 48-hour ponding test & signed handover inspection",
    },
  ] as Differentiator[],
};

// ==========================================
// 11. CUSTOMER REVIEWS & FAQS DATA
// ==========================================
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const REVIEWS_FAQ_DATA = {
  reviews: {
    badge: "Customer Transparency",
    headline: "Customer Feedback & Reviews",
    description:
      "We uphold complete ethical transparency and do not display fabricated customer names, stock headshots, or fake quotes.",
    boxTitle: "Verified Reviews from Delhi NCR Property Owners",
    boxDescription:
      "RoofShield collects verified client evaluations directly on our official Google Business Profile following completed handover inspections.",
    googleMapsUrl: "https://maps.app.goo.gl/qFLMTqTownmqAUgc6",
    googleCta: "View Google Business Profile",
    referencesCta: "Request Client References",
    complianceNote:
      "Reference contacts available for residential RWAs and commercial facility managers upon request.",
  },

  faqs: {
    badge: "Expert Knowledge Base",
    headline: "Frequently Asked Questions",
    description:
      "Clear, technically grounded answers regarding waterproofing diagnostics, chemistries, and scope across Delhi NCR.",
    bannerTitle: "Have a specific technical question about your roof or basement?",
    bannerDescription:
      "Our engineering team is available for phone consultations and WhatsApp discussions.",
    items: [
      {
        id: "faq-1",
        question: "What causes roof leakage?",
        answer:
          "Roof leakage in Delhi NCR is predominantly caused by thermal expansion and contraction cycles that crack concrete slabs, failed joint seals along parapet walls, damaged brick-bat coba layers that absorb rainwater, inadequate terrace slope causing water ponding, and unsealed plumbing or air-conditioning pipe penetrations.",
      },
      {
        id: "faq-2",
        question: "How can wall seepage be treated?",
        answer:
          "Effective treatment requires identifying the moisture source. For external rainwater absorption, we apply deep-penetrating silane-siloxane impregnators and elastomeric facade coatings. For internal rising damp or efflorescence (salt leaching), we remove damaged plaster, neutralize active salts, and inject crystalline chemical barriers before replastering with breathable polymer-modified mortars.",
      },
      {
        id: "faq-3",
        question: "What is PU injection grouting?",
        answer:
          "PU (Polyurethane) injection grouting is a specialized method used to stop active, flowing water leaks inside structural concrete cracks, retaining walls, and basement expansion joints. Mechanical packers are inserted into drilled holes at a 45-degree angle, and a water-reactive polyurethane resin is pumped in under 100+ bar pressure. The resin reacts instantly with water, expanding up to 20 times to form a flexible, impermeable closed-cell rubber seal.",
      },
      {
        id: "faq-4",
        question: "How much does waterproofing cost per square foot?",
        answer:
          "Waterproofing costs depend heavily on the diagnosed condition of the substrate, the extent of surface preparation required (such as diamond grinding or screed rectification), and the selected material system (e.g., acrylic polymer, elastomeric polyurethane, or pure polyurea). Standard treatments can range from modest polymer-modified coatings to premium multi-layered elastomeric membranes. A precise quotation is provided following our physical site inspection and moisture audit.",
      },
      {
        id: "faq-5",
        question: "How long does waterproofing work take?",
        answer:
          "Project timelines vary based on area and weather. A typical residential terrace of 1,000 to 2,500 square feet generally requires 4 to 7 working days, including surface preparation, crack repairing, primer application, multi-coat membrane curing intervals, and the mandatory 48-hour standing water ponding test.",
      },
      {
        id: "faq-6",
        question: "Is a site inspection required before quotation?",
        answer:
          "Yes, absolutely. Because water follows the path of least resistance, the surface where dampness appears is often far from the actual ingress point. We require an on-site physical inspection to perform moisture profiling, examine slopes, and inspect parapet joints before issuing an accurate, itemized proposal.",
      },
      {
        id: "faq-7",
        question: "What warranty or workmanship guarantee is available?",
        answer:
          "RoofShield provides written workmanship terms and manufacturer material warranty certificates tied to the agreed project scope and material specification. Workmanship periods are clearly detailed in the contract following the substrate audit, without misleading 'permanent lifetime' marketing gimmicks.",
      },
    ] as FAQItem[],
  },
};

// ==========================================
// 12. CONTACT SECTION STATIC DATA
// ==========================================
export const CONTACT_SECTION_DATA = {
  badge: "On-Site Diagnostics & Quotation",
  defaultHeadline: "Stop Leakage Before It Becomes a Bigger Problem.",
  description:
    "Tell us about your waterproofing issue. Our team can help arrange an inspection and recommend the right treatment for your property.",
  phoneLabel: "Direct Technical Consultation",
  whatsappLabel: "WhatsApp Instant Chat",
  zonesLabel: "Primary Operational Zones",
  zonesDescription:
    "Noida (All Sectors & Expressway) • Ghaziabad • South, West & North Delhi • Gurugram (Golf Course Rd, DLF, Manesar) • Greater Noida & Noida Extension.",
  hoursNotice: "Inspection visits scheduled Mon–Sat: 8:00 AM – 7:30 PM",

  form: {
    title: "Request Free Site Inspection",
    subtitle: "Fill out this quick form. Our engineers will arrange a physical visit.",
    propertyTypeOptions: [
      { value: "Residential", label: "Residential (Flat/Villa)" },
      { value: "Commercial", label: "Commercial (Office/Shop)" },
      { value: "Industrial", label: "Industrial (Factory/Shed)" },
      { value: "Institutional", label: "Institutional/Hospital" },
      { value: "Other", label: "Other" },
    ],
    serviceOptions: [
      { value: "Roof & Terrace Waterproofing", label: "Roof & Terrace Waterproofing" },
      { value: "Wall Seepage & Dampness Treatment", label: "Wall Seepage & Dampness Treatment" },
      { value: "PU Injection Grouting", label: "PU Injection Grouting (Active Leak Repair)" },
      { value: "Basement Waterproofing", label: "Basement & Lift Pit Waterproofing" },
      { value: "Industrial Metal Roof Coating", label: "Industrial & Warehouse Metal Roof Coating" },
      { value: "Bathroom & Wet-Area Tanking", label: "Bathroom & Wet-Area Tanking" },
      { value: "Full Building Waterproofing Audit", label: "Full Building Waterproofing Audit" },
    ],
    locationOptions: [
      { value: "Noida", label: "Noida (All Sectors & Expressway)" },
      { value: "Delhi", label: "Delhi (South, West, Central, North)" },
      { value: "Gurugram", label: "Gurugram (Golf Course, DLF, Sohna Rd)" },
      { value: "Greater Noida", label: "Greater Noida & Noida Extension" },
      { value: "Ghaziabad", label: "Ghaziabad (Indirapuram, Vaishali, etc.)" },
      { value: "Other Delhi NCR", label: "Other Delhi NCR Location" },
    ],
    submitButtonText: "Request Free Inspection",
    submittingText: "Submitting Inspection Request...",
    privacyNotice: "Your contact information is strictly used for arranging your technical inspection visit. No spam.",
  },

  successState: {
    title: "Inspection Request Confirmed!",
    messageIntro: "Thank you for contacting RoofShield. Your diagnostic reference number is:",
    contactNote: "A technical lead will call you within 2 business hours to confirm site timing and address details.",
    anotherEnquiryButton: "Submit Another Enquiry",
    whatsappButton: "Message Now on WhatsApp",
  },
};

// ==========================================
// 13. GOOGLE MAP & SERVICE LOCATIONS DATA
// ==========================================
export interface MapLocationItem {
  id: "noida" | "gurugram" | "ghaziabad" | "delhi";
  city: string;
  badge: string;
  headline: string;
  description: string;
  query: string;
  zoom: number;
  coveragePoints: string[];
  serviceRoute?: string;
  responseTime: string;
  activeTeams: string;
}

export const MAP_SECTION_DATA = {
  badge: "On-Site Diagnostic Reach",
  headline: "Active Service Corridors & ",
  headlineHighlight: "Google Map Coverage.",
  description:
    "RoofShield operates mobile engineering inspection units across Noida, Gurugram, Ghaziabad, and Delhi. Select a city below to view our active coverage map and local service teams.",
  stats: [
    { label: "Regional Hubs", value: "4 Major Cities" },
    { label: "Dispatch Response", value: "< 2 Hours" },
    { label: "Physical Inspections", value: "100% Free" },
  ],
  locations: [
    {
      id: "noida",
      city: "Noida",
      badge: "Gautam Buddha Nagar Hub",
      headline: "Noida & Noida-Greater Noida Expressway",
      description:
        "High-priority coverage for high-rise residential towers, penthouses, and commercial IT complexes across Central Noida and Expressway sectors.",
      query: "Noida, Uttar Pradesh, India",
      zoom: 12,
      coveragePoints: [
        "Sectors 18, 50, 62, 74, 75, 76, 78",
        "Expressway Sectors 93, 128, 137, 143",
        "Noida Extension & Gaur City corridor",
      ],
      serviceRoute: "/waterproofing-services-in-noida",
      responseTime: "Dispatched within 60–90 mins",
      activeTeams: "3 Rapid Response Units",
    },
    {
      id: "gurugram",
      city: "Gurugram",
      badge: "Millennium City Hub",
      headline: "Gurugram, Golf Course & Cyber Hub",
      description:
        "Specialized basement negative-side crystalline tanking, expansion joint seals, and high-pressure PU grouting for luxury residences and corporate towers.",
      query: "Gurugram, Haryana, India",
      zoom: 12,
      coveragePoints: [
        "DLF Phases 1 to 5 & Cyber City",
        "Golf Course Road & Golf Course Ext. Road",
        "Sohna Road, Sector 56 & IMT Manesar",
      ],
      serviceRoute: "/waterproofing-services-in-gurugram",
      responseTime: "Dispatched within 60–90 mins",
      activeTeams: "3 Rapid Response Units",
    },
    {
      id: "ghaziabad",
      city: "Ghaziabad",
      badge: "Trans-Hindon Service Hub",
      headline: "Indirapuram, Vaishali & Raj Nagar Ext.",
      description:
        "Fast-turnaround roof screed restoration, terrace ponding rectification, and party-wall salt efflorescence barriers across high-density residential societies.",
      query: "Ghaziabad, Uttar Pradesh, India",
      zoom: 12,
      coveragePoints: [
        "Indirapuram & Ahinsa Khand",
        "Vaishali & Vasundhara (Sectors 1–19)",
        "Raj Nagar Extension & Crossings Republik",
      ],
      serviceRoute: "#contact",
      responseTime: "Dispatched within 60–90 mins",
      activeTeams: "2 Rapid Response Units",
    },
    {
      id: "delhi",
      city: "Delhi",
      badge: "National Capital Hub",
      headline: "South, West, Central & North Delhi",
      description:
        "Specialized solutions for Delhi builder floors, heritage bungalows, and commercial basements requiring non-destructive dampness diagnostics.",
      query: "New Delhi, Delhi, India",
      zoom: 12,
      coveragePoints: [
        "South Delhi (GK, Hauz Khas, Saket, Vasant Kunj)",
        "Dwarka (Sectors 1 to 23) & Janakpuri",
        "Civil Lines, Punjabi Bagh & Rohini",
      ],
      serviceRoute: "/waterproofing-services-in-delhi",
      responseTime: "Dispatched within 60–90 mins",
      activeTeams: "3 Rapid Response Units",
    },
  ] as MapLocationItem[],
};

// ==========================================
// 14. RE-EXPORTS FOR COMPLETE CENTRAL ACCESS
// ==========================================
export * from "./brandData";
export * from "./locationData";
