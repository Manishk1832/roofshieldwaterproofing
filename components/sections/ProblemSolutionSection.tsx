"use client";

import React, { useState, useEffect, useRef } from "react";
import { registerGSAP } from "@/lib/gsap";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import { FiAlertTriangle, FiCheckCircle, FiHelpCircle, FiArrowRight } from "react-icons/fi";
import { PROBLEM_SOLUTION_DATA, ProblemCase } from "@/lib/datas";

export default function ProblemSolutionSection() {
  const [selectedCase, setSelectedCase] = useState<ProblemCase>(PROBLEM_SOLUTION_DATA.cases[0]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".problem-header", {
        opacity: 0,
        y: 25,
        duration: 0.5,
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

  const cases = PROBLEM_SOLUTION_DATA.cases;

  return (
    <section
      id="problem-solution"
      ref={sectionRef}
      className="relative py-28 bg-white border-t border-slate-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="problem-header text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold tracking-widest uppercase">
            <FiAlertTriangle className="text-sm" />
            <span>{PROBLEM_SOLUTION_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {PROBLEM_SOLUTION_DATA.headline}{" "}
            <span className="text-gradient-orange">{PROBLEM_SOLUTION_DATA.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {PROBLEM_SOLUTION_DATA.description}
          </p>
        </div>

        {/* Tab Navigation for Problem Types */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {cases.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedCase(item)}
              className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center gap-2 border cursor-pointer ${
                selectedCase.id === item.id
                  ? "bg-slate-900 text-white border-slate-900 shadow-md"
                  : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
              }`}
            >
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        {/* Interactive Comparison & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-10">
          {/* Left: Interactive Draggable Slider */}
          <div className="lg:col-span-7">
            <BeforeAfterSlider
              key={selectedCase.id}
              beforeImage={selectedCase.beforeImg}
              afterImage={selectedCase.afterImg}
              beforeAlt={selectedCase.beforeAlt}
              afterAlt={selectedCase.afterAlt}
            />
          </div>

          {/* Right: Technical Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-xs uppercase font-bold text-sky-700 tracking-wider">
                  Case Analysis
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  {selectedCase.name}
                </h3>
              </div>

              {/* Symptoms */}
              <div className="space-y-1.5 p-4 rounded-xl bg-rose-50 border border-rose-200">
                <div className="flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-wide">
                  <FiAlertTriangle className="text-sm" />
                  <span>Visible Symptoms</span>
                </div>
                <p className="text-sm text-slate-700">
                  {selectedCase.symptoms}
                </p>
              </div>

              {/* Underlying Root Cause */}
              <div className="space-y-1.5 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 text-sky-800 text-xs font-bold uppercase tracking-wide">
                  <FiHelpCircle className="text-sky-600 text-sm" />
                  <span>Diagnosed Root Cause</span>
                </div>
                <p className="text-sm text-slate-700">
                  {selectedCase.underlyingCause}
                </p>
              </div>

              {/* Engineered Solution */}
              <div className="space-y-1.5 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold uppercase tracking-wide">
                  <FiCheckCircle className="text-sm" />
                  <span>Engineered Treatment</span>
                </div>
                <p className="text-sm text-slate-800 font-medium">
                  {selectedCase.engineeringSolution}
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm shadow-md shadow-brand-orange/20 transition-all text-center"
                >
                  <span>Book Inspection For This Problem</span>
                  <FiArrowRight className="text-sm" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Ethical Diagnostic Principle Callout */}
        <div className="mt-12 p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 text-center max-w-3xl mx-auto">
          <p>
            {PROBLEM_SOLUTION_DATA.principleNote}
          </p>
        </div>
      </div>
    </section>
  );
}
