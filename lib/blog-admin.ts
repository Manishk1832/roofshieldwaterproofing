import { QueryTypes, Transaction } from "sequelize";
import { sequelize } from "@/lib/db";

export type BlogInput = {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featuredImage: string | null;
  imageAlt: string | null;
  categoryId: string | null;
  seoTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  ogImage: string | null;
  status: "draft" | "published";
  scheduledAt: Date | null;
  faqSchema: unknown[];
  tags: string[];
};

export function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 260);
}

export function parseBlogInput(body: Record<string, unknown>): BlogInput | string {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (title.length < 3 || title.length > 240) return "Title must be between 3 and 240 characters.";
  const slug = slugify(typeof body.slug === "string" && body.slug.trim() ? body.slug : title);
  if (!slug) return "Enter a valid title or URL slug.";
  const content = typeof body.content === "string" ? body.content : "";
  if (content.length > 200_000) return "Blog content is too long.";
  const status = body.status === "published" ? "published" : "draft";
  let scheduledAt: Date | null = null;
  if (typeof body.scheduledAt === "string" && body.scheduledAt) {
    scheduledAt = new Date(body.scheduledAt);
    if (Number.isNaN(scheduledAt.getTime())) return "Scheduled publication date is invalid.";
  }
  const tags = Array.isArray(body.tags) ? [...new Set(body.tags.filter((tag): tag is string => typeof tag === "string").map((tag) => tag.trim().slice(0, 80)).filter(Boolean))].slice(0, 12) : [];
  const faqSchema = Array.isArray(body.faqSchema) ? body.faqSchema.slice(0, 30) : [];
  const optionalText = (value: unknown, maxLength: number) => typeof value === "string" && value.trim() ? value.trim().slice(0, maxLength) : null;
  const categoryId = optionalText(body.categoryId, 36);
  if (categoryId && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(categoryId)) return "Select a valid blog category.";
  return {
    title, slug, excerpt: optionalText(body.excerpt, 500), content,
    featuredImage: optionalText(body.featuredImage, 2000), imageAlt: optionalText(body.imageAlt, 240), categoryId,
    seoTitle: optionalText(body.seoTitle, 240), metaDescription: optionalText(body.metaDescription, 320),
    canonicalUrl: optionalText(body.canonicalUrl, 2000), ogImage: optionalText(body.ogImage, 2000),
    status, scheduledAt, faqSchema, tags,
  };
}

export async function replaceBlogTags(blogId: string, tags: string[], transaction: Transaction) {
  await sequelize.query("DELETE FROM blog_tag_mappings WHERE blog_id=:blogId", { replacements: { blogId }, transaction });
  for (const name of tags) {
    const slug = slugify(name);
    if (!slug) continue;
    const rows = await sequelize.query<{ id: string }>(
      `INSERT INTO blog_tags(name,slug) VALUES (:name,:slug)
       ON CONFLICT(name) DO UPDATE SET name=EXCLUDED.name RETURNING id`,
      { replacements: { name, slug }, type: QueryTypes.SELECT, transaction },
    );
    await sequelize.query("INSERT INTO blog_tag_mappings(blog_id,tag_id) VALUES (:blogId,:tagId) ON CONFLICT DO NOTHING", {
      replacements: { blogId, tagId: rows[0].id }, transaction,
    });
  }
}

