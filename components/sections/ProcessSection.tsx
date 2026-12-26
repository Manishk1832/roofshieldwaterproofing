"use client";

import React, { useEffect, useRef } from "react";
import { registerGSAP } from "@/lib/gsap";
import { FiArrowRight } from "react-icons/fi";
import { PROCESS_SECTION_DATA } from "@/lib/datas";

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Animate progress bar fill
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { width: "0%" },
          {
            width: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              end: "bottom 85%",
              scrub: 0.8,
            },
          }
        );
      }

      // Stagger animate steps
      gsap.from(".process-step-card", {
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

  const steps = PROCESS_SECTION_DATA.steps;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-28 bg-slate-50 border-t border-slate-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
            <span>{PROCESS_SECTION_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {PROCESS_SECTION_DATA.headline}{" "}
            <span className="text-gradient-electric">{PROCESS_SECTION_DATA.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {PROCESS_SECTION_DATA.description}
          </p>
        </div>

        {/* Desktop Progress Timeline Bar */}
        <div className="hidden lg:block relative mt-20 mb-12">
          {/* Base track */}
          <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-slate-200 rounded-full" />
          {/* Animated active fill */}
          <div
            ref={progressBarRef}
            className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 rounded-full shadow-md shadow-sky-400/30"
          />

          {/* 5 Indicator Points */}
          <div className="relative flex justify-between">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col items-center group cursor-default"
              >
                <div className="w-12 h-12 rounded-full bg-white border-2 border-sky-500 flex items-center justify-center text-sm font-extrabold text-slate-900 shadow-md group-hover:scale-110 group-hover:border-sky-600 transition-all duration-300">
                  {step.number}
                </div>
                <span className="text-xs font-semibold text-slate-700 mt-2 text-center max-w-[120px]">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12 lg:mt-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="process-step-card bg-white p-6 rounded-2xl flex flex-col justify-between border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-300 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-300">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs font-semibold text-sky-700 mt-0.5">
                      {step.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Verified Deliverable
                  </span>
                  <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                    {step.deliverable}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-slate-900">
              {PROCESS_SECTION_DATA.bottomCta.title}
            </h4>
            <p className="text-xs text-slate-600">
              {PROCESS_SECTION_DATA.bottomCta.description}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm shadow-md shadow-brand-orange/20 transition-all shrink-0"
          >
            <span>{PROCESS_SECTION_DATA.bottomCta.buttonText}</span>
            <FiArrowRight className="text-sm" />
          </a>
        </div>
      </div>
    </section>
  );
}
