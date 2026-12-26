import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";

export async function GET() {
  try {
    const images = await sequelize.query<Record<string, unknown>>(
      `SELECT id, image_url AS "imageUrl", caption, alt_text AS "altText"
       FROM gallery_images ORDER BY created_at DESC LIMIT 24`,
      { type: QueryTypes.SELECT },
    );
    return Response.json({ images }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Gallery could not be loaded.", error);
    return Response.json({ images: [] }, { status: 503 });
  }
}
