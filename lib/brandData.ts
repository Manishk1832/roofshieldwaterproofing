/**
 * Brand & Application Partners Data
 * Central data source for all waterproofing chemical brand partners,
 * logos, specifications, slide configurations, and trust guarantees.
 *
 * Logos are the brands' actual logos (never redrawn/AI-generated):
 * Pidilite & Dr. Fixit from assets.pidilite.com, STP from stpltd.com,
 * Asian Paints / Fosroc / Sika / Berger / Master Builders Solutions
 * from their official logo files via Wikimedia Commons. Trademarks
 * belong to their owners; RoofShield is the applicator.
 */

export interface BrandItem {
  id: string;
  name: string;
  category: string;
  specialization: string;
  svgPath: string;
  aspectWidth: number;
  aspectHeight: number;
  highlightText: string;
  warrantyYears: string;
  popularProducts: string[];
}

export interface BrandSlideConfig {
  slideIndex: number;
  label: string;
  brandIds: string[];
}

export interface BrandTrustMetric {
  id: string;
  title: string;
  description: string;
}

export interface BrandSectionConfig {
  badge: string;
  headline: string;
  headlineHighlight: string;
  description: string;
  autoScrollIntervalMs: number;
  marqueeSpeedSeconds: number;
}

// Section Header & Behavior Configuration
export const BRAND_SECTION_CONFIG: BrandSectionConfig = {
  badge: "Authorized Application Partners",
  headline: "Engineered With India’s",
  headlineHighlight: "Leading Waterproofing Brands",
  description:
    "We partner with certified chemical and polymer manufacturers including Asian Paints, Pidilite, FOSROC, Sika, STP Limited, and Dr. Fixit to deliver 100% genuine, laboratory-tested waterproofing systems.",
  autoScrollIntervalMs: 3800,
  marqueeSpeedSeconds: 32,
};

// Full List of Partner Brands
export const PARTNER_BRANDS: BrandItem[] = [
  {
    id: "asian-paints",
    name: "Asian Paints",
    category: "SmartCare Elastomeric PU & Waterproofing",
    specialization: "Elastomeric liquid membranes & moisture barriers",
    svgPath: "/images/logos/asian-paints.png",
    aspectWidth: 280,
    aspectHeight: 84,
    highlightText: "SmartCare Certified Applicator",
    warrantyYears: "Up to 10 Years",
    popularProducts: ["SmartCare Damp Block", "SmartCare HydroLoc", "SmartCare Epoxy TriBlock"],
  },
  {
    id: "pidilite",
    name: "Pidilite",
    category: "Specialty Bonding & Polymer Admixtures",
    specialization: "Polymer-modified mortars & structural adhesives",
    svgPath: "/images/logos/pidilite.png",
    aspectWidth: 260,
    aspectHeight: 84,
    highlightText: "Authorized Polymer Application",
    warrantyYears: "Up to 10 Years",
    popularProducts: ["Fevimate", "Pidiprime", "Roff Construction Chemicals"],
  },
  {
    id: "fosroc",
    name: "FOSROC",
    category: "Conbextra Grouting & Nitoproof Coatings",
    specialization: "Non-shrink structural grouts & elastomeric PU",
    svgPath: "/images/logos/fosroc.png",
    aspectWidth: 200,
    aspectHeight: 84,
    highlightText: "Industrial Heavy-Duty Solutions",
    warrantyYears: "Up to 12 Years",
    popularProducts: ["Nitoproof 600", "Conbextra GP2", "Renderoc Repair Mortars"],
  },
  {
    id: "sika",
    name: "Sika",
    category: "Polyurea & Sikalastic Liquid Membranes",
    specialization: "Cold-applied polyurethane & fast-cure polyurea",
    svgPath: "/images/logos/sika.png",
    aspectWidth: 190,
    aspectHeight: 84,
    highlightText: "Swiss Precision Waterproofing",
    warrantyYears: "Up to 12 Years",
    popularProducts: ["Sikalastic 560", "Sikagard 550W", "Sikadur Injection Resin"],
  },
  {
    id: "stp-limited",
    name: "STP Limited",
    category: "ShaliUrethane & Tarfelt Bituminous Systems",
    specialization: "APP modified membranes & polyurethane liquid coats",
    svgPath: "/images/logos/stp-limited.png",
    aspectWidth: 220,
    aspectHeight: 84,
    highlightText: "Over 85 Years of Infrastructure Heritage",
    warrantyYears: "Up to 10 Years",
    popularProducts: ["ShaliUrethane BTD", "SuperTarfelt", "ShaliCem EWP"],
  },
  {
    id: "dr-fixit",
    name: "DR. FIXIT",
    category: "Pidifin 2K, FastFlex & Crack-X Sealants",
    specialization: "2-component acrylic polymer & PU injection grouts",
    svgPath: "/images/logos/dr-fixit.png",
    aspectWidth: 240,
    aspectHeight: 84,
    highlightText: "India's Waterproofing Standard",
    warrantyYears: "Up to 10 Years",
    popularProducts: ["Dr. Fixit Fastflex", "Dr. Fixit Pidifin 2K", "Dr. Fixit PU Foam 21"],
  },
  {
    id: "berger",
    name: "Berger HomeShield",
    category: "Scientific Moisture Metre & PU Solutions",
    specialization: "Scientific moisture diagnosis & waterproofing topcoats",
    svgPath: "/images/logos/berger.png",
    aspectWidth: 240,
    aspectHeight: 84,
    highlightText: "Scientific Waterproofing Systems",
    warrantyYears: "Up to 8 Years",
    popularProducts: ["Dampstop Advanced", "Latex Plus", "Tile Grout Epoxy"],
  },
  {
    id: "master-builders",
    name: "Master Builders Solutions",
    category: "MasterSeal Industrial Polyurethane",
    specialization: "Heavy infrastructure and waterproofing containment",
    svgPath: "/images/logos/master-builders.svg",
    aspectWidth: 240,
    aspectHeight: 84,
    highlightText: "Heavy Infrastructure Grade",
    warrantyYears: "Up to 12 Years",
    popularProducts: ["MasterSeal M 800", "MasterSeal 550", "MasterFlow 928"],
  },
];

// Carousel Slide Groupings
export const BRAND_SLIDES: BrandSlideConfig[] = [
  {
    slideIndex: 0,
    label: "Core Waterproofing Partners",
    brandIds: ["asian-paints", "pidilite", "fosroc", "sika", "dr-fixit"],
  },
  {
    slideIndex: 1,
    label: "Infrastructure & Heavy-Duty Partners",
    brandIds: ["stp-limited", "asian-paints", "berger", "master-builders", "dr-fixit"],
  },
];

// Trust Badges / Quality Guarantees
export const BRAND_TRUST_METRICS: BrandTrustMetric[] = [
  {
    id: "genuine-materials",
    title: "100% Genuine Materials",
    description: "Factory sealed batches directly from Asian Paints, Pidilite & Sika",
  },
  {
    id: "certified-applicators",
    title: "Certified Master Applicators",
    description: "Technicians trained in manufacturer-specified chemical ratios",
  },
  {
    id: "long-term-warranty",
    title: "Up to 12 Years Warranty",
    description: "Backed by official manufacturer warranty certificates",
  },
];
