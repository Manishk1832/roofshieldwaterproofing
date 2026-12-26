import { MetadataRoute } from "next";
import { connection } from "next/server";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { LOCATIONS } from "@/lib/locationData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const baseUrl = "https://roofshield.in";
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

  // Location Pages
  Object.values(LOCATIONS).forEach((loc) => {
    routes.push({
      url: `${baseUrl}${loc.routePath}`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  });

  const blogPosts = await sequelize.query<{ slug: string; updatedAt: Date }>(
    `SELECT slug,updated_at AS "updatedAt" FROM blogs
     WHERE status='published' AND deleted_at IS NULL AND (scheduled_at IS NULL OR scheduled_at<=now())`,
    { type: QueryTypes.SELECT },
  );
  routes.push({ url: `${baseUrl}/blog`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.6 });
  blogPosts.forEach((post) => routes.push({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return routes;
}
