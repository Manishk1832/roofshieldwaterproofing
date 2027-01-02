/** SEO content for individual service pages: problem signs + FAQs. */
export interface ServiceSeo { signs: string[]; faqs: { question: string; answer: string }[] }
export const SERVICE_SEO: Record<string, ServiceSeo> = {
  "terrace-waterproofing": {
    signs: ["Water ponding on terrace for days after rain", "Damp patches and peeling paint on top-floor ceilings", "Cracks along parapet, joints and drain outlets", "Bubbling or flaking of old terrace coating"],
    faqs: [
      { question: "How long does terrace waterproofing last in Delhi NCR?", answer: "A correctly applied elastomeric terrace system typically lasts 7-10 years with basic maintenance, and RoofShield covers it with a verifiable written warranty." },
      { question: "Can terrace waterproofing be done without removing tiles?", answer: "In many cases yes \u2014 we can apply a system over existing tiles after joint treatment. If tiles are hollow or the slope is wrong, we recommend removing them for a permanent result." },
      { question: "How is terrace waterproofing tested?", answer: "We flood the terrace and hold water for 48 hours (ponding test). Only after zero leakage is confirmed do we hand over the warranty certificate." },
    ],
  },
  "bathroom-waterproofing": {
    signs: ["Damp wall outside the bathroom, near skirting level", "Ceiling leakage in the room below the bathroom", "Loose, hollow-sounding bathroom floor tiles", "Musty smell and fungus on adjoining walls"],
    faqs: [
      { question: "Does bathroom waterproofing need tile removal?", answer: "For a permanent fix, yes \u2014 the membrane must go under the tiles. Surface sealants over tiles only hide the problem for a few months." },
      { question: "How many days does bathroom waterproofing take?", answer: "Usually 4-6 days including tile removal, membrane application, curing, re-tiling and testing." },
      { question: "Will bathroom waterproofing stop ceiling leakage below?", answer: "Yes, when the source is the bathroom floor or drain. We first confirm the source during inspection so you do not pay for the wrong repair." },
    ],
  },
  "balcony-waterproofing": {
    signs: ["Water stains running down the facade below the balcony", "Damp patches on the wall shared with the balcony", "Cracked balcony floor joints and skirting", "Rust marks around railing base plates"],
    faqs: [
      { question: "Why does my balcony leak into the room below?", answer: "Balcony floors usually have no waterproofing under tiles and poor slope, so rainwater enters joints and travels through the slab." },
      { question: "Can balcony waterproofing be done from above only?", answer: "Yes, the complete system is applied from the balcony side \u2014 no work is needed in the flat below." },
    ],
  },
  "kitchen-waterproofing": {
    signs: ["Dampness under the kitchen sink cabinet", "Ceiling stains below the kitchen area", "Swollen wooden skirting near the floor", "Water seeping around floor drain during washing"],
    faqs: [
      { question: "Is kitchen waterproofing really necessary?", answer: "Kitchens see daily water around sinks and drains. Without an under-tile barrier, that water slowly damages the slab and ceiling below." },
      { question: "Can it be combined with bathroom waterproofing?", answer: "Yes, doing kitchen and bathroom together in one visit reduces cost and downtime." },
    ],
  },
  "lift-pit-waterproofing": {
    signs: ["Standing water in the lift pit after rain", "Wet pit walls even in dry season", "Rust on lift equipment and guide rails", "Foul smell and mosquito breeding in the pit"],
    faqs: [
      { question: "Why does water keep coming into our lift pit?", answer: "Lift pits are below ground level, so groundwater pressure pushes water through construction joints and tie holes." },
      { question: "How do you waterproof a lift pit with active leakage?", answer: "We inject PU grout at joints to stop flowing water first, then apply negative-side crystalline coating for long-term protection." },
    ],
  },
  "injection-grouting": {
    signs: ["Active dripping from basement or parking ceiling", "Wet cracks that keep growing after painting", "Leakage at construction and expansion joints", "Honeycombed concrete with water seeping through"],
    faqs: [
      { question: "What is PU injection grouting?", answer: "Liquid polyurethane resin is injected under high pressure into cracks. It reacts with water, expands into foam and seals the crack from inside the concrete." },
      { question: "Is injection grouting a permanent repair?", answer: "Yes, the cured PU foam remains flexible and moves with the structure, unlike surface patches that crack again." },
      { question: "Do you need to break the wall for grouting?", answer: "No demolition is needed \u2014 small packers are drilled along the crack and removed after injection." },
    ],
  },
  "pu-acrylic-waterproofing": {
    signs: ["Hairline cracks appearing across the roof surface", "Old coating peeling under harsh summer sun", "Terrace too hot and rooms below overheating", "Water seepage only during heavy monsoon spells"],
    faqs: [
      { question: "What is the difference between PU and acrylic coating?", answer: "PU-acrylic hybrids combine polyurethane flexibility with acrylic UV resistance, so the coating bridges cracks and survives exposed sunlight longer." },
      { question: "Where is PU acrylic waterproofing best used?", answer: "Exposed roofs, terraces and podiums where the coating faces direct sun and temperature movement." },
    ],
  },
  "heat-reflective-coating": {
    signs: ["Top-floor rooms unbearably hot in summer", "AC running longer but rooms not cooling", "Roof surface too hot to walk on barefoot", "High electricity bills from May to July"],
    faqs: [
      { question: "How much temperature difference does heat reflective coating make?", answer: "Roof surface temperature can drop significantly, and top-floor rooms typically feel 3-5\u00b0C cooler depending on slab thickness and ventilation." },
      { question: "Does heat reflective coating also waterproof?", answer: "We apply it over a waterproofing system, so you get leakage protection and heat reflection in one build-up." },
    ],
  },
  "stp-tank-waterproofing": {
    signs: ["STP tank walls corroding and crumbling", "Leakage from treatment chambers into soil", "Strong sewage gas smell near the plant", "Exposed, rusting reinforcement in tank walls"],
    faqs: [
      { question: "Which coating is used for STP tanks?", answer: "Chemical-resistant epoxy or polyurethane linings that withstand sewage gases, acids and constant immersion." },
      { question: "How long must the STP be shut for waterproofing?", answer: "Most tanks need 5-8 days including cleaning, repair, coating and curing. We plan the sequence chamber by chamber to reduce downtime." },
    ],
  },
  "water-tank-waterproofing": {
    signs: ["Water level dropping without usage", "Damp patches on walls around the tank", "Green algae and contamination inside the tank", "Cracks at tank corners and pipe entries"],
    faqs: [
      { question: "Is the coating safe for drinking water?", answer: "Yes, we use non-toxic cementitious systems approved for potable water contact." },
      { question: "How often should a water tank be waterproofed?", answer: "Inspect every 3-4 years; recoating is typically needed every 7-10 years depending on water quality and tank condition." },
    ],
  },
  "foundation-waterproofing": {
    signs: ["Paint peeling near floor level on ground-floor walls", "White salt deposits (efflorescence) on walls", "Damp skirting and swollen wooden flooring", "Musty smell in ground-floor rooms"],
    faqs: [
      { question: "What causes rising damp in ground-floor walls?", answer: "Ground moisture climbs through foundation masonry by capillary action when there is no effective damp-proof course." },
      { question: "Can foundation waterproofing be done in an occupied house?", answer: "Yes, plinth-level treatment and chemical DPC injection are done from outside with minimal disturbance inside." },
    ],
  },
  "wall-crack-waterproofing": {
    signs: ["Diagonal cracks near doors and windows", "Rainwater entering through external wall cracks", "Bubbling paint and damp patches after monsoon", "Cracks reopening every season after filling"],
    faqs: [
      { question: "Are wall cracks dangerous?", answer: "Hairline shrinkage cracks are common, but widening or diagonal cracks need inspection. We assess the crack before sealing it." },
      { question: "Why do cracks come back after normal filling?", answer: "Rigid fillers cannot move with the wall. Flexible injection and sealant systems absorb movement, so the repair lasts." },
    ],
  },
  "interior-exterior-waterproofing": {
    signs: ["Damp walls on both inside and outside faces", "Facade paint fading and peeling within a year", "Rain stains below windows and chajjas", "Fungus growth in room corners during monsoon"],
    faqs: [
      { question: "What is included in interior and exterior waterproofing?", answer: "Exterior breathable water-repellent treatment plus interior damp-proof treatment, so the wall is protected from both directions." },
      { question: "Is exterior waterproofing paint enough?", answer: "Paint alone is not waterproofing. The wall needs crack treatment and a proper membrane or repellent system under the finish." },
    ],
  },
  "basement-waterproofing": {
    signs: ["Water seeping through basement walls in monsoon", "Wet floor joints and puddles in parking", "Damp smell and fungus on stored items", "White deposits and peeling on basement walls"],
    faqs: [
      { question: "Can a leaking basement be waterproofed from inside?", answer: "Yes, negative-side crystalline coatings and injection grouting are designed exactly for basements where outside excavation is not possible." },
      { question: "How long does basement waterproofing last?", answer: "A combined injection plus crystalline system typically performs for 10+ years with warranty support." },
    ],
  },
  "app-membrane-waterproofing": {
    signs: ["Large podium or deck leaking at multiple points", "Old membrane blistering and tearing at joints", "Water entry around expansion joints", "Terrace with heavy foot or vehicle traffic"],
    faqs: [
      { question: "What is APP membrane waterproofing?", answer: "APP is a modified bitumen sheet torch-applied to the surface, forming a thick, tough waterproof layer with sealed overlaps." },
      { question: "APP membrane or liquid coating \u2014 which is better?", answer: "APP suits large flat decks and podiums; liquid coatings suit complex shapes and terraces with many outlets. We recommend after inspecting your surface." },
    ],
  },
  "brick-wall-waterproofing": {
    signs: ["White salt (shora) spreading on brick walls", "Plaster falling off in patches", "Facade looking patchy after every monsoon", "Damp inside rooms sharing the external wall"],
    faqs: [
      { question: "What is shora or efflorescence on walls?", answer: "Salts carried by moisture crystallise on the surface, pushing plaster and paint off. The moisture source must be cut, not just cleaned." },
      { question: "How do you treat salt-affected brick walls?", answer: "We remove damaged plaster, treat the brickwork, re-plaster with waterproof mortar and apply a penetrating water repellent." },
    ],
  },
  "cementitious-waterproofing": {
    signs: ["Leakage in water-retaining structures", "Bathroom and balcony seepage under tiles", "Foundation dampness at plinth level", "Coating debonding from smooth concrete"],
    faqs: [
      { question: "What is cementitious waterproofing?", answer: "A polymer-modified cement slurry that bonds with concrete and masonry to form a waterproof layer \u2014 ideal where strong adhesion matters." },
      { question: "Where is cementitious waterproofing used most?", answer: "Water tanks, bathrooms, foundations and basements, usually as part of a multi-layer system." },
    ],
  },
};
