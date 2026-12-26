import { createHash } from "node:crypto";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { recordAudit, requirePermission } from "@/lib/admin-auth";

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const CLOUDINARY_FOLDER = "roofshield/gallery";

function cloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

function sign(params: Record<string, string>, secret: string) {
  const payload = Object.keys(params).sort().map((key) => `${key}=${params[key]}`).join("&");
  return createHash("sha1").update(`${payload}${secret}`).digest("hex");
}

export async function GET() {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  try {
    const images = await sequelize.query<Record<string, unknown>>(
      `SELECT id, image_url AS "imageUrl", caption, alt_text AS "altText", created_at AS "createdAt"
       FROM gallery_images ORDER BY created_at DESC`,
      { type: QueryTypes.SELECT },
    );
    return Response.json({ images });
  } catch (error) {
    console.error("Admin gallery could not be loaded.", error);
    return Response.json({ message: "Gallery storage is unavailable. Check DATABASE_URL and run npm run db:migrate." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  const config = cloudinaryConfig();
  if (!config) return Response.json({ message: "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET." }, { status: 503 });

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  const caption = String(form?.get("caption") || "").trim().slice(0, 240);
  const altText = String(form?.get("altText") || caption).trim().slice(0, 240);
  if (!(file instanceof File)) return Response.json({ message: "Choose an image to upload." }, { status: 400 });
  if (!ALLOWED_TYPES.has(file.type)) return Response.json({ message: "Upload a JPG, PNG, WebP, or AVIF image." }, { status: 400 });
  if (file.size > MAX_UPLOAD_BYTES) return Response.json({ message: "Images must be 8 MB or smaller." }, { status: 400 });

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signedParams = { folder: CLOUDINARY_FOLDER, timestamp };
  const uploadForm = new FormData();
  uploadForm.set("file", new Blob([await file.arrayBuffer()], { type: file.type }), file.name);
  uploadForm.set("api_key", config.apiKey);
  uploadForm.set("timestamp", timestamp);
  uploadForm.set("folder", CLOUDINARY_FOLDER);
  uploadForm.set("signature", sign(signedParams, config.apiSecret));

  const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`, { method: "POST", body: uploadForm });
  const uploaded = await uploadResponse.json().catch(() => null) as { secure_url?: string; public_id?: string; error?: { message?: string } } | null;
  if (!uploadResponse.ok || !uploaded?.secure_url || !uploaded.public_id) {
    console.error("Cloudinary upload failed.", uploaded?.error?.message || uploadResponse.statusText);
    return Response.json({ message: "Cloudinary could not upload this image. Please try again." }, { status: 502 });
  }

  try {
    const rows = await sequelize.query<{ id: string }>(
      `INSERT INTO gallery_images(image_url,public_id,caption,alt_text,uploaded_by)
       VALUES (:imageUrl,:publicId,:caption,:altText,:uploadedBy) RETURNING id`,
      { replacements: { imageUrl: uploaded.secure_url, publicId: uploaded.public_id, caption, altText, uploadedBy: access.identity!.id }, type: QueryTypes.SELECT },
    );
    const id = rows[0].id;
    await recordAudit(access.identity!.id, "gallery.image_uploaded", "gallery_image", id, { caption, publicId: uploaded.public_id }).catch((error) => console.error("Gallery upload audit failed.", error));
    return Response.json({ image: { id, imageUrl: uploaded.secure_url, caption, altText } }, { status: 201 });
  } catch (error) {
    console.error("Gallery image metadata could not be saved.", error);
    return Response.json({ message: "The image uploaded, but its gallery record could not be saved." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const access = await requirePermission("content:write");
  if (access.response) return access.response;
  const id = new URL(request.url).searchParams.get("id");
  if (!id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return Response.json({ message: "Choose a valid gallery image." }, { status: 400 });
  const [image] = await sequelize.query<{ id: string; public_id: string }>(
    "SELECT id, public_id FROM gallery_images WHERE id=:id", { replacements: { id }, type: QueryTypes.SELECT },
  );
  if (!image) return Response.json({ message: "Gallery image not found." }, { status: 404 });
  const config = cloudinaryConfig();
  if (!config) return Response.json({ message: "Cloudinary is not configured." }, { status: 503 });
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signature = sign({ public_id: image.public_id, timestamp }, config.apiSecret);
  const body = new FormData();
  body.set("public_id", image.public_id);
  body.set("api_key", config.apiKey);
  body.set("timestamp", timestamp);
  body.set("signature", signature);
  const cloudResponse = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/destroy`, { method: "POST", body });
  const result = await cloudResponse.json().catch(() => null) as { result?: string } | null;
  if (!cloudResponse.ok || (result?.result !== "ok" && result?.result !== "not found")) return Response.json({ message: "Cloudinary could not delete this image. Please try again." }, { status: 502 });
  await sequelize.query("DELETE FROM gallery_images WHERE id=:id", { replacements: { id }, type: QueryTypes.DELETE });
  await recordAudit(access.identity!.id, "gallery.image_deleted", "gallery_image", id, { publicId: image.public_id }).catch((error) => console.error("Gallery delete audit failed.", error));
  return Response.json({ deleted: true });
}
