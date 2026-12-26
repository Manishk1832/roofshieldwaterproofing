import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FiPhoneCall, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import {
  COMPANY_INFO,
  FOOTER_SERVICE_LINKS,
  FOOTER_COMPANY_LINKS,
  NAV_LOCATIONS,
} from "@/lib/datas";

export default function Footer() {
  const currentYear = COMPANY_INFO.establishedYear;

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-slate-800/80">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-12 flex-shrink-0">
                <Image
                  src="/images/roofshield-logo.png"
                  alt="RoofShield Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  ROOF<span className="text-electric-400">SHIELD</span>
                </span>
                <span className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase -mt-1">
                  Waterproofing Solutions
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              <strong>{COMPANY_INFO.tagline}</strong> Advanced roof, terrace, wall seepage, basement, and industrial waterproofing engineering across Noida, Ghaziabad, and Delhi NCR.
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <FiPhoneCall className="text-brand-orange text-sm shrink-0" />
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="hover:text-white font-semibold transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <FaWhatsapp className="text-emerald-400 text-sm shrink-0" />
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Chat with Technical Team on WhatsApp
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <FiMapPin className="text-electric-400 text-sm shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Waterproofing Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Waterproofing Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              {FOOTER_SERVICE_LINKS.map((service) => (
                <li key={service.name}>
                  <a href={service.href} className="hover:text-electric-300 transition-colors">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Dedicated Location SEO Pages */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Service Corridors
            </h4>
            <ul className="space-y-2.5 text-xs">
              {NAV_LOCATIONS.map((loc) => (
                <li key={loc.name}>
                  <Link
                    href={loc.href}
                    className="hover:text-electric-300 transition-colors flex items-center gap-1 group"
                  >
                    <span>Waterproofing in {loc.name}</span>
                    <FiArrowUpRight className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
              <li className="pt-2 text-slate-400">
                <span>Also serving Ghaziabad (Indirapuram, Vaishali) & Faridabad</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation & Inspection */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Company & Process
            </h4>
            <ul className="space-y-2.5 text-xs">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-electric-300 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  className="inline-block px-3 py-1.5 rounded-lg bg-brand-orange text-white font-bold text-[11px] hover:bg-brand-orange-hover transition-colors"
                >
                  Book Free Inspection
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer & Workmanship Terms */}
        <div className="py-6 text-[11px] text-slate-400 border-b border-slate-800/80 leading-relaxed">
          <p>
            <strong>Engineering Disclaimer:</strong> {COMPANY_INFO.disclaimer}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} {COMPANY_INFO.fullName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Serving {COMPANY_INFO.primaryServiceAreas}</span>
            <a href={COMPANY_INFO.phoneTel} className="text-electric-400 hover:text-white font-medium">
              Call: {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
