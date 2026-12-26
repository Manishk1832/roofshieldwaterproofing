"use client";

import React, { useEffect, useRef } from "react";
import { registerGSAP } from "@/lib/gsap";
import { FiCheck } from "react-icons/fi";
import { WHY_CHOOSE_US_DATA, COMPANY_INFO } from "@/lib/datas";

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".why-card", {
        opacity: 0,
        y: 25,
        duration: 0.45,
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

  const differentiators = WHY_CHOOSE_US_DATA.differentiators;

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-28 bg-white border-t border-slate-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold tracking-widest uppercase">
            <span>{WHY_CHOOSE_US_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {WHY_CHOOSE_US_DATA.headline}{" "}
            <span className="text-gradient-electric">{WHY_CHOOSE_US_DATA.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {WHY_CHOOSE_US_DATA.description}
          </p>
        </div>

        {/* 6 Key Differentiators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {differentiators.map((diff) => {
            const Icon = diff.icon;
            return (
              <div
                key={diff.title}
                className="why-card bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {diff.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-orange mt-1">
                      {diff.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {diff.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200 flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                  <FiCheck className="text-emerald-500 shrink-0 text-sm" />
                  <span>{diff.proof}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Realistic Warranty Statement */}
        <div className="mt-14 p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-slate-900">
              {WHY_CHOOSE_US_DATA.warrantyCard.title}
            </h4>
            <p className="text-xs text-slate-600 max-w-2xl">
              {WHY_CHOOSE_US_DATA.warrantyCard.description}
            </p>
          </div>

          <a
            href={COMPANY_INFO.phoneTel}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all shrink-0 shadow-sm"
          >
            {WHY_CHOOSE_US_DATA.warrantyCard.buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}
