import React from "react";
import type { Metadata } from "next";
import { LOCATIONS } from "@/lib/locationData";
import LocationPageTemplate from "@/components/locations/LocationPageTemplate";

const location = LOCATIONS.delhi;

export const metadata: Metadata = {
  title: location.metaTitle,
  description: location.metaDescription,
  keywords: location.keywords,
  alternates: {
    canonical: `https://roofshieldwaterproofing.com${location.routePath}`,
  },
  openGraph: {
    title: location.metaTitle,
    description: location.metaDescription,
    url: `https://roofshieldwaterproofing.com${location.routePath}`,
    siteName: "RoofShield Waterproofing Solutions",
    type: "website",
    images: [
      {
        url: "/images/site/facade.jpg",
        width: 1200,
        height: 630,
        alt: location.heroHeadline,
      },
    ],
  },
};

export default function DelhiLocationPage() {
  return <LocationPageTemplate location={location} />;
}
