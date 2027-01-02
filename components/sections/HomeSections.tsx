"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiChevronDown,
  FiMapPin,
  FiPhoneCall,
  FiShield,
  FiStar,
} from "react-icons/fi";
import {
  COMPANY_INFO,
  HERO_DATA,
  INDUSTRIES_SECTION_DATA,
  PROBLEM_SOLUTION_DATA,
  PROCESS_SECTION_DATA,
  PROJECTS_SECTION_DATA,
  REVIEWS_FAQ_DATA,
  SERVICES_SECTION_DATA,
  TRUST_SECTION_DATA,
  WHY_CHOOSE_US_DATA,
  type ProjectCategory,
} from "@/lib/datas";
import { PARTNER_BRANDS } from "@/lib/data";

/* Homepage UI, designed from scratch.
   Rhythm: navy hero -> white brand strip -> light content sections
   -> navy process -> light proof sections -> navy CTA -> contact. */

/**
 * Real site photos downloaded from the web (Pexels, free license —
 * see public/images/site/CREDITS.md). Replace with RoofShield's own
 * project photos when available.
 */
const SERVICE_PHOTO: Record<string, string> = {
  "roof-terrace": "/images/site/roof-terrace.jpg",
  "wall-seepage": "/images/site/wall-seepage.jpg",
  "injection-grouting": "/images/site/injection-grouting.jpg",
  basement: "/images/site/basement.jpg",
  industrial: "/images/site/industrial.jpg",
  bathroom: "/images/site/bathroom.jpg",
};

const PROJECT_PHOTO: Record<string, string> = {
  roof: "/images/site/building.jpg",
  "wall-seepage": "/images/site/facade.jpg",
  "injection-grouting": "/images/site/basement.jpg",
  industrial: "/images/site/industrial.jpg",
};

