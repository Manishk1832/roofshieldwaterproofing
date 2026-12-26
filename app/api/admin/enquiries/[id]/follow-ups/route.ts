import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { requirePermission } from "@/lib/admin-auth";

async function canAccess(enquiryId: string, userId: string, role: string) {
  const [row] = await sequelize.query<{ assigned_to: string | null }>(
    "SELECT assigned_to FROM enquiries WHERE id=:id AND deleted_at IS NULL",
    { replacements: { id: enquiryId }, type: QueryTypes.SELECT },
  );
  if (!row) return { allowed: false, missing: true };
  return { allowed: role !== "sales_executive" || row.assigned_to === userId, missing: false };
}

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("enquiries:read");
  if (access.response) return access.response;
  const { id } = await context.params;
  const permission = await canAccess(id, access.identity!.id, access.identity!.role);
  if (permission.missing) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  if (!permission.allowed) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  const followUps = await sequelize.query<Record<string, unknown>>(
    `SELECT f.id,f.due_at AS "dueAt",f.note,f.completed_at AS "completedAt",f.assigned_to AS "assignedTo",u.name AS "assigneeName"
     FROM follow_ups f LEFT JOIN users u ON u.id=f.assigned_to WHERE f.enquiry_id=:id ORDER BY f.completed_at NULLS FIRST,f.due_at`,
    { replacements: { id }, type: QueryTypes.SELECT },
  );
  return Response.json({ followUps });
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("enquiries:write");
  if (access.response) return access.response;
  const { id } = await context.params;
  const permission = await canAccess(id, access.identity!.id, access.identity!.role);
  if (permission.missing) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  if (!permission.allowed) return Response.json({ message: "You can only schedule follow-ups for enquiries assigned to you." }, { status: 403 });
  const body = await request.json().catch(() => null) as { dueAt?: unknown; note?: unknown; assignedTo?: unknown } | null;
  const dueAt = typeof body?.dueAt === "string" ? new Date(body.dueAt) : null;
  const note = typeof body?.note === "string" ? body.note.trim() : "";
  if (!dueAt || Number.isNaN(dueAt.getTime()) || dueAt.getTime() < Date.now() - 60_000 || !note || note.length > 1000) return Response.json({ message: "Choose a future date and time and add a follow-up note." }, { status: 400 });
  let assignedTo: string | null = access.identity!.id;
  if (typeof body?.assignedTo === "string" && body.assignedTo) {
    const [person] = await sequelize.query<{ id: string }>("SELECT id FROM users WHERE id=:id AND active=true AND deleted_at IS NULL", { replacements: { id: body.assignedTo }, type: QueryTypes.SELECT });
    if (!person) return Response.json({ message: "Choose an active admin or sales account." }, { status: 400 });
    assignedTo = person.id;
  }
  const [followUp] = await sequelize.query<Record<string, unknown>>(
    `INSERT INTO follow_ups(enquiry_id,assigned_to,due_at,note) VALUES (:id,:assignedTo,:dueAt,:note)
     RETURNING id,due_at AS "dueAt",note,completed_at AS "completedAt",assigned_to AS "assignedTo"`,
    { replacements: { id, assignedTo, dueAt, note }, type: QueryTypes.SELECT },
  );
  await sequelize.query(
    "INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,'follow_up_scheduled',:body)",
    { replacements: { id, userId: access.identity!.id, body: `Follow-up scheduled for ${dueAt.toLocaleString("en-IN")}: ${note}` } },
  );
  return Response.json({ followUp }, { status: 201 });
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("enquiries:write");
  if (access.response) return access.response;
  const { id } = await context.params;
  const permission = await canAccess(id, access.identity!.id, access.identity!.role);
  if (permission.missing || !permission.allowed) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  const body = await request.json().catch(() => null) as { followUpId?: unknown; completed?: unknown } | null;
  if (typeof body?.followUpId !== "string" || typeof body.completed !== "boolean") return Response.json({ message: "Choose a follow-up and completion status." }, { status: 400 });
  const rows = await sequelize.query<{ id: string }>(
    `UPDATE follow_ups SET completed_at=CASE WHEN :completed THEN now() ELSE NULL END,updated_at=now()
     WHERE id=:followUpId AND enquiry_id=:id RETURNING id`,
    { replacements: { id, followUpId: body.followUpId, completed: body.completed }, type: QueryTypes.SELECT },
  );
  if (!rows[0]) return Response.json({ message: "Follow-up not found." }, { status: 404 });
  await sequelize.query(
    "INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,:type,:body)",
    { replacements: { id, userId: access.identity!.id, type: body.completed ? "follow_up_completed" : "follow_up_reopened", body: body.completed ? "Scheduled follow-up marked complete." : "Scheduled follow-up reopened." } },
  );
  return Response.json({ updated: true });
}
