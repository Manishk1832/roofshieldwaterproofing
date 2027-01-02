import React from "react";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { FaHouse } from "react-icons/fa6";

interface BreadcrumbsProps {
  city: string;
}

export default function LocationBreadcrumbs({ city }: BreadcrumbsProps) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://roofshieldwaterproofing.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Service Corridors",
        "item": "https://roofshieldwaterproofing.com/#locations",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `Waterproofing in ${city}`,
        "item": `https://roofshieldwaterproofing.com/waterproofing-services-in-${city.toLowerCase().replace(/\s+/g, "-")}`,
      },
    ],
  };

  return (
    <nav
      aria-label="Breadcrumb navigation"
      className="bg-slate-100/80 border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-500"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto flex items-center gap-2">
        <Link
          href="/"
          className="hover:text-slate-900 flex items-center gap-1.5 transition-colors"
        >
          <FaHouse className="text-sky-600 text-xs" />
          <span>Home</span>
        </Link>
        <FiChevronRight className="text-slate-400 text-xs" />
        <span className="text-slate-500">Locations</span>
        <FiChevronRight className="text-slate-400 text-xs" />
        <span className="text-slate-900 font-semibold">{city}</span>
      </div>
    </nav>
  );
}
