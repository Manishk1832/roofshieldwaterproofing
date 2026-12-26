"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { registerGSAP } from "@/lib/gsap";
import {
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiLayers,
  FiArrowRight,
  FiInfo,
} from "react-icons/fi";
import { PROJECTS_SECTION_DATA, ProjectCategory } from "@/lib/datas";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredProjects = PROJECTS_SECTION_DATA.projects.filter((p) =>
    filter === "all" ? true : p.category === filter
  );

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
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
  }, [filter]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-28 bg-slate-50 border-t border-slate-200/90 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-bold tracking-widest uppercase">
            <FiLayers className="text-brand-orange text-xs" />
            <span>{PROJECTS_SECTION_DATA.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            {PROJECTS_SECTION_DATA.headline}{" "}
            <span className="text-gradient-electric">{PROJECTS_SECTION_DATA.headlineHighlight}</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {PROJECTS_SECTION_DATA.description}
          </p>

          {/* Transparent demo data disclaimer */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 shadow-xs">
            <FiInfo className="text-brand-orange text-xs" />
            <span>
              <strong>Note:</strong> {PROJECTS_SECTION_DATA.disclaimerNote}
            </span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-12">
          {PROJECTS_SECTION_DATA.filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as ProjectCategory)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer ${
                filter === tab.id
                  ? "bg-brand-orange text-white border-brand-orange shadow-md shadow-brand-orange/20"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100 shadow-xs"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-sky-300 shadow-xs hover:shadow-xl flex flex-col justify-between transition-all duration-300"
            >
              <div>
                {/* Visual Thumbnail */}
                <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-bold text-sky-800 border border-slate-200 shadow-xs">
                    {project.demoBadge}
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-700 border border-slate-200 shadow-xs">
                    <FiMapPin className="text-brand-orange text-xs" />
                    <span>{project.location}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {project.propertyType}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1 group-hover:text-sky-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Problem Identified */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-rose-700 flex items-center gap-1">
                      <FiAlertCircle className="text-xs" />
                      <span>Diagnosed Issue</span>
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {project.problemIdentified}
                    </p>
                  </div>

                  {/* Treatment Performed */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <FiCheckCircle className="text-xs" />
                      <span>Treatment Performed</span>
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {project.treatmentPerformed}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Specs & Link */}
              <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">
                  {project.substrate}
                </span>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 font-bold text-brand-orange hover:text-brand-orange-hover transition-colors"
                >
                  <span>Inquire Similar</span>
                  <FiArrowRight className="text-xs" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
