"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { ALL_SERVICES, SERVICE_CATEGORIES } from "@/lib/services-data";

/** Homepage catalogue: every RoofShield service, filterable by category. */
export default function AllServices() {
  const [category, setCategory] = useState<(typeof SERVICE_CATEGORIES)[number]>("All");
  const visible = category === "All" ? ALL_SERVICES : ALL_SERVICES.filter((s) => s.category === category);

  return (
    <section id="all-services" className="section-pad bg-white">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700"><span className="h-px w-8 bg-brand-orange" /> All services</p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[44px]">
              Waterproofing for every part of your building
            </h2>
            <p className="mt-4 text-pretty text-[15.5px] leading-relaxed text-slate-600 sm:text-base">
              From terrace and bathroom to basement, lift pit and water tanks — {ALL_SERVICES.length} specialised
              systems, diagnosed first and covered by a verifiable warranty.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-[14px] font-bold text-navy-900 transition hover:border-brand-orange hover:text-brand-orange"
          >
            View all services <FiArrowRight />
          </Link>
        </div>

        <div className="mt-9 flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
                category === cat
                  ? "bg-navy-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {visible.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                  {service.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[17px] font-extrabold text-navy-900">{service.name}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{service.short}</p>
                <ul className="mt-4 space-y-1.5">
                  {service.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[13px] font-medium text-slate-700">
                      <FiCheck className="mt-0.5 shrink-0 text-brand-orange" /> {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 pt-1 text-[13.5px] font-bold text-electric-600 transition hover:text-brand-orange"
                >
                  View service <FiArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
