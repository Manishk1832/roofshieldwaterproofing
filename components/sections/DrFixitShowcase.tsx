"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiCheck } from "react-icons/fi";

type Category = "All" | "Roof & Terrace" | "Bathroom & Wet Areas" | "Walls & Dampness" | "Repair & Grouting" | "Membranes & Tanks";

interface Product {
  name: string;
  category: Exclude<Category, "All">;
  use: string;
  detail: string;
  image: string;
  badge?: string;
}

/** Dr. Fixit (Pidilite) systems RoofShield applies — own descriptions, site photos. */
const PRODUCTS: Product[] = [
  { name: "Dr. Fixit Roofseal Classic", category: "Roof & Terrace", use: "Terrace & roof coating", detail: "Elastomeric roof coating for brickbat coba, screed and tiled terraces, applied in multiple coats.", image: "/images/products/dr-fixit/roofseal-classic.jpg", badge: "Popular" },
  { name: "Dr. Fixit Roofseal Ultra", category: "Roof & Terrace", use: "High-traffic terraces", detail: "PU-hybrid roof system for terraces that see regular foot traffic and ponding water.", image: "/images/products/dr-fixit/roofseal-ultra.jpg" },
  { name: "Dr. Fixit Newcoat", category: "Roof & Terrace", use: "Reinforced roof membrane", detail: "Heavy-duty reinforced liquid membrane for new and repair roof waterproofing.", image: "/images/products/dr-fixit/newcoat.jpg" },
  { name: "Dr. Fixit Newcoat Ezee", category: "Roof & Terrace", use: "Roof repair coating", detail: "Easy-apply repair coating for leaking roofs and terraces without breaking tiles.", image: "/images/products/dr-fixit/newcoat-ezee.jpg" },
  { name: "Dr. Fixit Cool Roof Coating", category: "Roof & Terrace", use: "Heat-reflective roof", detail: "Reflective coating that waterproofs the roof and cuts heat entering top-floor rooms.", image: "/images/products/dr-fixit/cool-roof-coating.jpg" },
  { name: "Dr. Fixit Bathseal Select", category: "Bathroom & Wet Areas", use: "Bathroom under-tile membrane", detail: "Ready-to-use liquid membrane for bathroom floors and walls before tiling.", image: "/images/products/dr-fixit/bathseal-select.jpg", badge: "Popular" },
  { name: "Dr. Fixit Pidifin 2K", category: "Bathroom & Wet Areas", use: "Wet areas & water tanks", detail: "Two-component elastomeric coating for bathrooms, balconies and potable water tanks.", image: "/images/products/dr-fixit/pidifin-2k.jpg" },
  { name: "Dr. Fixit Fastflex", category: "Bathroom & Wet Areas", use: "Flexible cementitious coating", detail: "Polymer-modified flexible membrane for wet areas, balconies and water bodies.", image: "/images/products/dr-fixit/fastflex.jpg" },
  { name: "Dr. Fixit Raincoat Classic", category: "Walls & Dampness", use: "External wall coating", detail: "Elastomeric exterior wall system that stops rain seepage through plaster cracks.", image: "/images/products/dr-fixit/raincoat-classic.jpg" },
  { name: "Dr. Fixit Raincoat Select", category: "Walls & Dampness", use: "Premium wall protection", detail: "High-performance exterior waterproof coating with long-lasting colour and crack bridging.", image: "/images/products/dr-fixit/raincoat-select.jpg" },
  { name: "Dr. Fixit Dampguard Classic", category: "Walls & Dampness", use: "Internal damp walls (seelan)", detail: "Epoxy damp-proof coating applied from inside on seelan-affected walls before putty and paint.", image: "/images/products/dr-fixit/dampguard-classic.jpg", badge: "For seelan" },
  { name: "Dr. Fixit Primeseal", category: "Walls & Dampness", use: "Wall primer system", detail: "High-opacity primer base for exterior wall waterproof coating systems.", image: "/images/products/dr-fixit/primeseal.jpg" },
  { name: "Dr. Fixit Crack-X Paste", category: "Repair & Grouting", use: "Plaster crack filler", detail: "Ready-mixed filler for plaster cracks up to 10 mm, filled in a single pass.", image: "/images/products/dr-fixit/crack-x-paste.jpg" },
  { name: "Dr. Fixit Pidicrete URP", category: "Repair & Grouting", use: "Bonding & repair latex", detail: "SBR latex for bonding, repair mortar and waterproof plaster at junctions.", image: "/images/products/dr-fixit/pidicrete-urp.jpg" },
  { name: "Dr. Fixit Pidiproof LW+", category: "Repair & Grouting", use: "Integral waterproofing", detail: "Liquid admixture mixed in concrete and plaster to make the structure itself water-resistant.", image: "/images/products/dr-fixit/pidiproof-lw-plus.jpg" },
  { name: "Dr. Fixit PU Injection Grout", category: "Repair & Grouting", use: "Live leak injection", detail: "Polyurethane injection system that seals active leakage through cracks and joints.", image: "/images/products/dr-fixit/pu-injection-grout.jpg", badge: "Live leaks" },
  { name: "Dr. Fixit Torchshield", category: "Membranes & Tanks", use: "APP membrane waterproofing", detail: "Torch-applied APP membrane for terraces, basements and large podium areas.", image: "/images/products/dr-fixit/torchshield.jpg" },
  { name: "Dr. Fixit Samshield", category: "Membranes & Tanks", use: "Self-adhesive membrane", detail: "Self-adhesive waterproofing membrane for basements, retaining walls and wet areas.", image: "/images/products/dr-fixit/samshield.jpg" },
  { name: "Dr. Fixit Tankpro", category: "Membranes & Tanks", use: "Water tank coating", detail: "Protective coating system for overhead and underground RCC water tanks.", image: "/images/products/dr-fixit/tankpro.jpg" },
  { name: "Dr. Fixit Polyplus CP", category: "Membranes & Tanks", use: "Crystalline waterproofing", detail: "Crystalline treatment that waterproofs concrete from within for basements and tanks.", image: "/images/products/dr-fixit/polyplus-cp.jpg" },
];

