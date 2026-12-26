"use client";

import React from "react";
import { FiPhoneCall, FiCalendar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { COMPANY_INFO } from "@/lib/datas";

export default function MobileCallBar() {
  return (
    <nav
      aria-label="Mobile quick contact bar"
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-2.5 sm:hidden flex items-center justify-between gap-2 shadow-xl"
    >
      <a
        href={COMPANY_INFO.phoneTel}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs"
      >
        <FiPhoneCall className="text-brand-orange text-sm" />
        <span>Call Now</span>
      </a>

      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md"
      >
        <FaWhatsapp className="text-sm" />
        <span>WhatsApp</span>
      </a>

      <a
        href="#contact"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-brand-orange text-white font-bold text-xs shadow-md"
      >
        <FiCalendar className="text-sm" />
        <span>Inspection</span>
      </a>
    </nav>
  );
}
