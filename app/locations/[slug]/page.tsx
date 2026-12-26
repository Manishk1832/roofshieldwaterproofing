import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getLocationBySlug,
  ALL_LOCATION_SLUGS,
} from "@/lib/locationData";
import LocationPageTemplate from "@/components/locations/LocationPageTemplate";

interface DynamicLocationProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return ALL_LOCATION_SLUGS.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: DynamicLocationProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return {
      title: "Location Not Found | RoofShield",
    };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    keywords: location.keywords,
    alternates: {
      canonical: `https://roofshield.in${location.routePath}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `https://roofshield.in${location.routePath}`,
      siteName: "RoofShield Waterproofing Solutions",
      type: "website",
      images: [
        {
          url: "/images/hero-poster.svg",
          width: 1200,
          height: 630,
          alt: location.heroHeadline,
        },
      ],
    },
  };
}

export default async function DynamicLocationPage({
  params,
}: DynamicLocationProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return <LocationPageTemplate location={location} />;
}
