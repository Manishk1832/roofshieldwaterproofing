"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiChevronDown, FiClock, FiMapPin, FiMenu, FiPhoneCall, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { COMPANY_INFO, NAV_LINKS, NAV_LOCATIONS } from "@/lib/datas";

/**
 * RoofShield header, designed from scratch:
 * navy utility bar (contact facts) + clean white sticky nav.
 * Orange is reserved for the one conversion action.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-navy-950 text-[12.5px] text-slate-300 md:block 2xl:text-[13px]">
        <div className="site-container flex h-9 items-center justify-between">
          <p className="flex items-center gap-2">
            <FiMapPin className="text-brand-orange" />
            {COMPANY_INFO.primaryServiceAreas}
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <FiClock className="text-electric-400" /> {COMPANY_INFO.operatingHours}
            </span>
            <a href={COMPANY_INFO.phoneTel} className="font-semibold text-white transition hover:text-brand-orange">
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`border-b bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "border-slate-200 shadow-[0_12px_36px_-20px_rgba(4,16,31,0.45)]" : "border-transparent"
        }`}
      >
        <div className="site-container flex h-[64px] items-center justify-between gap-3 sm:h-[72px] sm:gap-4 2xl:h-[84px]">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="RoofShield home">
            <span className="relative block h-10 w-9 sm:h-12 sm:w-10 2xl:h-14 2xl:w-12">
              <Image src="/images/roofshield-logo.png" alt="RoofShield logo" fill priority className="object-contain" />
            </span>
            <span className="leading-none">
              <span className="block text-[18px] font-extrabold sm:text-[21px] 2xl:text-[25px] tracking-tight text-navy-900">
                ROOF<span className="text-electric-600">SHIELD</span>
              </span>
              <span className="mt-1 block text-[8.5px] sm:text-[9.5px] font-bold uppercase tracking-[0.22em] 2xl:text-[11px] text-slate-500">
                Waterproofing Solutions
              </span>
            </span>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-0.5 whitespace-nowrap text-[13.5px] font-semibold text-slate-700 xl:flex 2xl:gap-1.5 2xl:text-[15px]" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="rounded-full px-3 py-2 transition hover:bg-mist hover:text-navy-900 2xl:px-4"
              >
                {link.name}
              </a>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={locationsOpen}
                className="flex items-center gap-1.5 rounded-full px-3 py-2 transition hover:bg-mist hover:text-navy-900 2xl:px-4"
              >
                Locations
                <FiChevronDown className={`text-xs transition-transform ${locationsOpen ? "rotate-180" : ""}`} />
              </button>
              {locationsOpen && (
                <div className="absolute left-0 top-full w-80 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_28px_60px_-24px_rgba(4,16,31,0.45)]">
                    <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                      Delhi NCR service areas
                    </p>
                    {NAV_LOCATIONS.map((loc) => (
                      <Link key={loc.name} href={loc.href} className="group block rounded-xl px-3 py-2.5 transition hover:bg-mist">
                        <span className="flex items-center justify-between text-[14px] font-bold text-navy-900">
                          {loc.name}
                          <span className="text-[11px] font-bold text-brand-orange opacity-0 transition group-hover:opacity-100">View →</span>
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] font-medium text-slate-500">{loc.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-lg text-emerald-600 transition hover:bg-emerald-600 hover:text-white"
            >
              <FaWhatsapp />
            </a>
            <a
              href="#contact"
              className="rounded-full bg-brand-orange px-6 py-3 text-[14px] font-bold 2xl:px-7 2xl:py-3.5 2xl:text-[15px] text-white shadow-[0_14px_28px_-12px_rgba(249,109,43,0.8)] transition hover:-translate-y-0.5 hover:bg-brand-orange-hover"
            >
              Get Free Inspection
            </a>
          </div>

          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <a
              href={COMPANY_INFO.phoneTel}
              aria-label="Call RoofShield"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-orange-light text-brand-orange"
            >
              <FiPhoneCall />
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-xl text-navy-900"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 pb-6 pt-3 lg:hidden">
            <nav className="grid gap-1 text-[15px] font-semibold text-slate-800" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 hover:bg-mist">
                  {link.name}
                </a>
              ))}
            </nav>
            <p className="mb-2 mt-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Service areas</p>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LOCATIONS.map((loc) => (
                <Link key={loc.name} href={loc.href} onClick={() => setMenuOpen(false)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-[13px] font-semibold text-navy-900">
                  {loc.name}
                </Link>
              ))}
            </div>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-5 block rounded-full bg-brand-orange py-3.5 text-center text-[15px] font-bold text-white">
              Get Free Inspection
            </a>
            <a href={COMPANY_INFO.phoneTel} className="mt-3 block rounded-full border border-slate-200 py-3.5 text-center text-[15px] font-bold text-navy-900">
              Call {COMPANY_INFO.phone}
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