const PROBLEM_PHOTO: Record<string, string> = {
  "roof-leak": "/images/site/roof-terrace.jpg",
  "wall-dampness": "/images/site/wall-seepage.jpg",
  "basement-seepage": "/images/site/basement.jpg",
};

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] ${dark ? "text-electric-300" : "text-electric-700"}`}>
      <span className="h-px w-8 bg-brand-orange" /> {children}
    </p>
  );
}

function SectionHead({
  eyebrow, title, highlight, description, dark = false, center = false,
}: {
  eyebrow: string; title: string; highlight?: string; description: string; dark?: boolean; center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <div className={center ? "flex justify-center" : ""}><Eyebrow dark={dark}>{eyebrow}</Eyebrow></div>
      <h2 className={`mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[44px] ${dark ? "text-white" : "text-navy-900"}`}>
        {title}{highlight && <span className="text-brand-orange"> {highlight}</span>}
      </h2>
      <p className={`mt-4 text-pretty text-[15.5px] leading-relaxed sm:text-base ${dark ? "text-slate-300" : "text-slate-600"}`}>{description}</p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-[64px] sm:pt-[72px] md:pt-[108px] 2xl:pt-[120px]">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        src={HERO_DATA.videoSrc}
        autoPlay muted loop playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />

      <div className="site-container relative pb-24 pt-10 sm:pb-16 sm:pt-14 lg:pb-24 lg:pt-20">
        <div className="max-w-3xl">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10.5px] font-bold uppercase leading-snug tracking-[0.12em] text-electric-300 backdrop-blur sm:px-4 sm:text-[12px] sm:tracking-[0.14em]">
            <FiMapPin className="text-brand-orange" /> {HERO_DATA.badge}
          </p>
          <h1 className="mt-5 text-balance text-[40px] font-extrabold leading-[1.06] tracking-tight text-white min-[400px]:text-[44px] sm:mt-6 sm:text-6xl sm:leading-[1.04] lg:text-[72px]">
            Waterproofing that <span className="text-brand-orange">protects</span> what matters.
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
            {HERO_DATA.defaultSubheadline}
            <span className="hidden sm:inline"> Diagnosed on site, specified by substrate,
            and handed over with a ponding test — never sold blind over the phone.</span>
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            <a href="#contact" className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-4 sm:col-span-1 text-[15px] font-bold text-white shadow-[0_18px_36px_-14px_rgba(249,109,43,0.9)] transition hover:-translate-y-0.5 hover:bg-brand-orange-hover sm:px-7 sm:py-4">
              {HERO_DATA.primaryCta} <FiArrowRight />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-3.5 text-[14px] sm:px-7 sm:text-[15px] font-bold text-white backdrop-blur transition hover:bg-white/15 sm:px-7 sm:py-4">
              <span className="sm:hidden">Explore Solutions</span><span className="hidden sm:inline">{HERO_DATA.secondaryCta}</span>
            </a>
            <a href={COMPANY_INFO.phoneTel} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3.5 text-[14px] font-bold text-white transition hover:text-brand-orange sm:border-0 sm:px-2 sm:py-4 sm:text-[15px]">
              <FiPhoneCall className="text-brand-orange" /> {COMPANY_INFO.phone}
            </a>
          </div>
          <p className="mt-5 flex items-start gap-2 text-[12.5px] font-semibold leading-relaxed text-slate-400 sm:mt-6 sm:items-center sm:text-[13px]">
            <FiShield className="text-electric-400" /> {HERO_DATA.trustTag}
          </p>
        </div>

        <dl className="mt-9 grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 backdrop-blur sm:mt-14">
          {[
            ["100+ bar", "PU injection pressure for live structural leaks"],
            ["2 mm", "Elastomeric crack-bridging on terrace membranes"],
            ["48 hours", "Mandatory ponding test before handover"],
          ].map(([value, label]) => (
            <div key={value} className="bg-navy-950/70 px-3.5 py-4 sm:px-6 sm:py-5">
              <dt className="sr-only">{label}</dt>
              <dd className="text-[18px] font-extrabold tracking-tight text-white min-[400px]:text-[21px] sm:text-[26px]">{value}</dd>
              <dd className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-[13px]">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function BrandStrip() {
  return (
    <section aria-label="Certified material brands" className="border-b border-slate-100 bg-white py-10">
      <p className="px-5 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">
        Certified application systems from {PARTNER_BRANDS.length} trusted brands
      </p>
      <div className="marquee-mask mt-7 overflow-hidden">
        <div className="animate-marquee-scroll items-center gap-14 pr-14">
          {PARTNER_BRANDS.concat(PARTNER_BRANDS).map((brand, i) => (
            <Link key={`${brand.id}-${i}`} href="/" className="flex h-16 w-44 shrink-0 cursor-pointer items-center justify-center" title={brand.name} aria-label={`${brand.name} — RoofShield home`}>
              {/* Plain img on purpose: actual brand logo files served directly. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.svgPath} alt={`${brand.name} logo`} loading="eager" className="h-full w-full object-contain" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={TRUST_SECTION_DATA.badge} title={TRUST_SECTION_DATA.headline} highlight={TRUST_SECTION_DATA.headlineHighlight} description={TRUST_SECTION_DATA.description} />
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-[13.5px] font-bold text-navy-900 transition hover:border-brand-orange hover:text-brand-orange">
            Schedule diagnostic visit <FiArrowUpRight />
          </a>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {TRUST_SECTION_DATA.proofPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.title} className="group rounded-3xl border border-slate-200/90 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-electric-500/40 hover:shadow-[0_28px_50px_-30px_rgba(4,16,31,0.45)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-[20px] text-electric-700 transition group-hover:bg-brand-orange-light group-hover:text-brand-orange">
                  <Icon />
                </span>
                <p className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-slate-400">{pillar.tag}</p>
                <h3 className="mt-2 text-[18px] font-extrabold leading-snug tracking-tight text-navy-900">{pillar.headline}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{pillar.description}</p>
              </article>
            );
          })}
        </div>
        <p className="mt-8 rounded-2xl bg-mist px-6 py-4 text-[13.5px] font-medium leading-relaxed text-slate-600">
          {TRUST_SECTION_DATA.transparencyNote}
        </p>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-28 bg-mist py-20 lg:py-28">
      <div className="site-container">
        <SectionHead center eyebrow={SERVICES_SECTION_DATA.badge} title={SERVICES_SECTION_DATA.headline} highlight={SERVICES_SECTION_DATA.headlineHighlight} description={SERVICES_SECTION_DATA.description} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES_SECTION_DATA.services.map((service) => (
            <article key={service.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_44px_-32px_rgba(4,16,31,0.5)] ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-32px_rgba(4,16,31,0.55)]">
              <div className="relative h-48 overflow-hidden bg-navy-900">
                <Image src={SERVICE_PHOTO[service.id] ?? "/images/site/roof-terrace.jpg"} alt={service.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-electric-700 shadow-sm">
                  {service.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-[19px] font-extrabold leading-snug tracking-tight text-navy-900">{service.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{service.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[13.5px] font-medium text-slate-700">
                      <FiCheck className="mt-0.5 shrink-0 text-emerald-500" /> {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-100 pt-5 [margin-top:auto]">
                  <span className="text-[11.5px] font-semibold leading-snug text-slate-400">{service.systemSpecs}</span>
                  <a href="#contact" className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold text-brand-orange transition hover:gap-2">
                    Request inspection <FiArrowRight />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-navy-900 p-8 sm:flex-row sm:items-center lg:p-10">
          <div>
            <h3 className="text-[20px] font-extrabold tracking-tight text-white">{SERVICES_SECTION_DATA.consultationBox.title}</h3>
            <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-slate-300">{SERVICES_SECTION_DATA.consultationBox.description}</p>
          </div>
          <a href="#contact" className="shrink-0 rounded-full bg-brand-orange px-6 py-3.5 text-[14px] font-bold text-white transition hover:bg-brand-orange-hover">
            {SERVICES_SECTION_DATA.consultationBox.buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}

export function ProblemSolution() {
  const [active, setActive] = useState(0);
  const item = PROBLEM_SOLUTION_DATA.cases[active];
  return (
    <section id="problem-solution" className="scroll-mt-28 bg-white py-20 lg:py-28">
      <div className="site-container">
        <SectionHead eyebrow={PROBLEM_SOLUTION_DATA.badge} title={PROBLEM_SOLUTION_DATA.headline} highlight={PROBLEM_SOLUTION_DATA.headlineHighlight} description={PROBLEM_SOLUTION_DATA.description} />
        <div className="mt-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Problem cases">
          {PROBLEM_SOLUTION_DATA.cases.map((c, i) => (
            <button
              key={c.id} type="button" role="tab" aria-selected={active === i} onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2.5 text-[13.5px] font-bold transition ${active === i ? "bg-navy-900 text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-electric-500/50 hover:text-navy-900"}`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="mt-8 grid overflow-hidden rounded-[28px] ring-1 ring-slate-200 lg:grid-cols-2">
          <div className="relative min-h-[320px] bg-navy-900 lg:min-h-[460px]">
            <Image key={item.id} src={PROBLEM_PHOTO[item.id] ?? "/images/site/roof-terrace.jpg"} alt={item.afterAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <span className="absolute bottom-5 left-5 rounded-full bg-navy-950/85 px-4 py-2 text-[12px] font-bold text-white backdrop-blur">
              On site: {item.name}
            </span>
          </div>
          <div className="bg-mist p-8 lg:p-12">
            {[
              ["What you see", item.symptoms, "text-brand-orange"],
              ["What is actually causing it", item.underlyingCause, "text-electric-700"],
              ["How we fix it permanently", item.engineeringSolution, "text-emerald-600"],
            ].map(([label, text, color]) => (
              <div key={label} className="border-b border-slate-200/80 py-5 first:pt-0 last:border-0 last:pb-0">
                <h3 className={`text-[11px] font-bold uppercase tracking-[0.2em] ${color}`}>{label}</h3>
                <p className="mt-2 text-[15.5px] font-medium leading-relaxed text-navy-900">{text}</p>
              </div>
            ))}
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-[14px] font-bold text-white transition hover:bg-brand-orange-hover">
              Diagnose my property <FiArrowRight />
            </a>
          </div>
        </div>
        <p className="mt-6 text-[13px] font-medium leading-relaxed text-slate-500">{PROBLEM_SOLUTION_DATA.principleNote}</p>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-28 overflow-hidden bg-navy-950 py-20 lg:py-28">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-electric-600/20 blur-3xl" />
      <div className="relative site-container">
        <SectionHead dark center eyebrow={PROCESS_SECTION_DATA.badge} title={PROCESS_SECTION_DATA.headline} highlight={PROCESS_SECTION_DATA.headlineHighlight} description={PROCESS_SECTION_DATA.description} />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {PROCESS_SECTION_DATA.steps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="group relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:border-brand-orange/50 hover:bg-white/[0.07]">
                <span className="text-[40px] font-extrabold leading-none tracking-tight text-white/10 transition group-hover:text-brand-orange/40">{step.number}</span>
                <span className="mt-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-electric-600/15 text-[19px] text-electric-300">
                  <Icon />
                </span>
                <h3 className="mt-4 text-[16.5px] font-extrabold leading-snug tracking-tight text-white">{step.title}</h3>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">{step.subtitle}</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-300">{step.description}</p>
                <p className="mt-4 border-t border-white/10 pt-3.5 text-[12px] font-semibold leading-snug text-electric-300">{step.deliverable}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur sm:flex-row sm:items-center">
          <div>
            <h3 className="text-[19px] font-extrabold tracking-tight text-white">{PROCESS_SECTION_DATA.bottomCta.title}</h3>
            <p className="mt-1 text-[14px] text-slate-300">{PROCESS_SECTION_DATA.bottomCta.description}</p>
          </div>
          <a href="#contact" className="shrink-0 rounded-full bg-brand-orange px-6 py-3.5 text-[14px] font-bold text-white transition hover:bg-brand-orange-hover">
            {PROCESS_SECTION_DATA.bottomCta.buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-28 bg-white py-20 lg:py-28">
      <div className="site-container">
        <SectionHead eyebrow={INDUSTRIES_SECTION_DATA.badge} title={INDUSTRIES_SECTION_DATA.headline} highlight={INDUSTRIES_SECTION_DATA.headlineHighlight} description={INDUSTRIES_SECTION_DATA.description} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {INDUSTRIES_SECTION_DATA.industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <article key={industry.title} className="rounded-3xl border border-slate-200/90 p-7 transition duration-300 hover:-translate-y-1 hover:border-electric-500/40 hover:shadow-[0_28px_50px_-30px_rgba(4,16,31,0.45)]">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-[19px] text-electric-300"><Icon /></span>
                  <span className="text-right text-[10.5px] font-bold uppercase leading-snug tracking-[0.14em] text-slate-400">{industry.category}</span>
                </div>
                <h3 className="mt-5 text-[18px] font-extrabold leading-snug tracking-tight text-navy-900">{industry.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{industry.description}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {industry.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] font-medium text-slate-700">
                      <FiCheck className="mt-0.5 shrink-0 text-brand-orange" /> {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
          <article className="flex flex-col justify-between rounded-3xl bg-navy-900 p-7 text-white">
            <div>
              <FiShield className="text-[26px] text-brand-orange" />
              <h3 className="mt-4 text-[19px] font-extrabold leading-snug tracking-tight">{INDUSTRIES_SECTION_DATA.callout.title}</h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300">{INDUSTRIES_SECTION_DATA.callout.description}</p>
            </div>
            <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-[14px] font-bold text-brand-orange transition hover:gap-3">
              Talk to an engineer <FiArrowRight />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const projects = PROJECTS_SECTION_DATA.projects.filter((p) => filter === "all" || p.category === filter);
  return (
    <section id="projects" className="scroll-mt-28 bg-mist py-20 lg:py-28">
      <div className="site-container">
        <SectionHead eyebrow={PROJECTS_SECTION_DATA.badge} title={PROJECTS_SECTION_DATA.headline} highlight={PROJECTS_SECTION_DATA.headlineHighlight} description={PROJECTS_SECTION_DATA.description} />
        <div className="mt-10 flex flex-wrap gap-2.5">
          {PROJECTS_SECTION_DATA.filterTabs.map((tab) => (
            <button
              key={tab.id} type="button" onClick={() => setFilter(tab.id as ProjectCategory)}
              className={`rounded-full px-5 py-2.5 text-[13.5px] font-bold transition ${filter === tab.id ? "bg-navy-900 text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-electric-500/50 hover:text-navy-900"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article key={project.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-32px_rgba(4,16,31,0.55)]">
              <div className="relative h-44 overflow-hidden bg-navy-900">
                <Image src={PROJECT_PHOTO[project.category] ?? "/images/site/building.jpg"} alt={project.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur">
                  <FiMapPin className="text-brand-orange" /> {project.location}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-electric-700">{project.propertyType}</p>
                <h3 className="mt-2 text-[17.5px] font-extrabold leading-snug tracking-tight text-navy-900">{project.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600"><strong className="text-navy-900">Problem:</strong> {project.problemIdentified}</p>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600"><strong className="text-navy-900">Treatment:</strong> {project.treatmentPerformed}</p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-[12px] font-semibold text-slate-500 [margin-top:auto]">
                  <span>{project.substrate}</span>
                  <span className="shrink-0 rounded-full bg-brand-orange-light px-3 py-1 font-bold text-brand-orange-hover">{project.duration}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[12.5px] font-medium text-slate-500">{PROJECTS_SECTION_DATA.disclaimerNote}</p>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-28 bg-white py-20 lg:py-28">
      <div className="site-container">
        <SectionHead center eyebrow={WHY_CHOOSE_US_DATA.badge} title={WHY_CHOOSE_US_DATA.headline} highlight={WHY_CHOOSE_US_DATA.headlineHighlight} description={WHY_CHOOSE_US_DATA.description} />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {WHY_CHOOSE_US_DATA.differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-3xl border border-slate-200/90 p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-[0_28px_50px_-30px_rgba(4,16,31,0.45)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange-light text-[20px] text-brand-orange"><Icon /></span>
                <h3 className="mt-5 text-[17.5px] font-extrabold leading-snug tracking-tight text-navy-900">{item.title}</h3>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-electric-700">{item.tagline}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-slate-600">{item.description}</p>
                <p className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-4 text-[12.5px] font-semibold leading-snug text-navy-900">
                  <FiCheck className="mt-0.5 shrink-0 text-emerald-500" /> {item.proof}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  const { reviews, faqs } = REVIEWS_FAQ_DATA;
  return (
    <section id="faqs" className="scroll-mt-28 bg-mist py-20 lg:py-28">
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <SectionHead eyebrow={faqs.badge} title={faqs.headline} description={faqs.description} />
          <div className="mt-9 rounded-3xl bg-navy-900 p-8 text-white">
            <span className="flex gap-1 text-brand-orange" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => <FiStar key={i} className="fill-current" />)}
            </span>
            <h3 className="mt-4 text-[19px] font-extrabold leading-snug tracking-tight">{reviews.boxTitle}</h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300">{reviews.boxDescription}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={reviews.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-3 text-[13px] font-bold text-navy-900 transition hover:bg-mist">
                {reviews.googleCta}
              </a>
              <a href="#contact" className="rounded-full border border-white/25 px-5 py-3 text-[13px] font-bold text-white transition hover:bg-white/10">
                {reviews.referencesCta}
              </a>
            </div>
            <p className="mt-5 text-[12px] leading-relaxed text-slate-400">{reviews.complianceNote}</p>
          </div>
        </div>
        <div className="space-y-3.5">
          {faqs.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.id} className={`overflow-hidden rounded-3xl bg-white ring-1 transition ${isOpen ? "ring-electric-500/40" : "ring-slate-200/80"}`}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left">
                  <span className="text-[15.5px] font-extrabold tracking-tight text-navy-900">{item.question}</span>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "rotate-180 bg-brand-orange text-white" : "bg-mist text-navy-900"}`}>
                    <FiChevronDown />
                  </span>
                </button>
                {isOpen && <p className="px-7 pb-6 text-[14.5px] leading-relaxed text-slate-600">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type VerifiedCertificate = {
  certificateNo: string;
  customerName: string;
  propertyAddress: string;
  city: string;
  service: string;
  systemUsed: string | null;
  areaSqFt: number | null;
  startDate: string;
  warrantyYears: number;
  endDate: string;
};

export function WarrantyVerify() {
  const [certificateNo, setCertificateNo] = useState("");
  const [phone, setPhone] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ state: "valid" | "expired" | "revoked"; certificate: VerifiedCertificate } | null>(null);

  async function verify(event: React.FormEvent) {
    event.preventDefault();
    setChecking(true); setError(""); setResult(null);
    try {
      const response = await fetch("/api/warranty/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ certificateNo, phone }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok || !body.verified) throw new Error(body.message || "No matching warranty certificate found.");
      setResult({ state: body.state, certificate: body.certificate });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed. Please try again.");
    } finally { setChecking(false); }
  }

  const fmt = (value: string) => new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const stateStyle = result?.state === "valid"
    ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
    : result?.state === "expired"
      ? "bg-amber-50 text-amber-700 ring-amber-200"
      : "bg-red-50 text-red-700 ring-red-200";

  return (
    <section id="verify-warranty" className="scroll-mt-28 bg-white py-20 lg:py-28">
      <div className="site-container grid items-start gap-12 lg:grid-cols-2">
        <div>
          <SectionHead
            eyebrow="Warranty verification"
            title="Verify your waterproofing"
            highlight="warranty."
            description="Every RoofShield project is issued a warranty certificate with a unique number. Enter the certificate number and the phone number on the certificate to confirm your coverage is genuine and still valid."
          />
          <ul className="mt-8 space-y-3.5">
            {[
              "Certificate number looks like RS-W-2026-123456",
              "Use the same mobile number given at the time of work",
              "Expired or revoked certificates are shown clearly — no guesswork",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3 text-[14.5px] font-medium text-slate-700">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-orange-light text-brand-orange"><FiShield className="text-[13px]" /></span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[28px] bg-navy-900 p-7 shadow-[0_34px_60px_-32px_rgba(4,16,31,0.6)] sm:p-9">
          <h3 className="text-[19px] font-extrabold tracking-tight text-white">Check certificate</h3>
          <form onSubmit={verify} className="mt-6 space-y-4">
            <div>
              <label htmlFor="cert-no" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Certificate number</label>
              <input id="cert-no" required value={certificateNo} onChange={(e) => setCertificateNo(e.target.value)} placeholder="RS-W-2026-123456" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 font-mono text-[15px] uppercase text-white outline-none transition placeholder:text-slate-500 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30" />
            </div>
            <div>
              <label htmlFor="cert-phone" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Phone number</label>
              <input id="cert-phone" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" inputMode="tel" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-[15px] text-white outline-none transition placeholder:text-slate-500 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30" />
            </div>
            <button type="submit" disabled={checking} className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-4 text-[15px] font-bold text-white transition hover:bg-brand-orange-hover disabled:opacity-60">
              <FiShield /> {checking ? "Verifying…" : "Verify warranty"}
            </button>
          </form>

          {error && <p className="mt-5 rounded-2xl bg-red-500/10 px-5 py-4 text-[13.5px] font-medium leading-relaxed text-red-200 ring-1 ring-red-400/30">{error}</p>}

          {result && (
            <div className="mt-6 overflow-hidden rounded-2xl bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-dashed border-slate-200 px-6 py-4">
                <span className="font-mono text-[14px] font-bold text-navy-900">{result.certificate.certificateNo}</span>
                <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ring-1 ${stateStyle}`}>
                  {result.state === "valid" ? "✓ Valid warranty" : result.state === "expired" ? "Expired" : "Revoked"}
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 px-6 py-5 text-[13.5px]">
                <div><dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">Customer</dt><dd className="mt-1 font-bold text-navy-900">{result.certificate.customerName}</dd></div>
                <div><dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">City</dt><dd className="mt-1 font-bold text-navy-900">{result.certificate.city}</dd></div>
                <div className="col-span-2"><dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">Property</dt><dd className="mt-1 font-medium text-slate-700">{result.certificate.propertyAddress}</dd></div>
                <div className="col-span-2"><dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">Service</dt><dd className="mt-1 font-medium text-slate-700">{result.certificate.service}{result.certificate.systemUsed ? ` — ${result.certificate.systemUsed}` : ""}</dd></div>
                <div><dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">Valid from</dt><dd className="mt-1 font-bold text-navy-900">{fmt(result.certificate.startDate)}</dd></div>
                <div><dt className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">Valid until</dt><dd className="mt-1 font-bold text-navy-900">{fmt(result.certificate.endDate)} ({result.certificate.warrantyYears} yr)</dd></div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 lg:py-20">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl" />
      <div className="site-container relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <Eyebrow dark>Free site inspection</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Stop the leak at its source — <span className="text-brand-orange">before the next monsoon.</span>
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-relaxed text-slate-300">
            Book a non-destructive moisture audit across {COMPANY_INFO.primaryServiceAreas}.
            You get a diagnosis and an itemised quote, with no obligation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-4 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-orange-hover">
            Book free inspection <FiArrowRight />
          </a>
          <a href={COMPANY_INFO.phoneTel} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-[15px] font-bold text-white transition hover:bg-white/10">
            <FiPhoneCall className="text-brand-orange" /> {COMPANY_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

