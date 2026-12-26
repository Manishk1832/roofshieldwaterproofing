"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { registerGSAP } from "@/lib/gsap";
import {
  FiMapPin,
  FiCheckCircle,
  FiClock,
  FiPhoneCall,
  FiArrowRight,
  FiShield,
  FiNavigation,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { MAP_SECTION_DATA, COMPANY_INFO, MapLocationItem } from "@/lib/datas";

interface GoogleMapSectionProps {
  initialLocationId?: "noida" | "gurugram" | "ghaziabad" | "delhi";
}

export default function GoogleMapSection({
  initialLocationId = "noida",
}: GoogleMapSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>(initialLocationId);

  const locations = MAP_SECTION_DATA.locations;
  const activeLocation: MapLocationItem =
    locations.find((l) => l.id === selectedId) || locations[0];

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".map-header", {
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

      gsap.from(".map-content-box", {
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

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeLocation.query
  )}&t=&z=${activeLocation.zoom}&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="locations-map"
      ref={sectionRef}
      className="relative py-24 bg-white border-t border-b border-slate-200/90 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="map-header text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
            <FiMapPin className="text-brand-orange text-sm" />
            <span>{MAP_SECTION_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {MAP_SECTION_DATA.headline}{" "}
            <span className="text-gradient-electric">
              {MAP_SECTION_DATA.headlineHighlight}
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {MAP_SECTION_DATA.description}
          </p>

          {/* Quick Metrics */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 pt-2">
            {MAP_SECTION_DATA.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 text-xs text-slate-700 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <strong className="text-slate-900 font-semibold">{stat.label}:</strong>
                <span className="text-sky-700 font-medium">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Location Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
          {locations.map((loc) => {
            const isSelected = loc.id === activeLocation.id;
            return (
              <button
                key={loc.id}
                onClick={() => setSelectedId(loc.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-300 border cursor-pointer ${
                  isSelected
                    ? "bg-brand-orange text-white border-brand-orange shadow-md shadow-brand-orange/20 scale-[1.02]"
                    : "bg-slate-100 text-slate-700 border-slate-200 hover:text-slate-900 hover:bg-slate-200/70"
                }`}
              >
                <FiMapPin
                  className={`text-sm ${
                    isSelected ? "text-white" : "text-brand-orange"
                  }`}
                />
                <span>{loc.city}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                    isSelected
                      ? "bg-black/20 text-white"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  Active Hub
                </span>
              </button>
            );
          })}
        </div>

        {/* Google Map & City Details Box */}
        <div className="map-content-box grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left / Upper: Interactive Embedded Google Map */}
          <div className="lg:col-span-7 xl:col-span-8 relative min-h-[380px] sm:min-h-[440px] lg:min-h-[520px] rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl">
            {/* Live Map Iframe */}
            <iframe
              key={activeLocation.id}
              title={`RoofShield Waterproofing Services Google Map - ${activeLocation.city}`}
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "100%" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full object-cover transition-all duration-700"
            />

            {/* Overlaid Corner Tag */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <FiNavigation className="text-sky-600 text-sm" />
              <span className="font-bold">Google Map: {activeLocation.city}</span>
            </div>

            {/* Response Time Badge */}
            <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-200 text-[11px] text-slate-700 shadow-md">
              <FiClock className="text-brand-orange text-xs" />
              <span>{activeLocation.responseTime}</span>
            </div>

            {/* Direct Open in Google Maps */}
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                activeLocation.query
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 bg-white/95 hover:bg-slate-100 text-slate-800 text-[11px] font-semibold px-3 py-1.5 rounded-xl border border-slate-300 transition-colors shadow-md"
            >
              <span>Enlarge Map</span>
              <FiArrowRight className="text-xs" />
            </a>
          </div>

          {/* Right / Lower: Localized Service Details Card */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-5">
              {/* Regional Badge */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase font-bold text-sky-800 tracking-wider bg-sky-100 px-3 py-1 rounded-lg border border-sky-200">
                  {activeLocation.badge}
                </span>
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <FiShield className="text-xs" />
                  <span>Verified Service</span>
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {activeLocation.headline}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {activeLocation.description}
                </p>
              </div>

              {/* Coverage Points Checklist */}
              <div className="space-y-2.5 pt-2">
                <span className="text-[11px] uppercase font-bold text-slate-500 tracking-wider block">
                  Key Coverage Localities in {activeLocation.city}
                </span>
                <div className="space-y-2">
                  {activeLocation.coveragePoints.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <FiCheckCircle className="text-emerald-500 shrink-0 mt-0.5 text-xs" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deployment Info Box */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5 text-xs shadow-xs">
                <div className="flex items-center justify-between text-slate-500 font-medium">
                  <span>Inspection Readiness:</span>
                  <strong className="text-emerald-600">Active Today</strong>
                </div>
                <div className="flex items-center justify-between text-slate-500 font-medium">
                  <span>Field Deployment:</span>
                  <span className="text-slate-800 font-semibold">{activeLocation.activeTeams}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <a
                href="#contact"
                className="w-full py-3.5 px-4 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm shadow-md shadow-brand-orange/20 transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>Book Free Inspection in {activeLocation.city}</span>
                <FiArrowRight className="text-sm" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <FiPhoneCall className="text-brand-orange text-xs" />
                  <span>Call Lead</span>
                </a>

                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-600 border border-emerald-200 text-emerald-700 hover:text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <FaWhatsapp className="text-xs" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* City Page Link if available */}
              {activeLocation.serviceRoute &&
                activeLocation.serviceRoute.startsWith("/") && (
                  <Link
                    href={activeLocation.serviceRoute}
                    className="block text-center text-xs font-semibold text-sky-600 hover:text-sky-800 underline underline-offset-4 pt-1 transition-colors"
                  >
                    View Comprehensive {activeLocation.city} Waterproofing Guide →
                  </Link>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
