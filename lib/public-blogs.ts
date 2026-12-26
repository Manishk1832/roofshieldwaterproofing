import { connection } from "next/server";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";

export type PublicBlog = {
  id: string; title: string; slug: string; excerpt: string | null; content: string;
  featuredImage: string | null; imageAlt: string | null; seoTitle: string | null;
  metaDescription: string | null; publishedAt: string; authorName: string | null;
};

export type PublicBlogCard = Omit<PublicBlog, "content">;

export async function getPublishedBlogs(): Promise<PublicBlogCard[]> {
  await connection();
  return sequelize.query<PublicBlog>(
    `SELECT b.id,b.title,b.slug,b.excerpt,b.featured_image AS "featuredImage",b.image_alt AS "imageAlt",
      b.seo_title AS "seoTitle",b.meta_description AS "metaDescription",b.published_at AS "publishedAt",u.name AS "authorName"
     FROM blogs b LEFT JOIN users u ON u.id=b.author_id
     WHERE b.status='published' AND b.deleted_at IS NULL AND (b.scheduled_at IS NULL OR b.scheduled_at<=now())
     ORDER BY b.published_at DESC NULLS LAST LIMIT 100`,
    { type: QueryTypes.SELECT },
  );
}

export async function getPublishedBlog(slug: string) {
  await connection();
  const rows = await sequelize.query<PublicBlog>(
    `SELECT b.id,b.title,b.slug,b.excerpt,b.content,b.featured_image AS "featuredImage",b.image_alt AS "imageAlt",
      b.seo_title AS "seoTitle",b.meta_description AS "metaDescription",b.published_at AS "publishedAt",u.name AS "authorName"
     FROM blogs b LEFT JOIN users u ON u.id=b.author_id
     WHERE b.slug=:slug AND b.status='published' AND b.deleted_at IS NULL AND (b.scheduled_at IS NULL OR b.scheduled_at<=now()) LIMIT 1`,
    { replacements: { slug }, type: QueryTypes.SELECT },
  );
  return rows[0] || null;
}
