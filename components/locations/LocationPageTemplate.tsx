"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LocationData, LOCATIONS } from "@/lib/locationData";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroVideo from "@/components/sections/HeroVideo";
import BrandLogosSection from "@/components/sections/BrandLogosSection";
import GoogleMapSection from "@/components/sections/GoogleMapSection";
import ProcessSection from "@/components/sections/ProcessSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ContactSection from "@/components/sections/ContactSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MobileCallBar from "@/components/ui/MobileCallBar";
import LocationBreadcrumbs from "@/components/locations/LocationBreadcrumbs";
import {
  FiMapPin,
  FiAlertTriangle,
  FiChevronDown,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";
import { FaTemperatureHigh } from "react-icons/fa6";

interface LocationPageProps {
  location: LocationData;
}

export default function LocationPageTemplate({ location }: LocationPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const otherLocations = Object.values(LOCATIONS).filter(
    (l) => l.slug !== location.slug
  );

  return (
    <>
      <Navbar />

      <main className="relative grow">
        {/* Section 1: Location-Specific Hero using cinematic video engine */}
        <HeroVideo
          customHeadline={location.heroHeadline}
          customSubheadline={location.heroSubheadline}
          customCta={location.heroCta}
          sourceSlug={location.slug}
        />

        {/* Breadcrumb Navigation */}
        <LocationBreadcrumbs city={location.city} />

        {/* Certified Application Partners Auto-Scroll */}
        <BrandLogosSection />

        {/* Interactive Google Map: 4 Regional Service Locations */}
        <GoogleMapSection
          initialLocationId={
            location.slug === "noida" ||
            location.slug === "gurugram" ||
            location.slug === "ghaziabad" ||
            location.slug === "delhi"
              ? location.slug
              : "noida"
          }
        />

        {/* Section 2: Local Service Introduction & Geographic Coverage */}
        <section className="py-24 bg-white border-t border-slate-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold tracking-widest uppercase">
                  <FiMapPin className="text-brand-orange text-sm" />
                  <span>Local Diagnostic Coverage • {location.city}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {location.introTitle}
                </h2>

                <p className="text-slate-600 text-base leading-relaxed">
                  {location.introDescription}
                </p>

                {/* Climatic & Structural Challenge in this City */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-brand-orange font-bold text-xs uppercase tracking-wider">
                    <FaTemperatureHigh className="text-sm" />
                    <span>Regional Climatic & Structural Challenges</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {location.localChallenges}
                  </p>
                </div>
              </div>

              {/* Verified Sector / Locality Coverage Chips */}
              <div className="lg:col-span-5">
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {location.city} Service Areas
                    </h3>
                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Confirmed Coverage
                    </span>
                  </div>

                  <p className="text-xs text-slate-500">
                    Our technical inspection teams are actively deployed across the following {location.city} localities:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {location.coverageAreas.map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 shadow-xs"
                      >
                        <FiCheckCircle className="text-sky-600 text-xs shrink-0" />
                        <span className="truncate">{area}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <a
                      href="#contact"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs shadow-md transition-colors text-center"
                    >
                      <span>Check If Your {location.city} Sector Is Covered</span>
                      <FiArrowRight className="text-xs" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Common Problems in this Location */}
        <section className="py-20 bg-slate-50 border-t border-slate-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold tracking-widest uppercase">
                <FiAlertTriangle className="text-brand-orange text-sm" />
                <span>Diagnostic Patterns</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Prevalent Leakage & Seepage Issues in {location.city}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Based on our technical inspection audits across {location.city}, these are the most frequent substrate failure points.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {location.commonProblems.map((prob) => (
                <div
                  key={prob.title}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      {prob.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {prob.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider">
                      Engineered Treatment
                    </span>
                    <p className="text-xs text-slate-800 font-medium">
                      {prob.treatment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Recommended Services for this Area */}
        <section className="py-20 bg-white border-t border-slate-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Recommended Waterproofing Specifications for {location.city}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Systematic chemical and polymer systems adapted to local building architectures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {location.recommendedServices.map((rec) => (
                <div
                  key={rec.title}
                  className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <span className="text-xs font-semibold text-sky-700">
                      {rec.bestFor}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      {rec.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {rec.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <a
                      href="#contact"
                      className="text-xs font-bold text-brand-orange hover:text-brand-orange-hover transition-colors flex items-center gap-1"
                    >
                      <span>Inquire Specification</span>
                      <FiArrowRight className="text-xs" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reusable Core Sections */}
        <ProcessSection />
        <IndustriesSection />
        <ProjectsSection />
        <WhyChooseUsSection />

        {/* Section 9: Location-Specific FAQs */}
        <section className="py-24 bg-slate-50 border-t border-slate-200/90">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold tracking-widest uppercase">
                <span>Local Knowledge</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Waterproofing FAQs in {location.city}
              </h2>
              <p className="text-slate-600 text-sm">
                Answers to common queries asked by property owners across {location.city}.
              </p>
            </div>

            <div className="space-y-4">
              {location.faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-base font-bold text-slate-900">
                        {faq.question}
                      </span>
                      <FiChevronDown
                        className={`text-sky-600 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 10: Location Contact & Lead Generation */}
        <ContactSection
          defaultLocation={location.city}
          sourceSlug={location.slug}
          customHeadline={`Stop Water Leakage in ${location.city}.`}
        />

        {/* Internal Cross-Linking to other Service Corridors */}
        <section className="py-16 bg-white border-t border-slate-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 text-center sm:text-left">
              Explore RoofShield Waterproofing Across Other Delhi NCR Hubs:
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  href={other.routePath}
                  className="bg-slate-50 p-5 rounded-xl border border-slate-200 hover:border-sky-300 group transition-all shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-500 uppercase tracking-wider block">
                        Service Corridor
                      </span>
                      <span className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                        Waterproofing in {other.city}
                      </span>
                    </div>
                    <FiArrowRight className="text-brand-orange group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      <MobileCallBar />
    </>
  );
}
