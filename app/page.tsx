import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  BrandStrip,
  Faq,
  FinalCta,
  Hero,
  Industries,
  ProblemSolution,
  Process,
  Projects,
  Services,
  Trust,
  WarrantyVerify,
  WhyUs,
} from "@/components/sections/HomeSections";
import GallerySection from "@/components/sections/GallerySection";
import AllServices from "@/components/sections/AllServices";
import BeforeAfter from "@/components/sections/BeforeAfter";
import SocialSection from "@/components/sections/SocialSection";
import DrFixitShowcase from "@/components/sections/DrFixitShowcase";
import GoogleMapSection from "@/components/sections/GoogleMapSection";
import ContactSection from "@/components/sections/ContactSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MobileCallBar from "@/components/ui/MobileCallBar";
import { COMPANY_INFO } from "@/lib/datas";

export const metadata: Metadata = {
  title: "RoofShield Waterproofing Solutions | Noida, Ghaziabad & Delhi NCR",
  description:
    "Advanced roof, terrace, wall seepage, basement, and industrial waterproofing engineering. Inspection-led diagnostics, elastomeric PU membranes, and PU injection grouting across Delhi NCR.",
  keywords: [
    "Roof waterproofing Noida",
    "Terrace waterproofing Ghaziabad",
    "Wall seepage treatment Delhi NCR",
    "PU injection grouting",
    "Basement waterproofing Delhi NCR",
    "Industrial waterproofing services",
    "Waterproofing contractor Noida",
  ],
  alternates: {
    canonical: "https://roofshieldwaterproofing.com",
  },
  openGraph: {
    title: "RoofShield Waterproofing Solutions | Advanced Waterproofing Engineering",
    description:
      "Protecting Every Roof. Building a Stronger Tomorrow. Professional waterproofing solutions across Noida, Ghaziabad, and Delhi NCR.",
    url: "https://roofshieldwaterproofing.com",
    siteName: "RoofShield Waterproofing Solutions",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-poster.svg",
        width: 1200,
        height: 630,
        alt: "RoofShield Waterproofing Solutions",
      },
    ],
  },
};

export default function HomePage() {
  // Structured Data (JSON-LD) for LocalBusiness & Organization
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${COMPANY_INFO.websiteUrl}/#organization`,
        "name": COMPANY_INFO.fullName,
        "url": COMPANY_INFO.websiteUrl,
        "logo": `${COMPANY_INFO.websiteUrl}${COMPANY_INFO.logoPath}`,
        "telephone": COMPANY_INFO.phone,
        "slogan": COMPANY_INFO.tagline,
        "areaServed": [
          { "@type": "City", "name": "Noida" },
          { "@type": "City", "name": "Ghaziabad" },
          { "@type": "City", "name": "Delhi" },
          { "@type": "City", "name": "Gurugram" },
          { "@type": "City", "name": "Greater Noida" }
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": COMPANY_INFO.phone,
          "contactType": "customer service",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": `${COMPANY_INFO.websiteUrl}/#localbusiness`,
        "name": COMPANY_INFO.fullName,
        "telephone": COMPANY_INFO.phone,
        "priceRange": "₹₹",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, Bank Transfer, UPI",
        "areaServed": ["Noida", "Ghaziabad", "Delhi", "Gurugram", "Greater Noida"],
        "openingHours": "Mo-Sa 08:00-19:30",
        "hasMap": COMPANY_INFO.googleBusinessUrl,
        "sameAs": [COMPANY_INFO.googleBusinessUrl, COMPANY_INFO.facebookUrl, COMPANY_INFO.instagramUrl, COMPANY_INFO.youtubeUrl]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="relative flex-grow">
        {/* Homepage UI designed from scratch (HomeSections.tsx).
            Gallery, map and the lead form keep their existing logic. */}
        <Hero />
        <BrandStrip />
        <Trust />
        <BeforeAfter />
        <Services />
        <AllServices />
        <ProblemSolution />
        <Process />
        <Industries />
        <Projects />
        <GallerySection />
        <WhyUs />
        <Faq />
        <WarrantyVerify />
        <GoogleMapSection />
        <DrFixitShowcase />
        <SocialSection />
        <FinalCta />
        <ContactSection defaultLocation="Noida" sourceSlug="homepage" />
      </main>

      <Footer />

      {/* Floating Triggers */}
      <WhatsAppButton />
      <MobileCallBar />
    </>
  );
}
