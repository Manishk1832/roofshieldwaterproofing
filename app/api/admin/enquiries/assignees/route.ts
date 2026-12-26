import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { requirePermission } from "@/lib/admin-auth";

export async function GET() {
  const access = await requirePermission("enquiries:read");
  if (access.response) return access.response;
  const assignees = await sequelize.query<Record<string, unknown>>(
    `SELECT u.id,u.name,u.email,r.name AS role FROM users u JOIN roles r ON r.id=u.role_id
     WHERE u.active=true AND u.deleted_at IS NULL AND r.name<>'super_admin' ORDER BY u.name`,
    { type: QueryTypes.SELECT },
  );
  return Response.json({ assignees });
}
