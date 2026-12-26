"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiPhoneCall,
  FiMenu,
  FiX,
  FiChevronDown,
  FiMapPin,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { COMPANY_INFO, NAV_LINKS, NAV_LOCATIONS } from "@/lib/datas";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = NAV_LINKS;
  const locations = NAV_LOCATIONS;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm py-3"
          : "bg-gradient-to-b from-white/95 via-white/80 to-transparent py-4 xl:py-5"
      }`}
    >
      <div className="w-full max-w-7xl 2xl:max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-9 h-11 sm:w-10 sm:h-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/roofshield-logo.png"
              alt="RoofShield Waterproofing Solutions Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg sm:text-xl xl:text-2xl tracking-tight text-slate-900 flex items-center gap-1 leading-none">
              ROOF<span className="text-electric-600">SHIELD</span>
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-widest text-slate-500 font-semibold uppercase mt-0.5">
              Waterproofing Solutions
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (Optimized for Large & Widescreen Devices) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 2xl:gap-4 text-xs xl:text-sm font-semibold text-slate-700">
          <Link
            href="/"
            className="px-3 py-2 rounded-lg hover:text-electric-600 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Home
          </Link>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-2.5 xl:px-3 py-2 rounded-lg hover:text-electric-600 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}

          {/* Location Dropdown with Bridge to prevent hover closing */}
          <div
            className="relative"
            onMouseEnter={() => setLocationDropdownOpen(true)}
            onMouseLeave={() => setLocationDropdownOpen(false)}
          >
            <button
              aria-expanded={locationDropdownOpen}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-700 hover:text-electric-600 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <FiMapPin className="text-brand-orange text-sm shrink-0" />
              <span>Locations</span>
              <FiChevronDown
                className={`text-xs transition-transform duration-200 ${
                  locationDropdownOpen ? "rotate-180 text-electric-600" : ""
                }`}
              />
            </button>

            {locationDropdownOpen && (
              <div className="absolute top-full left-0 pt-2 w-72 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="p-2 rounded-2xl shadow-xl border border-slate-200 bg-white/98 backdrop-blur-xl">
                  <div className="px-3 py-2 text-[10px] uppercase font-bold text-slate-500 tracking-wider border-b border-slate-100">
                    Delhi NCR Service Corridors
                  </div>
                  <div className="py-1">
                    {locations.map((loc) => (
                      <Link
                        key={loc.name}
                        href={loc.href}
                        className="block px-3 py-2.5 rounded-xl hover:bg-sky-50 transition-all group"
                      >
                        <div className="text-sm font-bold text-slate-900 group-hover:text-electric-600 flex items-center justify-between">
                          <span>{loc.name}</span>
                          <span className="text-[10px] text-brand-orange uppercase font-semibold">View →</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                          {loc.label}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Header CTAs */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          {/* Direct Phone Call */}
          <a
            href={COMPANY_INFO.phoneTel}
            className="flex items-center gap-2 text-xs xl:text-sm font-semibold text-slate-800 hover:text-electric-600 transition-colors py-2 px-3 xl:px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 border border-slate-200 whitespace-nowrap"
          >
            <div className="w-6 h-6 rounded-full bg-electric-500/15 flex items-center justify-center text-electric-600 shrink-0">
              <FiPhoneCall className="text-xs text-brand-orange" />
            </div>
            <span>{COMPANY_INFO.phone}</span>
          </a>

          {/* WhatsApp Quick Trigger */}
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp"
            className="hidden 2xl:flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white border border-emerald-200 transition-all shadow-sm"
          >
            <FaWhatsapp className="text-lg" />
          </a>

          {/* Prominent Orange CTA */}
          <a
            href="#contact"
            className="px-4 xl:px-6 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs xl:text-sm shadow-md shadow-brand-orange/20 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
          >
            Get Free Inspection
          </a>
        </div>

        {/* Mobile Header Toggle */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href={COMPANY_INFO.phoneTel}
            aria-label="Call RoofShield"
            className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-brand-orange border border-slate-200"
          >
            <FiPhoneCall className="text-sm" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-xl text-slate-800 hover:text-slate-900 bg-slate-100 border border-slate-200"
          >
            {mobileMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bg-white/98 backdrop-blur-2xl border-b border-slate-200 shadow-2xl py-6 px-6 space-y-4 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-2.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-900 py-1"
            >
              Home
            </Link>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base text-slate-700 hover:text-electric-600 py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 border-t border-slate-200">
              <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                Service Corridors
              </span>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {locations.map((loc) => (
                  <Link
                    key={loc.name}
                    href={loc.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 hover:text-electric-600"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-center shadow-md shadow-brand-orange/20 text-sm"
              >
                Get Free Inspection
              </a>

              <a
                href={COMPANY_INFO.phoneTel}
                className="w-full py-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 font-semibold text-center flex items-center justify-center gap-2 text-sm"
              >
                <FiPhoneCall className="text-brand-orange" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
