import { MetadataRoute } from "next";
import { connection } from "next/server";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { LOCATIONS } from "@/lib/locationData";
import { AREA_LOCATIONS } from "@/lib/areaLocationData";
import { ALL_SERVICES } from "@/lib/services-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const baseUrl = "https://roofshieldwaterproofing.com";
  const currentDate = new Date();

  // Root Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  // Company pages
  routes.push(
    { url: `${baseUrl}/about-us`, lastModified: currentDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact-us`, lastModified: currentDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified: currentDate, changeFrequency: "yearly", priority: 0.3 },
  );

  // Location Pages
  Object.values(LOCATIONS).forEach((loc) => {
    routes.push({
      url: `${baseUrl}${loc.routePath}`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  });

  // Service-areas index + area-cluster pages (sectors/localities)
  routes.push({ url: `${baseUrl}/locations`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.85 });
  AREA_LOCATIONS.forEach((loc) => {
    routes.push({
      url: `${baseUrl}${loc.routePath}`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: loc.slug === "ghaziabad" || loc.slug === "east-delhi" ? 0.9 : 0.8,
    });
  });

  // Services index + one SEO page per service
  routes.push({ url: `${baseUrl}/services`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.9 });
  ALL_SERVICES.forEach((service) => routes.push({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  let blogPosts: { slug: string; updatedAt: Date }[] = [];
  try {
    blogPosts = await sequelize.query<{ slug: string; updatedAt: Date }>(
      `SELECT slug,updated_at AS "updatedAt" FROM blogs
       WHERE status='published' AND deleted_at IS NULL AND (scheduled_at IS NULL OR scheduled_at<=now())`,
      { type: QueryTypes.SELECT },
    );
  } catch {
    // Database unavailable: still serve every static route to search engines.
    blogPosts = [];
  }
  routes.push({ url: `${baseUrl}/blog`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.6 });
  blogPosts.forEach((post) => routes.push({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return routes;
}
