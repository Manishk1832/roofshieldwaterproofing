import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLocationBySlug, ALL_LOCATION_SLUGS } from "@/lib/locationData";
import {
  getAreaLocationBySlug,
  getRelatedAreaLocations,
  AREA_LOCATION_SLUGS,
} from "@/lib/areaLocationData";
import LocationPageTemplate from "@/components/locations/LocationPageTemplate";

interface DynamicLocationProps {
  params: Promise<{ slug: string }>;
}

// Only the city + area-cluster pages below are generated; unknown slugs
// call notFound() below, so search engines never see thin location URLs.
// (No `dynamicParams` export: it is incompatible with cacheComponents.)

export async function generateStaticParams() {
  return [...ALL_LOCATION_SLUGS, ...AREA_LOCATION_SLUGS].map((slug) => ({ slug }));
}

function findLocation(slug: string) {
  return getLocationBySlug(slug) ?? getAreaLocationBySlug(slug);
}

export async function generateMetadata({ params }: DynamicLocationProps): Promise<Metadata> {
  const { slug } = await params;
  const location = findLocation(slug);

  if (!location) {
    return { title: "Location Not Found | RoofShield" };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    keywords: location.keywords,
    alternates: {
      canonical: `https://roofshieldwaterproofing.com${location.routePath}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `https://roofshield.in${location.routePath}`,
      siteName: "RoofShield Waterproofing Solutions",
      type: "website",
      images: [
        {
          url: location.image ?? "/images/site/building.jpg",
          width: 1200,
          height: 630,
          alt: location.heroHeadline,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: location.metaTitle,
      description: location.metaDescription,
    },
  };
}

export default async function DynamicLocationPage({ params }: DynamicLocationProps) {
  const { slug } = await params;
  const location = findLocation(slug);

  if (!location) {
    notFound();
  }

  const relatedLocations = location.group
    ? getRelatedAreaLocations(location)
    : undefined;

  return <LocationPageTemplate location={location} relatedLocations={relatedLocations} />;
}
