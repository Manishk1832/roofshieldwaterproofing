"use client";

import React, { useEffect, useRef } from "react";
import { registerGSAP } from "@/lib/gsap";
import { FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { TRUST_SECTION_DATA } from "@/lib/datas";

export default function TrustSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".trust-header", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: section,
          start: "top 95%",
          once: true,
        },
      });

      gsap.from(".trust-card", {
        opacity: 0,
        y: 25,
        duration: 0.5,
        stagger: 0.08,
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

  const proofPillars = TRUST_SECTION_DATA.proofPillars;

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-white border-t border-slate-200/90 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="trust-header text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
            <span>{TRUST_SECTION_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {TRUST_SECTION_DATA.headline}{" "}
            <span className="text-gradient-electric">{TRUST_SECTION_DATA.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {TRUST_SECTION_DATA.description}
          </p>
        </div>

        {/* 4 Proof Points / Pillars Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {proofPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="trust-card glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between border border-slate-200/80 shadow-xs hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                      {pillar.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-sm font-semibold text-sky-700 mt-1">
                      {pillar.headline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500">
                  <FiCheckCircle className="text-emerald-500 shrink-0 text-sm" />
                  <span>Site-specific methodology</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Data Transparency Note */}
        <div className="mt-12 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <FiAlertCircle className="text-brand-orange text-base shrink-0" />
            <span>
              <strong>Professional Standard:</strong> {TRUST_SECTION_DATA.transparencyNote}
            </span>
          </div>
          <a
            href="#contact"
            className="text-sky-600 hover:text-sky-800 font-semibold underline underline-offset-4 shrink-0 transition-colors"
          >
            {TRUST_SECTION_DATA.transparencyLinkText}
          </a>
        </div>
      </div>
    </section>
  );
}