const CATEGORIES: Category[] = ["All", "Roof & Terrace", "Bathroom & Wet Areas", "Walls & Dampness", "Repair & Grouting", "Membranes & Tanks"];

/** Dr. Fixit product showcase with category filter. */
export default function DrFixitShowcase() {
  const [active, setActive] = useState<Category>("All");
  const visible = active === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <section id="dr-fixit-products" className="section-pad bg-white">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
              <span className="h-px w-8 bg-brand-orange" /> Dr. Fixit by Pidilite
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[44px]">
              Dr. Fixit products we <span className="text-brand-orange">apply</span>
            </h2>
            <p className="mt-4 text-pretty text-[15.5px] leading-relaxed text-slate-600 sm:text-base">
              Genuine Dr. Fixit systems selected after inspection — the right product for your terrace,
              bathroom, walls, basement or tank, applied by trained applicators with verifiable warranty.
            </p>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-[14px] font-bold text-white transition hover:bg-brand-orange-hover">
            Which product for my home? <FiArrowRight />
          </a>
        </div>

        <div className="mt-9 flex flex-wrap gap-2.5" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active === category}
              onClick={() => setActive(category)}
              className={`rounded-full px-5 py-2.5 text-[13.5px] font-bold transition ${
                active === category
                  ? "bg-navy-900 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-brand-orange hover:text-brand-orange"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {visible.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
            >
              <div className="relative h-52 overflow-hidden bg-white">
                <Image
                  src={product.image}
                  alt={`${product.name} product pack`} 
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-3 transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-navy-900">
                  Dr. Fixit
                </span>
                {product.badge && (
                  <span className="absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-[11px] font-extrabold text-white">
                    {product.badge}
                  </span>
                )}
                <span className="absolute bottom-3 left-4 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-electric-300">
                  {product.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[16.5px] font-extrabold text-navy-900">{product.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-[13px] font-bold text-brand-orange">
                  <FiCheck /> {product.use}
                </p>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-slate-600">{product.detail}</p>
                <a href="#contact" className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-electric-600 transition hover:text-brand-orange">
                  Get free inspection <FiArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-[13px] leading-relaxed text-slate-500">
          Dr. Fixit is a brand of Pidilite Industries. Product selection depends on site inspection, substrate
          condition and manufacturer specifications. RoofShield is an applicator and service provider.
        </p>
      </div>
    </section>
  );
}
