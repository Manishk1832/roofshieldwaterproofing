"use client";

import React, { useState, useEffect, useRef } from "react";
import { registerGSAP } from "@/lib/gsap";
import {
  FiChevronDown,
  FiExternalLink,
  FiHelpCircle,
  FiShield,
} from "react-icons/fi";
import { FaStar, FaMessage } from "react-icons/fa6";
import { REVIEWS_FAQ_DATA, COMPANY_INFO } from "@/lib/datas";

export default function ReviewsFaqSection() {
  const [openFaq, setOpenFaq] = useState<string | null>("faq-1");
  const sectionRef = useRef<HTMLDivElement>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".faq-accordion-item", {
        opacity: 0,
        y: 20,
        duration: 0.45,
        stagger: 0.05,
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

  const reviews = REVIEWS_FAQ_DATA.reviews;
  const faqs = REVIEWS_FAQ_DATA.faqs;

  return (
    <section
      id="faqs"
      ref={sectionRef}
      className="relative py-28 bg-slate-50 border-t border-slate-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SUBSECTION 1: Verified Customer Reviews (Ethical Placeholder) */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
              <FaMessage className="text-brand-orange text-xs" />
              <span>{reviews.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {reviews.headline}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {reviews.description}
            </p>
          </div>

          {/* Genuine Review Placeholder & Google Business Integration Box */}
          <div className="max-w-4xl mx-auto mt-10 p-8 rounded-2xl bg-white border border-slate-200 shadow-sm text-center space-y-6">
            <div className="flex items-center justify-center gap-1.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-xl" />
              ))}
            </div>

            <div className="space-y-2 max-w-xl mx-auto">
              <h3 className="text-xl font-bold text-slate-900">
                {reviews.boxTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {reviews.boxDescription}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={reviews.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm border border-slate-300 transition-all shadow-xs"
              >
                <span>{reviews.googleCta}</span>
                <FiExternalLink className="text-sky-600 text-sm" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-xs sm:text-sm shadow-md shadow-brand-orange/20 transition-all"
              >
                <span>{reviews.referencesCta}</span>
              </a>
            </div>

            <div className="pt-2 text-[11px] text-slate-500 flex items-center justify-center gap-2">
              <FiShield className="text-emerald-500 text-sm" />
              <span>{reviews.complianceNote}</span>
            </div>
          </div>
        </div>

        {/* SUBSECTION 2: Frequently Asked Questions */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
              <FiHelpCircle className="text-brand-orange text-xs" />
              <span>{faqs.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {faqs.headline}
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {faqs.description}
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.items.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="faq-accordion-item rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-sky-100 text-sky-700" : ""
                      }`}
                    >
                      <FiChevronDown className="text-sm" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Still have questions banner */}
          <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-center space-y-3">
            <h4 className="text-base font-bold text-slate-900">
              {faqs.bannerTitle}
            </h4>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              {faqs.bannerDescription}
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <a
                href={COMPANY_INFO.phoneTel}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-300 transition-all shadow-xs"
              >
                Call {COMPANY_INFO.phone}
              </a>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-sm transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
