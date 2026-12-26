import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { requirePermission, recordAudit } from "@/lib/admin-auth";
import { parseBlogInput, replaceBlogTags } from "@/lib/blog-admin";

export async function GET(request: Request) {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  const params = new URL(request.url).searchParams;
  const page = Math.max(1, Number(params.get("page")) || 1);
  const limit = Math.max(10, Math.min(50, Number(params.get("limit")) || 20));
  const search = (params.get("q") || "").trim().slice(0, 120);
  const status = params.get("status");
  const replacements: Record<string, string | number> = { limit, offset: (page - 1) * limit };
  const conditions = ["b.deleted_at IS NULL"];
  if (search) { conditions.push("(b.title ILIKE :search OR b.slug ILIKE :search)"); replacements.search = `%${search}%`; }
  if (status === "draft" || status === "published") { conditions.push("b.status=:status"); replacements.status = status; }
  const where = conditions.join(" AND ");
  const [countRows, blogs] = await Promise.all([
    sequelize.query<{ total: string }>(`SELECT count(*) AS total FROM blogs b WHERE ${where}`, { replacements, type: QueryTypes.SELECT }),
    sequelize.query<Record<string, unknown>>(
      `SELECT b.id,b.title,b.slug,b.excerpt,b.featured_image AS "featuredImage",b.image_alt AS "imageAlt",
        b.seo_title AS "seoTitle",b.meta_description AS "metaDescription",b.canonical_url AS "canonicalUrl",b.og_image AS "ogImage",
        b.status,b.scheduled_at AS "scheduledAt",b.published_at AS "publishedAt",b.created_at AS "createdAt",b.updated_at AS "updatedAt",
        b.category_id AS "categoryId",c.name AS "categoryName",u.name AS "authorName"
       FROM blogs b LEFT JOIN blog_categories c ON c.id=b.category_id LEFT JOIN users u ON u.id=b.author_id
       WHERE ${where} ORDER BY coalesce(b.updated_at,b.created_at) DESC LIMIT :limit OFFSET :offset`,
      { replacements, type: QueryTypes.SELECT },
    ),
  ]);
  const ids = blogs.map((blog) => String(blog.id));
  const tagRows = ids.length ? await sequelize.query<{ blog_id: string; id: string; name: string }>(
    `SELECT m.blog_id,t.id,t.name FROM blog_tag_mappings m JOIN blog_tags t ON t.id=m.tag_id WHERE m.blog_id IN (:ids) ORDER BY t.name`,
    { replacements: { ids }, type: QueryTypes.SELECT },
  ) : [];
  const byBlog = new Map<string, { id: string; name: string }[]>();
  for (const tag of tagRows) byBlog.set(tag.blog_id, [...(byBlog.get(tag.blog_id) || []), { id: tag.id, name: tag.name }]);
  const items = blogs.map((blog) => ({ ...blog, tags: byBlog.get(String(blog.id)) || [] }));
  const total = Number(countRows[0]?.total || 0);
  return Response.json({ blogs: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}

export async function POST(request: Request) {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return Response.json({ message: "Invalid blog data." }, { status: 400 });
  const input = parseBlogInput(body);
  if (typeof input === "string") return Response.json({ message: input }, { status: 400 });
  const transaction = await sequelize.transaction();
  try {
    const rows = await sequelize.query<{ id: string }>(
      `INSERT INTO blogs(author_id,title,slug,excerpt,content,featured_image,image_alt,category_id,seo_title,meta_description,canonical_url,og_image,faq_schema,status,scheduled_at,published_at)
       VALUES (:authorId,:title,:slug,:excerpt,:content,:featuredImage,:imageAlt,:categoryId,:seoTitle,:metaDescription,:canonicalUrl,:ogImage,CAST(:faqSchema AS jsonb),:status,:scheduledAt,:publishedAt) RETURNING id`,
      { replacements: { ...input, authorId: access.identity!.id, faqSchema: JSON.stringify(input.faqSchema), publishedAt: input.status === "published" ? new Date() : null }, type: QueryTypes.SELECT, transaction },
    );
    const id = rows[0].id;
    await replaceBlogTags(id, input.tags, transaction);
    await transaction.commit();
    try {
      await recordAudit(access.identity!.id, "blog.created", "blog", id, { title: input.title, status: input.status });
    } catch (auditError) {
      console.error("Blog create succeeded, but audit logging failed.", auditError);
    }
    return Response.json({ id, slug: input.slug }, { status: 201 });
  } catch (error) {
    await transaction.rollback().catch(() => undefined);
    const pgError = error as { original?: { code?: string; message?: string }; message?: string };
    if (pgError.original?.code === "23505") return Response.json({ message: "That blog slug is already in use. Choose another slug." }, { status: 409 });
    console.error("Blog create failed.", error);
    const detail = process.env.NODE_ENV === "development" ? pgError.original?.message || pgError.message : undefined;
    return Response.json({ message: "Could not save this blog post. Please try again.", ...(detail ? { detail } : {}) }, { status: 500 });
  }
}
