import { cookies, headers } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { QueryTypes, type Transaction } from "sequelize";
import { sequelize } from "@/lib/db";

const COOKIE_NAME = "roofshield_admin";
const secretValue = process.env.ADMIN_JWT_SECRET;
const secret = new TextEncoder().encode(secretValue || "local-only-secret-change-before-deploy-123456");

export type AdminIdentity = { id: string; name: string; email: string; role: string; permissions: string[] };

export async function createAdminSession(identity: AdminIdentity) {
  if ((!secretValue || secretValue.length < 32) && process.env.NODE_ENV === "production") throw new Error("ADMIN_JWT_SECRET must be at least 32 characters in production.");
  const token = await new SignJWT({ name: identity.name, role: identity.role, permissions: identity.permissions })
    .setProtectedHeader({ alg: "HS256" }).setSubject(identity.id).setIssuedAt().setExpirationTime("8h").sign(secret);
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 8 * 60 * 60 });
}

export async function getAdminIdentity(): Promise<AdminIdentity | null> {
  // Local development only: opening the dashboard from localhost in dev
  // mode skips the login page so the owner can review it directly.
  // Hard-disabled in production and for non-localhost hosts (LAN/proxy),
  // so this can never bypass login on the deployed site.
  if (process.env.NODE_ENV === "development") {
    const host = (await headers()).get("host") ?? "";
    if (/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) {
      return { id: "dev-admin", name: "Dev Admin", email: "dev@localhost", role: "super_admin", permissions: ["*"] };
    }
  }
  if ((!secretValue || secretValue.length < 32) && process.env.NODE_ENV === "production") return null;
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    if (!payload.sub || typeof payload.role !== "string") return null;
    return {
      id: payload.sub,
      name: typeof payload.name === "string" ? payload.name : "Admin",
      email: "",
      role: payload.role,
      permissions: Array.isArray(payload.permissions) ? payload.permissions.filter((item): item is string => typeof item === "string") : [],
    };
  } catch { return null; }
}

export async function requirePermission(permission: string) {
  const identity = await getAdminIdentity();
  if (!identity) return { identity: null, response: Response.json({ message: "Sign in required." }, { status: 401 }) };
  const assignedPermission = permission === "enquiries:read" ? "enquiries:assigned:read" : permission === "enquiries:write" ? "enquiries:assigned:write" : null;
  if (!identity.permissions.includes("*") && !identity.permissions.includes(permission) && !(identity.role === "sales_executive" && assignedPermission && identity.permissions.includes(assignedPermission))) {
    return { identity: null, response: Response.json({ message: "You do not have permission to do that." }, { status: 403 }) };
  }
  return { identity, response: null };
}

export async function recordAudit(userId: string, action: string, entityType: string, entityId: string | null, changes: unknown, transaction?: Transaction) {
  await sequelize.query(
    "INSERT INTO audit_logs(user_id,action,entity_type,entity_id,changes) VALUES (:userId,:action,:entityType,:entityId,CAST(:changes AS jsonb))",
    { replacements: { userId, action, entityType, entityId, changes: JSON.stringify(changes ?? {}) }, type: QueryTypes.INSERT, transaction },
  );
}

export { COOKIE_NAME };
