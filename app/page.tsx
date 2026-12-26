import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroVideo from "@/components/sections/HeroVideo";
import TrustSection from "@/components/sections/TrustSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProblemSolutionSection from "@/components/sections/ProblemSolutionSection";
import ProcessSection from "@/components/sections/ProcessSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import GallerySection from "@/components/sections/GallerySection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ReviewsFaqSection from "@/components/sections/ReviewsFaqSection";
import BrandLogosSection from "@/components/sections/BrandLogosSection";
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
    canonical: "https://roofshield.in",
  },
  openGraph: {
    title: "RoofShield Waterproofing Solutions | Advanced Waterproofing Engineering",
    description:
      "Protecting Every Roof. Building a Stronger Tomorrow. Professional waterproofing solutions across Noida, Ghaziabad, and Delhi NCR.",
    url: "https://roofshield.in",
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
        "openingHours": "Mo-Sa 08:00-19:30"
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
        {/* Section 1: Cinematic Hero with Scroll-Controlled Video */}
        <HeroVideo />

        {/* Section 1.5: Certified Application Partners & Brand Logos Auto-Scroll */}
        <BrandLogosSection />

        {/* Section 2: Trust and Expertise */}
        <TrustSection />

        {/* Section 3: Our Waterproofing Services (6 cards) */}
        <ServicesSection />

        {/* Section 4: The Problem and Solution (Interactive Slider) */}
        <ProblemSolutionSection />

        {/* Section 5: Our Waterproofing Process (5 Steps) */}
        <ProcessSection />

        {/* Section 6: Industries We Protect (Includes Three.js 3D Scene) */}
        <IndustriesSection />

        {/* Section 7: Featured Projects and Case Studies */}
        <ProjectsSection />

        {/* Section 7.5: Recent on-site work gallery */}
        <GallerySection />

        {/* Section 8: Why Choose RoofShield */}
        <WhyChooseUsSection />

        {/* Section 9: Customer Reviews and FAQs */}
        <ReviewsFaqSection />

        {/* Interactive Google Map: 4 Regional Service Locations (Noida, Gurugram, Ghaziabad, Delhi) */}
        <GoogleMapSection />

        {/* Section 10: Contact and Lead Generation */}
        <ContactSection defaultLocation="Noida" sourceSlug="homepage" />
        
      </main>

      <Footer />

      {/* Floating Triggers */}
      <WhatsAppButton />
      <MobileCallBar />
    </>
  );
}
