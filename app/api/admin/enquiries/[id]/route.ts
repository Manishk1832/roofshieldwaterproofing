import { sequelize, Enquiry } from "@/lib/db";
import { requirePermission, recordAudit } from "@/lib/admin-auth";
import { QueryTypes } from "sequelize";

const allowedStatuses = new Set(["new", "contact_pending", "contacted", "inspection_scheduled", "quotation_requested", "quotation_sent", "negotiation", "approved", "rejected", "won", "lost", "spam"]);

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("enquiries:read");
  if (access.response) return access.response;
  const { id } = await context.params;
  const enquiry = await Enquiry.findByPk(id);
  if (!enquiry) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  if (access.identity!.role === "sales_executive" && enquiry.get("assignedTo") !== access.identity!.id) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  const [activities, assignees, followUps, quotations, linkedProject, communications] = await Promise.all([
    sequelize.query("SELECT a.id,a.type,a.body,a.created_at,u.name AS user_name FROM enquiry_activities a LEFT JOIN users u ON u.id=a.user_id WHERE a.enquiry_id=:id ORDER BY a.created_at DESC", { replacements: { id }, type: QueryTypes.SELECT }),
    sequelize.query("SELECT u.id,u.name,u.email,r.name AS role FROM users u JOIN roles r ON r.id=u.role_id WHERE u.active=true AND u.deleted_at IS NULL AND r.name<>'super_admin' ORDER BY u.name", { type: QueryTypes.SELECT }),
    sequelize.query(`SELECT f.id,f.due_at AS "dueAt",f.note,f.completed_at AS "completedAt",f.assigned_to AS "assignedTo",u.name AS "assigneeName" FROM follow_ups f LEFT JOIN users u ON u.id=f.assigned_to WHERE f.enquiry_id=:id ORDER BY f.completed_at NULLS FIRST,f.due_at`, { replacements: { id }, type: QueryTypes.SELECT }),
    sequelize.query(`SELECT id,reference,version,total,status,valid_until AS "validUntil",created_at AS "createdAt",sent_at AS "sentAt",document_token AS "documentToken" FROM enquiry_quotations WHERE enquiry_id=:id ORDER BY version DESC`, { replacements: { id }, type: QueryTypes.SELECT }),
    sequelize.query<{ project_id: string | null }>("SELECT project_id FROM enquiries WHERE id=:id", { replacements: { id }, type: QueryTypes.SELECT }),
    sequelize.query(`SELECT c.id,c.channel,c.purpose,c.recipient,c.status,c.detail,c.created_at AS "createdAt",q.reference AS "quoteReference" FROM enquiry_communications c LEFT JOIN enquiry_quotations q ON q.id=c.quotation_id WHERE c.enquiry_id=:id ORDER BY c.created_at DESC`, { replacements: { id }, type: QueryTypes.SELECT }),
  ]);
  return Response.json({ enquiry: { ...enquiry.toJSON(), projectId: linkedProject[0]?.project_id || null }, activities, assignees, followUps, quotations, communications });
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("enquiries:write");
  if (access.response) return access.response;
  const { id } = await context.params;
  const body = await request.json() as { status?: unknown; outcome?: unknown; priority?: unknown; assignedTo?: unknown; internalNote?: unknown; quotationAmount?: unknown; quoteDetails?: unknown };
  const enquiry = await Enquiry.findByPk(id);
  if (!enquiry) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  if (access.identity!.role === "sales_executive" && enquiry.get("assignedTo") !== access.identity!.id) {
    return Response.json({ message: "You can only update enquiries assigned to you." }, { status: 403 });
  }
  const changes: Record<string, unknown> = {};
  if (body.status !== undefined) {
    if (typeof body.status !== "string" || !allowedStatuses.has(body.status)) return Response.json({ message: "Invalid lead status." }, { status: 400 });
    changes.status = body.status;
  }
  if (body.priority !== undefined) {
    if (!(["low", "normal", "high", "urgent"] as unknown[]).includes(body.priority)) return Response.json({ message: "Invalid priority." }, { status: 400 });
    changes.priority = body.priority;
  }
  if (body.outcome !== undefined) {
    const outcomes = ["", "contacted", "no_answer", "callback_required", "site_visit_required", "quotation_requested", "approved", "rejected"];
    if (typeof body.outcome !== "string" || !outcomes.includes(body.outcome)) return Response.json({ message: "Choose a valid customer contact outcome." }, { status: 400 });
    changes.outcome = body.outcome || null;
  }
  if (body.assignedTo !== undefined) {
    if (body.assignedTo === null || body.assignedTo === "") changes.assignedTo = null;
    else if (typeof body.assignedTo !== "string") return Response.json({ message: "Choose an active account to assign this enquiry." }, { status: 400 });
    else {
      const people = await sequelize.query<{ id: string }>("SELECT id FROM users WHERE id=:id AND active=true AND deleted_at IS NULL", { replacements: { id: body.assignedTo }, type: QueryTypes.SELECT });
      if (!people[0]) return Response.json({ message: "Choose an active account to assign this enquiry." }, { status: 400 });
      changes.assignedTo = people[0].id;
    }
  }
  if (body.quotationAmount !== undefined) {
    if (body.quotationAmount === null || body.quotationAmount === "") {
      changes.quotationAmount = null;
    } else {
      const amount = Number(body.quotationAmount);
      if (!Number.isFinite(amount) || amount < 0 || amount > 1_000_000_000) return Response.json({ message: "Invalid quotation amount." }, { status: 400 });
      changes.quotationAmount = amount;
    }
  }
  if (body.quoteDetails !== undefined) {
    if (body.quoteDetails === null) {
      changes.quoteDetails = null;
    } else {
      const details = body.quoteDetails as { lines?: unknown; taxPercent?: unknown; validDays?: unknown; terms?: unknown };
      if (!details || !Array.isArray(details.lines) || details.lines.length < 1 || details.lines.length > 50) {
        return Response.json({ message: "A quotation must include between 1 and 50 line items." }, { status: 400 });
      }
      const lines: { description: string; quantity: number; rate: number }[] = [];
      for (const candidate of details.lines) {
        if (!candidate || typeof candidate !== "object") return Response.json({ message: "Invalid quotation line item." }, { status: 400 });
        const line = candidate as { description?: unknown; quantity?: unknown; rate?: unknown };
        const description = typeof line.description === "string" ? line.description.trim() : "";
        const quantity = Number(line.quantity);
        const rate = Number(line.rate);
        if (!description || description.length > 240 || !Number.isFinite(quantity) || quantity <= 0 || quantity > 1_000_000 || !Number.isFinite(rate) || rate < 0 || rate > 1_000_000_000) {
          return Response.json({ message: "Each quotation item needs a description, positive quantity, and valid rate." }, { status: 400 });
        }
        lines.push({ description, quantity, rate });
      }
      const taxPercent = Number(details.taxPercent);
      const validDays = Number(details.validDays);
      const terms = typeof details.terms === "string" ? details.terms.trim() : "";
      if (!Number.isFinite(taxPercent) || taxPercent < 0 || taxPercent > 100 || !Number.isInteger(validDays) || validDays < 1 || validDays > 365 || terms.length > 1500) {
        return Response.json({ message: "Check the quotation tax, validity, or terms." }, { status: 400 });
      }
      const normalized = { lines, taxPercent, validDays, terms };
      const total = lines.reduce((sum, line) => sum + line.quantity * line.rate, 0) * (1 + taxPercent / 100);
      if (!Number.isFinite(total) || total > 1_000_000_000) return Response.json({ message: "Quotation total exceeds the allowed amount." }, { status: 400 });
      changes.quoteDetails = normalized;
      changes.quotationAmount = Math.round(total * 100) / 100;
    }
  }
  if (!Object.keys(changes).length && typeof body.internalNote !== "string") return Response.json({ message: "No changes supplied." }, { status: 400 });
  const previousStatus = enquiry.get("status");
  const previousOutcome = enquiry.get("outcome");
  const previousAssignee = enquiry.get("assignedTo");
  const transaction = await sequelize.transaction();
  try {
    if (Object.keys(changes).length) await enquiry.update(changes, { transaction });
    if (typeof changes.status === "string" && changes.status !== previousStatus) {
      await sequelize.query("INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,'status_changed',:body)", {
        replacements: { id, userId: access.identity!.id, body: `Status changed from ${String(enquiry.get("status")).replaceAll("_", " ")} to ${changes.status.replaceAll("_", " ")}.` }, transaction,
      });
    }
    if ("outcome" in changes && changes.outcome !== previousOutcome) {
      await sequelize.query("INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,'contact_outcome',:body)", {
        replacements: { id, userId: access.identity!.id, body: `Contact outcome recorded: ${String(changes.outcome || "not set").replaceAll("_", " ")}.` }, transaction,
      });
    }
    if ("assignedTo" in changes && changes.assignedTo !== previousAssignee) {
      const [assignee] = changes.assignedTo ? await sequelize.query<{ name: string }>("SELECT name FROM users WHERE id=:id", { replacements: { id: changes.assignedTo }, type: QueryTypes.SELECT, transaction }) : [];
      await sequelize.query("INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,'assigned',:body)", {
        replacements: { id, userId: access.identity!.id, body: assignee ? `Enquiry assigned to ${assignee.name}.` : "Enquiry assignment cleared." }, transaction,
      });
    }
    if (typeof body.internalNote === "string" && body.internalNote.trim()) {
      await sequelize.query("INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,'note',:body)", {
        replacements: { id, userId: access.identity!.id, body: body.internalNote.trim().slice(0, 4000) }, transaction,
      });
    }
    await transaction.commit();
    await recordAudit(access.identity!.id, "enquiry.updated", "enquiry", id, changes);
    return Response.json({ enquiry });
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}
