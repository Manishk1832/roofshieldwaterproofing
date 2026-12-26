import { compare } from "bcryptjs";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { createAdminSession, getAdminIdentity, type AdminIdentity } from "@/lib/admin-auth";

export async function GET() {
  const user = await getAdminIdentity();
  return user ? Response.json({ user }) : Response.json({ message: "Sign in required." }, { status: 401 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { email?: unknown; password?: unknown };
    if (typeof body.email !== "string" || typeof body.password !== "string" || body.email.length > 254 || body.password.length > 200) {
      return Response.json({ message: "Enter a valid email and password." }, { status: 400 });
    }
    if (!process.env.DATABASE_URL) {
      return Response.json({ message: "PostgreSQL is not configured. Set DATABASE_URL in .env or .env.local, then restart the Next.js dev server and run the database migration and seed commands." }, { status: 503 });
    }
    await sequelize.authenticate();
    const users = await sequelize.query<AdminIdentity & { password_hash: string }>(
      `SELECT u.id, u.name, u.email, u.password_hash, r.name AS role, r.permissions
       FROM users u JOIN roles r ON r.id=u.role_id
       WHERE lower(u.email)=lower(:email) AND u.active=true AND u.deleted_at IS NULL LIMIT 1`,
      { replacements: { email: body.email.trim() }, type: QueryTypes.SELECT },
    );
    const user = users[0];
    const valid = user ? await compare(body.password, user.password_hash) : false;
    if (!user || !valid) return Response.json({ message: "Email or password is incorrect." }, { status: 401 });
    const identity: AdminIdentity = { id: user.id, name: user.name, email: user.email, role: user.role, permissions: user.permissions };
    await createAdminSession(identity);
    await sequelize.query("UPDATE users SET last_login_at=now() WHERE id=:id", { replacements: { id: user.id } });
    return Response.json({ user: identity });
  } catch (error) {
    console.error("[Admin login]", error instanceof Error ? error.message : "Unknown error");
    if (process.env.NODE_ENV !== "production") {
      const value = error as { original?: { code?: string }; parent?: { code?: string }; code?: string };
      const code = value.original?.code || value.parent?.code || value.code;
      if (code === "28P01" || code === "28000") {
        return Response.json({ message: "PostgreSQL rejected the DATABASE_URL credentials. Update the password in .env.local, restart the dev server, then run the database migration and seed commands." }, { status: 503 });
      }
      if (code === "3D000") {
        return Response.json({ message: "The database named in DATABASE_URL does not exist. Create it in PostgreSQL, then run the database migration and seed commands." }, { status: 503 });
      }
      if (code === "42P01") {
        return Response.json({ message: "The RoofShield database schema is missing. Run the database migration and seed commands." }, { status: 503 });
      }
      if (code === "ECONNREFUSED") {
        return Response.json({ message: "Could not connect to PostgreSQL. Check that the service is running and DATABASE_URL has the correct host and port." }, { status: 503 });
      }
      if (error instanceof Error && error.message.includes("client password must be a string")) {
        return Response.json({ message: "DATABASE_URL is missing the PostgreSQL password. Add it to the connection URL in .env, then restart the dev server." }, { status: 503 });
      }
    }
    return Response.json({ message: "Admin sign in is temporarily unavailable." }, { status: 503 });
  }
}

export async function DELETE() {
  const { cookies } = await import("next/headers");
  (await cookies()).delete("roofshield_admin");
  return Response.json({ success: true });
}
