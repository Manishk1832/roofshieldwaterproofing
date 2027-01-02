export interface RoofShieldService {
  slug: string;
  name: string;
  category: "Roof & Terrace" | "Wet Areas" | "Below Ground" | "Walls & Structure" | "Tanks & Industrial" | "Coating Systems";
  short: string;
  description: string;
  highlights: string[];
  image: string;
}

const img = (name: string) => `/images/site/${name}.jpg`;

/** Complete RoofShield service catalogue. */
export const ALL_SERVICES: RoofShieldService[] = [
  {
    slug: "terrace-waterproofing",
    name: "Terrace Waterproofing",
    category: "Roof & Terrace",
    short: "Elastomeric terrace systems that stand up to sun, heat and heavy monsoon rain.",
    description:
      "We prepare the slab, treat cracks and joints, then build a flexible elastomeric coating system with reinforced corners and drain detailing. Every terrace is ponding-tested before handover.",
    highlights: ["Crack and joint treatment", "Elastomeric coating system", "48-hour ponding test"],
    image: img("roof-terrace"),
  },
  {
    slug: "bathroom-waterproofing",
    name: "Bathroom Waterproofing",
    category: "Wet Areas",
    short: "Under-tile sealing that stops bathroom leakage into adjoining walls and ceilings.",
    description:
      "Wet-area membrane is applied under tiles with sealed drain collars, pipe penetrations and wall upturns, so water stays inside the bathroom instead of travelling into bedrooms below.",
    highlights: ["Under-tile membrane", "Drain and pipe sealing", "Wall upturn protection"],
    image: img("bathroom"),
  },
  {
    slug: "balcony-waterproofing",
    name: "Balcony Waterproofing",
    category: "Wet Areas",
    short: "Seamless balcony floor sealing that protects the facade from stains and seepage.",
    description:
      "Balcony floors, skirting joints and railing bases are sealed as one system with correct slope towards the drain, preventing damp patches on the facade and rooms below.",
    highlights: ["Floor and skirting joints", "Slope correction to drain", "Facade stain prevention"],
    image: img("building"),
  },
  {
    slug: "kitchen-waterproofing",
    name: "Kitchen Waterproofing",
    category: "Wet Areas",
    short: "Moisture barriers around sinks, drains and appliance lines under kitchen tiles.",
    description:
      "A flexible barrier under kitchen flooring and around sink and drain points stops daily wash water from seeping into the slab and the ceiling below.",
    highlights: ["Under-tile moisture barrier", "Sink and drain collars", "Appliance line sealing"],
    image: img("bathroom"),
  },
  {
    slug: "lift-pit-waterproofing",
    name: "Lift Pit Waterproofing",
    category: "Below Ground",
    short: "Pressure grouting and negative-side coatings that block groundwater in lift pits.",
    description:
      "Lift pits sit below the water table, so we combine injection grouting at construction joints with negative-side crystalline coatings to stop water under pressure.",
    highlights: ["Construction-joint grouting", "Negative-side coating", "Groundwater pressure resistant"],
    image: img("basement"),
  },
  {
    slug: "injection-grouting",
    name: "Injection Grouting",
    category: "Walls & Structure",
    short: "High-pressure PU grouting that seals cracks and voids from inside the concrete.",
    description:
      "Low-viscosity polyurethane resin is injected at high pressure into cracks, honeycombs and joints. It expands on contact with water and forms a permanent flexible seal inside the structure.",
    highlights: ["100+ bar injection pressure", "Seals active leakage", "No demolition needed"],
    image: img("injection-grouting"),
  },
  {
    slug: "pu-acrylic-waterproofing",
    name: "PU Based Acrylic Waterproofing",
    category: "Coating Systems",
    short: "Flexible hybrid liquid coatings with strong UV resistance for exposed roofs.",
    description:
      "PU-acrylic hybrid coatings combine elasticity with weather resistance, bridging hairline cracks on roofs and terraces while staying stable under harsh sun.",
    highlights: ["High flexibility", "UV and weather resistant", "Crack-bridging film"],
    image: img("roof-terrace"),
  },
  {
    slug: "heat-reflective-coating",
    name: "Heat Reflective Coating",
    category: "Coating Systems",
    short: "Cool-roof coating that reflects solar heat and lowers indoor temperature.",
    description:
      "A reflective cool-roof system over the waterproofing layer cuts heat absorption through the slab, making top-floor rooms noticeably cooler in summer.",
    highlights: ["Reflects solar heat", "Cooler top floors", "Protects waterproofing layer"],
    image: img("facade"),
  },
  {
    slug: "stp-tank-waterproofing",
    name: "STP Tank Waterproofing",
    category: "Tanks & Industrial",
    short: "Chemical-resistant linings for sewage treatment tanks and chambers.",
    description:
      "Epoxy and chemical-resistant coating systems protect STP tank concrete from corrosive sewage gases and liquids, extending the life of the structure.",
    highlights: ["Chemical-resistant lining", "Epoxy systems", "Corrosion protection"],
    image: img("industrial"),
  },
  {
    slug: "water-tank-waterproofing",
    name: "Water Tank Waterproofing",
    category: "Tanks & Industrial",
    short: "Food-safe cementitious sealing for overhead and underground water tanks.",
    description:
      "Non-toxic, potable-water-safe cementitious coatings seal tank walls, floors and pipe joints so stored water stays clean and leakage stops completely.",
    highlights: ["Potable-water safe", "Overhead and underground tanks", "Pipe-joint sealing"],
    image: img("industrial"),
  },
  {
    slug: "foundation-waterproofing",
    name: "Foundation Waterproofing",
    category: "Below Ground",
    short: "Plinth and foundation protection that cuts rising damp from the ground.",
    description:
      "Bituminous coatings, damp-proof courses and plinth treatments stop ground moisture from climbing into walls — the root cause of peeling paint near floor level.",
    highlights: ["Damp-proof course", "Plinth protection", "Rising-damp control"],
    image: img("basement"),
  },
  {
    slug: "wall-crack-waterproofing",
    name: "Wall & Crack Waterproofing",
    category: "Walls & Structure",
    short: "Crack injection and flexible sealing for damp, cracked internal and external walls.",
    description:
      "Structural and shrinkage cracks are routed, injected and sealed with flexible systems, then finished so walls stay dry and paint stops bubbling.",
    highlights: ["Crack injection", "Flexible sealants", "Damp-wall treatment"],
    image: img("wall-seepage"),
  },
  {
    slug: "interior-exterior-waterproofing",
    name: "Interior & Exterior Waterproofing",
    category: "Walls & Structure",
    short: "Complete inside-outside protection for homes, societies and commercial buildings.",
    description:
      "Breathable exterior water-repellent systems combined with interior damp treatment keep the whole building envelope dry in every season.",
    highlights: ["Breathable facade protection", "Interior damp treatment", "Whole-building coverage"],
    image: img("facade"),
  },
  {
    slug: "basement-waterproofing",
    name: "Basement Waterproofing",
    category: "Below Ground",
    short: "Crystalline and injection systems that stop groundwater entering basements.",
    description:
      "Basement walls and floors are treated with crystalline coatings, joint grouting and drainage detailing to resist hydrostatic pressure from surrounding soil water.",
    highlights: ["Crystalline coating", "Joint injection grouting", "Hydrostatic pressure resistant"],
    image: img("basement"),
  },
  {
    slug: "app-membrane-waterproofing",
    name: "APP Membrane Waterproofing",
    category: "Coating Systems",
    short: "Torch-on APP bitumen membrane for podiums, decks and heavy-duty roofs.",
    description:
      "APP modified bitumen sheets are torch-applied with sealed overlaps and parapet upturns, giving a tough, long-life waterproofing layer for large flat areas.",
    highlights: ["Torch-on membrane", "Sealed overlaps", "Podium and deck ready"],
    image: img("roof-terrace"),
  },
  {
    slug: "brick-wall-waterproofing",
    name: "Brick Wall Waterproofing",
    category: "Walls & Structure",
    short: "Salt and efflorescence treatment with water-repellent protection for brick walls.",
    description:
      "We treat saltpeter-affected brickwork, repair damaged plaster and apply penetrating water repellents so facades stop peeling and white deposits do not return.",
    highlights: ["Efflorescence treatment", "Penetrating water repellent", "Plaster repair"],
    image: img("wall-seepage"),
  },
  {
    slug: "cementitious-waterproofing",
    name: "Cementitious Based Waterproofing",
    category: "Coating Systems",
    short: "Polymer-modified cement slurry coatings with strong adhesion to masonry.",
    description:
      "Two-component polymer cement coatings bond directly with concrete and masonry, forming a rigid yet flexible waterproof layer ideal for tanks, bathrooms and foundations.",
    highlights: ["Strong substrate bonding", "Two-component polymer system", "Tanks, bathrooms, foundations"],
    image: img("injection-grouting"),
  },
];

export const SERVICE_CATEGORIES = [
  "All",
  "Roof & Terrace",
  "Wet Areas",
  "Below Ground",
  "Walls & Structure",
  "Tanks & Industrial",
  "Coating Systems",
] as const;
