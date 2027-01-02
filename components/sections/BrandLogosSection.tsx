"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiShield, FiCheckCircle } from "react-icons/fi";
import {
  PARTNER_BRANDS,
  BRAND_SLIDES,
  BRAND_SECTION_CONFIG,
  BRAND_TRUST_METRICS,
  type BrandItem,
} from "@/lib/data";

export default function BrandLogosSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalSlides = BRAND_SLIDES.length;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Automatic scroll interval driven by config in data page
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, BRAND_SECTION_CONFIG.autoScrollIntervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  const currentSlideConfig = BRAND_SLIDES[currentSlide] || BRAND_SLIDES[0];
  const activeBrands: BrandItem[] = currentSlideConfig.brandIds
    .map((id) => PARTNER_BRANDS.find((brand) => brand.id === id))
    .filter((brand): brand is BrandItem => Boolean(brand));

  return (
    <section className="relative py-20 bg-slate-50 border-t border-b border-slate-200/90 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Section Header (Driven by data page) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase shadow-xs">
            <FiShield className="text-brand-orange text-sm shrink-0" />
            <span>{BRAND_SECTION_CONFIG.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {BRAND_SECTION_CONFIG.headline}{" "}
            <span className="text-gradient-electric">{BRAND_SECTION_CONFIG.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {BRAND_SECTION_CONFIG.description}
          </p>
        </div>

        {/* Showcase Container (Matching Reference Image Layout with Auto-Scroll & Pagination Dots) */}
        <div
          className="brand-logo-panel relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-6 sm:p-10 border border-slate-200 transition-all duration-300"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Status Indicator */}
          <div className="absolute top-3 right-4 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                isPaused ? "bg-amber-400" : "bg-emerald-500 animate-pulse"
              }`}
            />
            <span>{isPaused ? "Paused on hover" : "Auto-scrolling"}</span>
          </div>

          {/* Left / Right Nav Arrows */}
          <button
            onClick={prevSlide}
            aria-label="Previous brand slide"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 items-center justify-center text-slate-700 shadow-sm transition-transform hover:scale-110 active:scale-95 z-20 cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next brand slide"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 items-center justify-center text-slate-700 shadow-sm transition-transform hover:scale-110 active:scale-95 z-20 cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>

          {/* Logos Row with Smooth Transition */}
          <div className="overflow-hidden py-3">
            <div
              key={currentSlide}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 items-center justify-items-center transition-all duration-700 ease-out transform"
            >
              {activeBrands.map((brand) => (
                <div
                  key={brand.id}
                  className="w-full flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl hover:bg-slate-50 transition-all duration-300 group cursor-pointer"
                  title={`${brand.name} - ${brand.category} (${brand.warrantyYears})`}
                >
                  <div className="relative w-full h-16 sm:h-20 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={brand.svgPath}
                      alt={`${brand.name} logo`}
                      width={brand.aspectWidth}
                      height={brand.aspectHeight}
                      className="max-h-full max-w-full object-contain filter drop-shadow-xs"
                      priority
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600 mt-2 text-center group-hover:text-electric-600 transition-colors">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots (Matching Exactly The Reference Image) */}
          <div className="flex items-center justify-center gap-2.5 mt-6 pt-4 border-t border-slate-100">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to brand slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentSlide === idx
                    ? "w-7 h-2.5 bg-[#002D62]"
                    : "w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Continuous Seamless Infinite Marquee Auto-Scroll Ticker */}
        <div className="pt-2 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider px-2">
            <span>Continuous Infinite Scroll Stream</span>
            <span className="text-electric-600 font-bold">All {PARTNER_BRANDS.length} Certified Brands</span>
          </div>

          <div className="brand-logo-panel relative overflow-hidden marquee-mask py-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="animate-marquee-scroll flex items-center gap-8 sm:gap-12">
              {PARTNER_BRANDS.concat(PARTNER_BRANDS).map((brand, i) => (
                <div
                  key={`${brand.id}-marquee-${i}`}
                  className="flex items-center justify-center shrink-0 px-5 py-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/60 shadow-xs transition-transform duration-200 hover:scale-105 cursor-pointer"
                  title={`${brand.name} - ${brand.highlightText}`}
                >
                  <div className="relative w-28 sm:w-36 h-10 flex items-center justify-center">
                    <Image
                      src={brand.svgPath}
                      alt={`${brand.name} logo`}
                      width={brand.aspectWidth}
                      height={brand.aspectHeight}
                      className="max-h-8 max-w-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges (Imported from data page) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {BRAND_TRUST_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-xs text-xs text-slate-700"
            >
              <FiCheckCircle className="text-emerald-500 text-xl shrink-0" />
              <div>
                <p className="font-bold text-slate-900">{metric.title}</p>
                <p className="text-slate-500 text-[11px] mt-0.5">{metric.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
