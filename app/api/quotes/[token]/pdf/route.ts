import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";
import { renderQuotationPdf } from "@/lib/quotation-pdf";

export async function GET(_request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  if (!/^[a-f0-9]{64}$/i.test(token)) return Response.json({ message: "Quotation not found." }, { status: 404 });
  const [row] = await sequelize.query<Record<string, unknown>>(
    `SELECT q.reference,q.valid_until AS "validUntil",q.items,q.subtotal,q.tax_percent AS "taxPercent",q.tax_amount AS "taxAmount",q.total,q.terms,
      e.full_name AS "customerName",e.phone AS "customerPhone",e.email AS "customerEmail",e.service,e.property_type AS "propertyType",e.location,e.area_sq_ft AS "areaSqFt"
     FROM enquiry_quotations q JOIN enquiries e ON e.id=q.enquiry_id
     WHERE q.document_token=:token AND e.deleted_at IS NULL`,
    { replacements: { token }, type: QueryTypes.SELECT },
  );
  if (!row) return Response.json({ message: "Quotation not found." }, { status: 404 });
  const pdf = await renderQuotationPdf({
    reference: String(row.reference), validUntil: String(row.validUntil),
    items: row.items as { description: string; quantity: number; rate: number }[],
    subtotal: Number(row.subtotal), taxPercent: Number(row.taxPercent), taxAmount: Number(row.taxAmount), total: Number(row.total), terms: String(row.terms || ""),
    customerName: String(row.customerName), customerPhone: String(row.customerPhone), customerEmail: typeof row.customerEmail === "string" ? row.customerEmail : null,
    service: String(row.service), propertyType: String(row.propertyType), location: String(row.location), areaSqFt: row.areaSqFt ? Number(row.areaSqFt) : null,
  });
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${row.reference}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
