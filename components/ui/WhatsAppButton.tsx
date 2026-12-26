"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { COMPANY_INFO } from "@/lib/datas";

export default function WhatsAppButton() {
  return (
    <aside
      aria-label="Direct messaging contact"
      className="fixed bottom-6 right-6 z-40 hidden sm:block"
    >
      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with RoofShield on WhatsApp (${COMPANY_INFO.phone})`}
        className="relative group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl shadow-emerald-950/60 transition-all duration-300 transform hover:scale-105 active:scale-95"
      >
        {/* Pulsing glow aura */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping opacity-60 pointer-events-none" />

        <div className="relative w-6 h-6 flex items-center justify-center">
          <FaWhatsapp className="text-xl" />
        </div>

        <span className="relative tracking-wide">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
}
