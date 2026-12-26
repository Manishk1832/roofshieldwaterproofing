import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { requirePermission, recordAudit } from "@/lib/admin-auth";
import { parseBlogInput, replaceBlogTags } from "@/lib/blog-admin";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  const { id } = await context.params;
  const rows = await sequelize.query<Record<string, unknown>>(
    `SELECT b.id,b.title,b.slug,b.excerpt,b.content,b.featured_image AS "featuredImage",b.image_alt AS "imageAlt",
      b.category_id AS "categoryId",b.seo_title AS "seoTitle",b.meta_description AS "metaDescription",b.canonical_url AS "canonicalUrl",
      b.og_image AS "ogImage",b.faq_schema AS "faqSchema",b.status,b.scheduled_at AS "scheduledAt",b.published_at AS "publishedAt",
      b.created_at AS "createdAt",b.updated_at AS "updatedAt",c.name AS "categoryName"
     FROM blogs b LEFT JOIN blog_categories c ON c.id=b.category_id WHERE b.id=:id AND b.deleted_at IS NULL LIMIT 1`,
    { replacements: { id }, type: QueryTypes.SELECT },
  );
  if (!rows[0]) return Response.json({ message: "Blog post not found." }, { status: 404 });
  const tags = await sequelize.query<{ id: string; name: string }>(
    "SELECT t.id,t.name FROM blog_tag_mappings m JOIN blog_tags t ON t.id=m.tag_id WHERE m.blog_id=:id ORDER BY t.name",
    { replacements: { id }, type: QueryTypes.SELECT },
  );
  return Response.json({ blog: { ...rows[0], tags } });
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  const { id } = await context.params;
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return Response.json({ message: "Invalid blog data." }, { status: 400 });
  const input = parseBlogInput(body);
  if (typeof input === "string") return Response.json({ message: input }, { status: 400 });
  const transaction = await sequelize.transaction();
  try {
    const rows = await sequelize.query<{ id: string }>(
      `UPDATE blogs SET title=:title,slug=:slug,excerpt=:excerpt,content=:content,featured_image=:featuredImage,image_alt=:imageAlt,
        category_id=:categoryId,seo_title=:seoTitle,meta_description=:metaDescription,canonical_url=:canonicalUrl,og_image=:ogImage,
        faq_schema=CAST(:faqSchema AS jsonb),status=:status,scheduled_at=:scheduledAt,
        published_at=CASE WHEN :status = 'published' THEN coalesce(published_at,now()) ELSE published_at END,updated_at=now()
       WHERE id=:id AND deleted_at IS NULL RETURNING id`,
      { replacements: { ...input, id, faqSchema: JSON.stringify(input.faqSchema) }, type: QueryTypes.SELECT, transaction },
    );
    if (!rows[0]) { await transaction.rollback(); return Response.json({ message: "Blog post not found." }, { status: 404 }); }
    await replaceBlogTags(id, input.tags, transaction);
    await transaction.commit();
    try {
      await recordAudit(access.identity!.id, "blog.updated", "blog", id, { title: input.title, status: input.status });
    } catch (auditError) {
      console.error("Blog update succeeded, but audit logging failed.", auditError);
    }
    return Response.json({ success: true, id, slug: input.slug });
  } catch (error) {
    await transaction.rollback().catch(() => undefined);
    const pgError = error as { original?: { code?: string; message?: string }; message?: string };
    if (pgError.original?.code === "23505") return Response.json({ message: "That blog slug is already in use. Choose another slug." }, { status: 409 });
    console.error("Blog update failed.", error);
    const detail = process.env.NODE_ENV === "development" ? pgError.original?.message || pgError.message : undefined;
    return Response.json({ message: "Could not save this blog post. Please try again.", ...(detail ? { detail } : {}) }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  const { id } = await context.params;
  const rows = await sequelize.query<{ id: string }>("UPDATE blogs SET deleted_at=now(),updated_at=now() WHERE id=:id AND deleted_at IS NULL RETURNING id", { replacements: { id }, type: QueryTypes.SELECT });
  if (!rows[0]) return Response.json({ message: "Blog post not found." }, { status: 404 });
  await recordAudit(access.identity!.id, "blog.deleted", "blog", id, {});
  return Response.json({ success: true });
}
