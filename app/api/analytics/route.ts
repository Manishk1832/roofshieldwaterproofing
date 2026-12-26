import { createHmac, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";

const visitorCookie = "roofshield_analytics";
const secret = process.env.ANALYTICS_HASH_SECRET || process.env.ADMIN_JWT_SECRET;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as null | { type?: unknown; path?: unknown; consent?: unknown; source?: unknown; medium?: unknown; campaign?: unknown };
  if (!body || body.consent !== true) return Response.json({ accepted: false });
  if (typeof body.type !== "string" || !["page_view", "cta_click", "phone_click", "whatsapp_click", "form_start", "form_submit"].includes(body.type)) return Response.json({ message: "Invalid event." }, { status: 400 });
  const path = typeof body.path === "string" ? body.path.slice(0, 500) : "/";
  if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api/")) return Response.json({ accepted: false });
  const requestHeaders = await headers();
  if (/bot|crawler|spider|headless/i.test(requestHeaders.get("user-agent") || "")) return Response.json({ accepted: false });
  if (!secret && process.env.NODE_ENV === "production") return Response.json({ message: "Analytics is not configured." }, { status: 503 });
  const jar = await cookies();
  const currentId = jar.get(visitorCookie)?.value;
  const rawId = currentId && /^[a-f0-9]{64}$/.test(currentId) ? currentId : randomBytes(32).toString("hex");
  const visitorHash = createHmac("sha256", secret || "local-analytics-secret").update(rawId).digest("hex");
  const referrer = requestHeaders.get("referer");
  const referrerHost = referrer ? (() => { try { return new URL(referrer).hostname.slice(0, 255); } catch { return null; } })() : null;
  const userAgent = requestHeaders.get("user-agent") || "";
  const device = /mobile|android|iphone/i.test(userAgent) ? "mobile" : /ipad|tablet/i.test(userAgent) ? "tablet" : "desktop";
  const browser = /Firefox/i.test(userAgent) ? "Firefox" : /Edg/i.test(userAgent) ? "Edge" : /Chrome/i.test(userAgent) ? "Chrome" : /Safari/i.test(userAgent) ? "Safari" : "Other";
  const session = await sequelize.transaction();
  try {
    const result = await sequelize.query<{ id: string }>(
      `INSERT INTO analytics_sessions(visitor_hash, consented) VALUES (:visitorHash,true)
       ON CONFLICT (visitor_hash) DO UPDATE SET last_seen_at=now(),consented=true RETURNING id`,
      { replacements: { visitorHash }, type: QueryTypes.SELECT, transaction: session },
    );
    const sessionId = result[0]?.id;
    if (body.type === "page_view") {
      await sequelize.query(
        `INSERT INTO page_view_events(session_id,path,referrer_host,source,medium,campaign,device_category,browser_category)
         VALUES (:sessionId,:path,:referrerHost,:source,:medium,:campaign,:device,:browser)`,
        { replacements: { sessionId, path, referrerHost, source: String(body.source || "").slice(0, 100) || null, medium: String(body.medium || "").slice(0, 100) || null, campaign: String(body.campaign || "").slice(0, 160) || null, device, browser }, transaction: session },
      );
    } else {
      await sequelize.query("INSERT INTO conversion_events(session_id,event_type,path) VALUES (:sessionId,:type,:path)", { replacements: { sessionId, type: body.type, path }, transaction: session });
    }
    await session.commit();
  } catch (error) { await session.rollback(); throw error; }
  jar.set(visitorCookie, rawId, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 180 });
  return Response.json({ accepted: true });
}

export async function DELETE() {
  const jar = await cookies();
  const rawId = jar.get(visitorCookie)?.value;
  if (rawId && secret && /^[a-f0-9]{64}$/.test(rawId)) {
    const visitorHash = createHmac("sha256", secret).update(rawId).digest("hex");
    const transaction = await sequelize.transaction();
    try {
      const rows = await sequelize.query<{ id: string }>("SELECT id FROM analytics_sessions WHERE visitor_hash=:visitorHash", {
        replacements: { visitorHash }, type: QueryTypes.SELECT, transaction,
      });
      if (rows[0]) {
        await sequelize.query("DELETE FROM page_view_events WHERE session_id=:id", { replacements: { id: rows[0].id }, transaction });
        await sequelize.query("DELETE FROM conversion_events WHERE session_id=:id", { replacements: { id: rows[0].id }, transaction });
        await sequelize.query("DELETE FROM analytics_sessions WHERE id=:id", { replacements: { id: rows[0].id }, transaction });
      }
      await transaction.commit();
    } catch (error) { await transaction.rollback(); throw error; }
  }
  jar.delete(visitorCookie);
  return Response.json({ deleted: true });
}
