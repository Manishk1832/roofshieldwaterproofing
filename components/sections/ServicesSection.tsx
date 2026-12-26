"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { registerGSAP } from "@/lib/gsap";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { FaDroplet } from "react-icons/fa6";
import { SERVICES_SECTION_DATA } from "@/lib/datas";

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        opacity: 0,
        y: 25,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: section,
          start: "top 90%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const services = SERVICES_SECTION_DATA.services;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-28 bg-slate-50 border-t border-slate-200/90 overflow-hidden"
    >
      {/* Background architectural grid pattern */}
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
            <FaDroplet className="text-brand-orange text-xs" />
            <span>{SERVICES_SECTION_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {SERVICES_SECTION_DATA.headline}{" "}
            <span className="text-gradient-electric">{SERVICES_SECTION_DATA.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {SERVICES_SECTION_DATA.description}
          </p>
        </div>

        {/* 6 Premium Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card group bg-white rounded-2xl overflow-hidden flex flex-col justify-between border border-slate-200 hover:border-sky-300 transition-all duration-300 hover:shadow-xl"
            >
              <div>
                {/* Visual Asset Container */}
                <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-40" />
                  <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur-md text-sky-800 px-3 py-1 rounded-md border border-slate-200 shadow-xs">
                    {service.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2 space-y-2">
                    {service.highlights.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <FiCheck className="text-emerald-500 shrink-0 mt-0.5 text-xs" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  {service.systemSpecs}
                </span>

                <a
                  href={`#contact`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:text-brand-orange-hover transition-colors group-hover:translate-x-1 duration-200"
                >
                  <span>Request Inspection</span>
                  <FiArrowUpRight className="text-sm" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Solution Callout */}
        <div className="mt-14 text-center p-6 rounded-2xl bg-white border border-slate-200 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="text-base font-bold text-slate-900">
              {SERVICES_SECTION_DATA.consultationBox.title}
            </h4>
            <p className="text-xs text-slate-600">
              {SERVICES_SECTION_DATA.consultationBox.description}
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all shrink-0 shadow-sm"
          >
            {SERVICES_SECTION_DATA.consultationBox.buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}
