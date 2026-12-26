import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { recordAudit, requirePermission } from "@/lib/admin-auth";
import { renderQuotationPdf } from "@/lib/quotation-pdf";
import { sendTransactionalEmail } from "@/lib/transactional-email";

type QuoteLine = { description: string; quantity: number; rate: number };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

function normalizeDetails(value: unknown): { lines: QuoteLine[]; taxPercent: number; validDays: number; terms: string } | string {
  if (!value || typeof value !== "object") return "Add quotation items before saving.";
  const details = value as { lines?: unknown; taxPercent?: unknown; validDays?: unknown; terms?: unknown };
  if (!Array.isArray(details.lines) || details.lines.length < 1 || details.lines.length > 50) return "A quotation needs between 1 and 50 line items.";
  const lines: QuoteLine[] = [];
  for (const candidate of details.lines) {
    if (!candidate || typeof candidate !== "object") return "Invalid quotation line item.";
    const item = candidate as { description?: unknown; quantity?: unknown; rate?: unknown };
    const description = typeof item.description === "string" ? item.description.trim() : "";
    const quantity = Number(item.quantity);
    const rate = Number(item.rate);
    if (!description || description.length > 240 || !Number.isFinite(quantity) || quantity <= 0 || quantity > 1_000_000 || !Number.isFinite(rate) || rate < 0 || rate > 1_000_000_000) return "Each quote item needs a description, positive quantity, and valid rate.";
    lines.push({ description, quantity, rate });
  }
  const taxPercent = Number(details.taxPercent);
  const validDays = Number(details.validDays);
  const terms = typeof details.terms === "string" ? details.terms.trim() : "";
  if (!Number.isFinite(taxPercent) || taxPercent < 0 || taxPercent > 100 || !Number.isInteger(validDays) || validDays < 1 || validDays > 365 || terms.length > 3000) return "Check the tax rate, validity period, or terms.";
  return { lines, taxPercent, validDays, terms };
}

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("enquiries:read");
  if (access.response) return access.response;
  const { id } = await context.params;
  if (access.identity!.role === "sales_executive") {
    const [lead] = await sequelize.query<{ id: string }>("SELECT id FROM enquiries WHERE id=:id AND assigned_to=:userId AND deleted_at IS NULL", { replacements: { id, userId: access.identity!.id }, type: QueryTypes.SELECT });
    if (!lead) return Response.json({ message: "Enquiry not found." }, { status: 404 });
  }
  const records = await sequelize.query<Record<string, unknown>>(
    `SELECT id,reference,version,total,status,valid_until AS "validUntil",created_at AS "createdAt",sent_at AS "sentAt",document_token AS "documentToken"
     FROM enquiry_quotations WHERE enquiry_id=:id ORDER BY version DESC`,
    { replacements: { id }, type: QueryTypes.SELECT },
  );
  return Response.json({ quotations: records });
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const access = await requirePermission("enquiries:write");
  if (access.response) return access.response;
  const { id } = await context.params;
  const body = await request.json().catch(() => null) as { action?: unknown; quoteDetails?: unknown } | null;
  const action = body?.action;
  if (!body || !["draft", "email", "whatsapp"].includes(String(action))) return Response.json({ message: "Choose whether to save, email, or prepare the quotation for WhatsApp." }, { status: 400 });
  const details = normalizeDetails(body.quoteDetails);
  if (typeof details === "string") return Response.json({ message: details }, { status: 400 });

  const transaction = await sequelize.transaction();
  let quote: Record<string, unknown>;
  let enquiry: Record<string, unknown>;
  try {
    const [lead] = await sequelize.query<Record<string, unknown>>(
      `SELECT id,reference,full_name AS "fullName",phone,email,property_type AS "propertyType",service,location,area_sq_ft AS "areaSqFt",assigned_to AS "assignedTo",project_id AS "projectId"
       FROM enquiries WHERE id=:id AND deleted_at IS NULL FOR UPDATE`,
      { replacements: { id }, type: QueryTypes.SELECT, transaction },
    );
    if (!lead) { await transaction.rollback(); return Response.json({ message: "Enquiry not found." }, { status: 404 }); }
    if (access.identity!.role === "sales_executive" && lead.assignedTo !== access.identity!.id) { await transaction.rollback(); return Response.json({ message: "You can only quote enquiries assigned to you." }, { status: 403 }); }
    if (action === "email" && !lead.email) { await transaction.rollback(); return Response.json({ message: "Add a customer email address before sending a quotation by email." }, { status: 400 }); }

    const year = new Date().getFullYear();
    const [counter] = await sequelize.query<{ last_number: number }>(
      `INSERT INTO enquiry_quote_counters(quote_year,last_number) VALUES (:year,1)
       ON CONFLICT(quote_year) DO UPDATE SET last_number=enquiry_quote_counters.last_number+1
       RETURNING last_number`,
      { replacements: { year }, type: QueryTypes.SELECT, transaction },
    );
    const [versionRow] = await sequelize.query<{ version: number }>(
      "SELECT coalesce(max(version),0)+1 AS version FROM enquiry_quotations WHERE enquiry_id=:id",
      { replacements: { id }, type: QueryTypes.SELECT, transaction },
    );
    const reference = `RS-QT-${year}-${String(counter.last_number).padStart(4, "0")}`;
    const version = Number(versionRow.version);
    const subtotal = details.lines.reduce((sum, line) => sum + line.quantity * line.rate, 0);
    const taxAmount = subtotal * details.taxPercent / 100;
    const total = Math.round((subtotal + taxAmount) * 100) / 100;
    if (!Number.isFinite(total) || total > 1_000_000_000) { await transaction.rollback(); return Response.json({ message: "Quotation total exceeds the allowed amount." }, { status: 400 }); }
    const [created] = await sequelize.query<Record<string, unknown>>(
      `INSERT INTO enquiry_quotations(enquiry_id,reference,version,items,subtotal,tax_percent,tax_amount,total,valid_until,terms,created_by)
       VALUES (:id,:reference,:version,CAST(:items AS jsonb),:subtotal,:taxPercent,:taxAmount,:total,current_date+:validDays,:terms,:createdBy)
       RETURNING id,reference,version,total,status,valid_until AS "validUntil",document_token AS "documentToken",created_at AS "createdAt"`,
      { replacements: { id, reference, version, items: JSON.stringify(details.lines), subtotal, taxPercent: details.taxPercent, taxAmount, total, validDays: details.validDays, terms: details.terms, createdBy: access.identity!.id }, type: QueryTypes.SELECT, transaction },
    );
    const nextStatus = action === "whatsapp" ? "quotation_sent" : undefined;
    await sequelize.query(
      `UPDATE enquiries SET quote_details=CAST(:details AS jsonb),quotation_amount=:total${nextStatus ? ",status=:status" : ""},updated_at=now() WHERE id=:id`,
      { replacements: { id, details: JSON.stringify(details), total, ...(nextStatus ? { status: nextStatus } : {}) }, transaction },
    );
    const activityType = action === "draft" ? "quotation_draft_saved" : action === "email" ? "quotation_emailed" : "quotation_whatsapp_prepared";
    await sequelize.query(
      "INSERT INTO enquiry_activities(enquiry_id,user_id,type,body) VALUES (:id,:userId,:type,:body)",
      { replacements: { id, userId: access.identity!.id, type: activityType, body: `${reference} version ${version} ${action === "draft" ? "saved as a draft" : action === "email" ? "prepared for email" : "prepared for WhatsApp sharing"}.` }, transaction },
    );
    await transaction.commit();
    quote = created;
    enquiry = lead;
  } catch (error) {
    await transaction.rollback().catch(() => undefined);
    console.error("Enquiry quotation could not be saved.", error);
    return Response.json({ message: "Could not save this quotation. Please try again." }, { status: 500 });
  }

  const token = String(quote.documentToken);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const pdfUrl = `${baseUrl.replace(/\/$/, "")}/api/quotes/${token}/pdf`;
  const quoteId = String(quote.id);
  if (action === "whatsapp") {
    const phone = String(enquiry.phone).replace(/\D/g, "");
    const whatsappPhone = phone.length === 10 ? `91${phone}` : phone;
    const text = `RoofShield quotation ${quote.reference} for ${enquiry.fullName}. View or download your quotation: ${pdfUrl}`;
    const shareUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(text)}`;
    await sequelize.query("UPDATE enquiry_quotations SET status='sent',sent_at=now() WHERE id=:quoteId", { replacements: { quoteId } });
    await sequelize.query(
      "INSERT INTO enquiry_communications(enquiry_id,quotation_id,channel,purpose,recipient,status,detail) VALUES (:id,:quoteId,'whatsapp','quotation_share',:recipient,'prepared','WhatsApp opened with a secure quotation PDF link; message delivery is not confirmed.')",
      { replacements: { id, quoteId, recipient: whatsappPhone } },
    );
    await recordAudit(access.identity!.id, "quotation.whatsapp_prepared", "enquiry_quotation", quoteId, { reference: quote.reference, version: quote.version }).catch(() => undefined);
    return Response.json({ quote, shareUrl, pdfUrl, message: "WhatsApp is ready. Send the prefilled message in WhatsApp to complete sharing." }, { status: 201 });
  }

  if (action === "email") {
    try {
      const quoteSubtotal = details.lines.reduce((sum, line) => sum + line.quantity * line.rate, 0);
      const pdf = await renderQuotationPdf({
        reference: String(quote.reference), validUntil: String(quote.validUntil), items: details.lines,
        subtotal: quoteSubtotal,
        taxPercent: details.taxPercent, taxAmount: quoteSubtotal * details.taxPercent / 100,
        total: Number(quote.total), terms: details.terms,
        customerName: String(enquiry.fullName), customerPhone: String(enquiry.phone), customerEmail: typeof enquiry.email === "string" ? enquiry.email : null,
        service: String(enquiry.service), propertyType: String(enquiry.propertyType), location: String(enquiry.location), areaSqFt: enquiry.areaSqFt ? Number(enquiry.areaSqFt) : null,
      });
      const result = await sendTransactionalEmail({
        to: String(enquiry.email), subject: `RoofShield quotation ${quote.reference}`,
        html: `<div style="font-family:Arial,sans-serif;color:#172033"><h1 style="color:#12345b">Your RoofShield quotation</h1><p>Hello ${escapeHtml(String(enquiry.fullName))},</p><p>Please find quotation <strong>${escapeHtml(String(quote.reference))}</strong> attached. You can also view or download it here: <a href="${pdfUrl}">${pdfUrl}</a>.</p><p>RoofShield Waterproofing Solutions · +91 8799761140</p></div>`,
        attachments: [{ filename: `${quote.reference}.pdf`, content: pdf.toString("base64") }],
      });
      await sequelize.query(
        "INSERT INTO enquiry_communications(enquiry_id,quotation_id,channel,purpose,recipient,status,provider_id,detail) VALUES (:id,:quoteId,'email','quotation',:recipient,:status,:providerId,:detail)",
        { replacements: { id, quoteId, recipient: enquiry.email, status: result.status, providerId: result.id || null, detail: result.detail || "" } },
      );
      if (result.status === "sent") {
        await sequelize.query("UPDATE enquiry_quotations SET status='sent',sent_at=now() WHERE id=:quoteId", { replacements: { quoteId } });
        await sequelize.query("UPDATE enquiries SET status='quotation_sent',updated_at=now() WHERE id=:id", { replacements: { id } });
        await recordAudit(access.identity!.id, "quotation.email_sent", "enquiry_quotation", quoteId, { reference: quote.reference, version: quote.version }).catch(() => undefined);
        return Response.json({ quote: { ...quote, status: "sent" }, pdfUrl, message: `Quotation ${quote.reference} was emailed with the PDF attached.` }, { status: 201 });
      }
      return Response.json({ quote, pdfUrl, message: `Quotation ${quote.reference} was saved, but the email was not sent: ${result.detail || "Configure RESEND_API_KEY and RESEND_FROM_EMAIL."}` }, { status: 201 });
    } catch (error) {
      console.error("Quotation email could not be sent.", error);
      await sequelize.query(
        "INSERT INTO enquiry_communications(enquiry_id,quotation_id,channel,purpose,recipient,status,detail) VALUES (:id,:quoteId,'email','quotation',:recipient,'failed','Quotation PDF generation or email request failed.')",
        { replacements: { id, quoteId, recipient: enquiry.email } },
      ).catch(() => undefined);
      return Response.json({ quote, pdfUrl, message: `Quotation ${quote.reference} was saved, but its PDF email could not be sent.` }, { status: 201 });
    }
  }

  await recordAudit(access.identity!.id, "quotation.draft_saved", "enquiry_quotation", quoteId, { reference: quote.reference, version: quote.version }).catch(() => undefined);
  return Response.json({ quote, pdfUrl, message: `Quotation draft ${quote.reference} saved.` }, { status: 201 });
}
