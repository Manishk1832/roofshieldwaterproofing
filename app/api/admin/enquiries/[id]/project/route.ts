import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { recordAudit, requirePermission } from "@/lib/admin-auth";

export async function POST(_request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("projects:write");
  if (access.response) return access.response;
  const enquiryAccess = await requirePermission("enquiries:write");
  if (enquiryAccess.response) return enquiryAccess.response;
  const { id } = await context.params;
  const transaction = await sequelize.transaction();
  try {
    const [enquiry] = await sequelize.query<Record<string, unknown>>(
      `SELECT id,reference,full_name,phone,email,service,location,description,project_id,status,assigned_to
       FROM enquiries WHERE id=:id AND deleted_at IS NULL FOR UPDATE`,
      { replacements: { id }, type: QueryTypes.SELECT, transaction },
    );
    if (!enquiry) { await transaction.rollback(); return Response.json({ message: "Enquiry not found." }, { status: 404 }); }
    if (access.identity!.role === "sales_executive" && enquiry.assigned_to !== access.identity!.id) { await transaction.rollback(); return Response.json({ message: "Enquiry not found." }, { status: 404 }); }
    if (!["approved", "won"].includes(String(enquiry.status))) { await transaction.rollback(); return Response.json({ message: "Move this enquiry to Approved or Won before creating a project." }, { status: 409 }); }
    if (enquiry.project_id) { await transaction.rollback(); return Response.json({ message: "A project is already linked to this enquiry.", projectId: enquiry.project_id }, { status: 409 }); }
    const [project] = await sequelize.query<{ id: string }>(
      `INSERT INTO projects(title,location,problem,treatment,status,progress,notes)
       VALUES (:title,:location,:problem,:treatment,'planned',0,:notes) RETURNING id`,
      { replacements: { title: `${enquiry.service} · ${enquiry.full_name}`.slice(0, 200), location: String(enquiry.location), problem: String(enquiry.description || ""), treatment: String(enquiry.service), notes: `Created from enquiry ${enquiry.reference}. Customer: ${enquiry.full_name} · ${enquiry.phone}${enquiry.email ? ` · ${enquiry.email}` : ""}` }, type: QueryTypes.SELECT, transaction },
    );
    await sequelize.query("UPDATE enquiries SET project_id=:projectId,status='won',updated_at=now() WHERE id=:id", { replacements: { id, projectId: project.id }, transaction });
    await sequelize.query("INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,'project_created',:body)", { replacements: { id, userId: access.identity!.id, body: `Project created and linked: ${project.id}.` }, transaction });
    await transaction.commit();
    await recordAudit(access.identity!.id, "enquiry.project_created", "project", project.id, { enquiryId: id, reference: enquiry.reference }).catch(() => undefined);
    return Response.json({ projectId: project.id, message: "Project created and linked to the enquiry." }, { status: 201 });
  } catch (error) {
    await transaction.rollback().catch(() => undefined);
    console.error("Project handoff failed.", error);
    return Response.json({ message: "Could not create a project from this enquiry." }, { status: 500 });
  }
}
