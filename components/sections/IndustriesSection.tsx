"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { registerGSAP } from "@/lib/gsap";
import { FiCheckCircle, FiShield } from "react-icons/fi";
import { INDUSTRIES_SECTION_DATA } from "@/lib/datas";

// Dynamically import Three.js 3D Scene with SSR false for optimal performance
const WaterShieldScene = dynamic(
  () => import("@/components/3d/WaterShieldScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] sm:h-[480px] rounded-2xl glass-panel border border-slate-800 flex items-center justify-center text-xs text-slate-400">
        Loading 3D Shield Simulation...
      </div>
    ),
  }
);

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".industry-card", {
        opacity: 0,
        x: -20,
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

  const industries = INDUSTRIES_SECTION_DATA.industries;

  return (
    <section
      id="industries"
      ref={sectionRef}
      className="relative py-28 bg-white border-t border-slate-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
            <FiShield className="text-brand-orange text-sm" />
            <span>{INDUSTRIES_SECTION_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {INDUSTRIES_SECTION_DATA.headline}{" "}
            <span className="text-gradient-electric">{INDUSTRIES_SECTION_DATA.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {INDUSTRIES_SECTION_DATA.description}
          </p>
        </div>

        {/* 3D Visual Experience + Industry Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-16">
          {/* Left: Three.js Interactive 3D Water Shield Visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="p-1 rounded-2xl bg-gradient-to-br from-sky-500/20 via-slate-100 to-orange-500/20 shadow-md">
              <WaterShieldScene />
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2 shadow-xs">
              <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{INDUSTRIES_SECTION_DATA.callout.title}</span>
              </p>
              <p className="text-slate-600 leading-relaxed">
                {INDUSTRIES_SECTION_DATA.callout.description}
              </p>
            </div>
          </div>

          {/* Right: 5 Industry Cards */}
          <div className="lg:col-span-7 space-y-4">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.title}
                  className="industry-card bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-300 transition-all flex flex-col sm:flex-row gap-5 items-start justify-between"
                >
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="space-y-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {ind.title}
                        </h3>
                        <p className="text-xs font-semibold text-sky-700">
                          {ind.category}
                        </p>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {ind.description}
                      </p>

                      <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {ind.scope.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-1.5 text-[11px] text-slate-600"
                          >
                            <FiCheckCircle className="text-emerald-500 shrink-0 text-xs" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="self-end sm:self-center px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold shrink-0 transition-colors shadow-xs"
                  >
                    Discuss Scope
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
