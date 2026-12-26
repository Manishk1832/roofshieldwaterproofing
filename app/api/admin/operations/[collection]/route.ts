import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { requirePermission } from "@/lib/admin-auth";

const config = {
  employees: { table: "employees", permission: "employees", fields: ["name", "email", "phone", "role", "department", "employment_status", "joined_on", "notes"] },
  attendance: { table: "employee_attendance", permission: "employees", fields: ["employee_id", "attendance_date", "check_in", "check_out", "status", "note"] },
  tasks: { table: "employee_tasks", permission: "employees", fields: ["employee_id", "title", "details", "due_date", "status"] },
  leaves: { table: "employee_leaves", permission: "employees", fields: ["employee_id", "start_date", "end_date", "leave_type", "reason", "status"] },
  reports: { table: "employee_work_reports", permission: "employees", fields: ["employee_id", "report_date", "summary", "hours", "project_name"] },
  projects: { table: "projects", permission: "projects", fields: ["title", "location", "problem", "treatment", "status", "start_date", "site_visit_date", "progress", "notes"] },
  visits: { table: "project_site_visits", permission: "projects", fields: ["project_id", "visit_date", "visited_by", "findings", "next_steps"] },
  photos: { table: "project_progress_photos", permission: "projects", fields: ["project_id", "image_url", "caption", "taken_at", "uploaded_by"] },
} as const;
type Collection = keyof typeof config;
const isCollection = (value: string): value is Collection => value in config;
const clean = (body: Record<string, unknown>, allowed: readonly string[]) => Object.fromEntries(allowed.filter((key) => body[key] !== undefined && body[key] !== "").map((key) => [key, body[key]]));

export async function GET(_request: Request, context: RouteContext<"/api/admin/operations/[collection]">) {
  const { collection } = await context.params;
  if (collection === "team-members") {
    const access = await requirePermission("projects:read");
    if (access.response) return access.response;
    return Response.json({ records: await sequelize.query("SELECT id,name,role FROM employees WHERE employment_status='active' ORDER BY name", { type: QueryTypes.SELECT }) });
  }
  if (!isCollection(collection)) return Response.json({ message: "Unknown operations collection." }, { status: 404 });
  const definition = config[collection];
  const access = await requirePermission(`${definition.permission}:read`);
  if (access.response) return access.response;
  const rows = collection === "projects"
    ? await sequelize.query("SELECT p.*, COALESCE(array_agg(pt.employee_id) FILTER (WHERE pt.employee_id IS NOT NULL), ARRAY[]::uuid[]) AS team_ids FROM projects p LEFT JOIN project_team pt ON pt.project_id=p.id GROUP BY p.id ORDER BY p.created_at DESC LIMIT 500", { type: QueryTypes.SELECT })
    : await sequelize.query(`SELECT * FROM ${definition.table} ORDER BY created_at DESC LIMIT 500`, { type: QueryTypes.SELECT });
  return Response.json({ records: rows });
}

export async function POST(request: Request, context: RouteContext<"/api/admin/operations/[collection]">) {
  const { collection } = await context.params;
  if (!isCollection(collection)) return Response.json({ message: "Unknown operations collection." }, { status: 404 });
  const definition = config[collection];
  const access = await requirePermission(`${definition.permission}:write`);
  if (access.response) return access.response;
  try {
    const body = await request.json() as Record<string, unknown>;
    const values = clean(body, definition.fields);
    if (Object.keys(values).length === 0) return Response.json({ message: "Provide fields to save." }, { status: 400 });
    const keys = Object.keys(values);
    const replacements = Object.fromEntries(keys.map((key) => [key, values[key]]));
    const record = await sequelize.transaction(async (transaction) => {
      const rows = await sequelize.query(`INSERT INTO ${definition.table} (${keys.join(",")}) VALUES (${keys.map((key) => `:${key}`).join(",")}) RETURNING *`, { replacements, type: QueryTypes.SELECT, transaction });
      const inserted = rows[0] as Record<string, unknown>;
      if (collection === "projects" && Array.isArray(body.team_ids)) {
        for (const employeeId of body.team_ids) await sequelize.query("INSERT INTO project_team(project_id,employee_id) VALUES (:projectId,:employeeId) ON CONFLICT DO NOTHING", { replacements: { projectId: inserted.id, employeeId }, transaction });
        inserted.team_ids = body.team_ids;
      }
      return inserted;
    });
    return Response.json({ record }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error && error.name === "SequelizeForeignKeyConstraintError" ? "Choose a valid employee or project." : "Could not save this record. Check required fields and try again.";
    return Response.json({ message }, { status: 400 });
  }
}

export async function PATCH(request: Request, context: RouteContext<"/api/admin/operations/[collection]">) {
  const { collection } = await context.params;
  if (!isCollection(collection)) return Response.json({ message: "Unknown operations collection." }, { status: 404 });
  const definition = config[collection];
  const access = await requirePermission(`${definition.permission}:write`);
  if (access.response) return access.response;
  const body = await request.json() as Record<string, unknown>;
  const id = typeof body.id === "string" ? body.id : "";
  const values = clean(body, definition.fields);
  const keys = Object.keys(values);
  const updateTeam = collection === "projects" && Array.isArray(body.team_ids);
  if (!id || (!keys.length && !updateTeam)) return Response.json({ message: "Record id and fields are required." }, { status: 400 });
  const replacements = { ...Object.fromEntries(keys.map((key) => [key, values[key]])), id };
  const touch = ["employees", "employee_tasks", "projects"].includes(definition.table) ? ", updated_at=now()" : "";
  const record = await sequelize.transaction(async (transaction) => {
    const rows = keys.length
      ? await sequelize.query(`UPDATE ${definition.table} SET ${keys.map((key) => `${key}=:${key}`).join(",")}${touch} WHERE id=:id RETURNING *`, { replacements, type: QueryTypes.SELECT, transaction })
      : await sequelize.query(`SELECT * FROM ${definition.table} WHERE id=:id`, { replacements: { id }, type: QueryTypes.SELECT, transaction });
    const updated = rows[0] as Record<string, unknown> | undefined;
    if (updated && updateTeam) {
      await sequelize.query("DELETE FROM project_team WHERE project_id=:id", { replacements: { id }, transaction });
      for (const employeeId of body.team_ids as unknown[]) await sequelize.query("INSERT INTO project_team(project_id,employee_id) VALUES (:id,:employeeId)", { replacements: { id, employeeId }, transaction });
      updated.team_ids = body.team_ids;
    }
    return updated;
  });
  return record ? Response.json({ record }) : Response.json({ message: "Record not found." }, { status: 404 });
}

export async function DELETE(request: Request, context: RouteContext<"/api/admin/operations/[collection]">) {
  const { collection } = await context.params;
  if (!isCollection(collection)) return Response.json({ message: "Unknown operations collection." }, { status: 404 });
  const access = await requirePermission(`${config[collection].permission}:write`);
  if (access.response) return access.response;
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ message: "Record id is required." }, { status: 400 });
  await sequelize.query(`DELETE FROM ${config[collection].table} WHERE id=:id`, { replacements: { id }, type: QueryTypes.DELETE });
  return Response.json({ ok: true });
}
