import { Enquiry } from "@/lib/db";
import { requirePermission } from "@/lib/admin-auth";
import { Op } from "sequelize";

const csvCell = (value: unknown) => {
  let text = value == null ? "" : String(value);
  if (/^[\s]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
};

export async function GET(request: Request) {
  const access = await requirePermission("enquiries:read");
  if (access.response) return access.response;
  const params = new URL(request.url).searchParams;
  const where: Record<string | symbol, unknown> = {};
  const query = (params.get("q") || "").trim().slice(0, 100);
  if (query) where[Op.or] = [{ fullName: { [Op.iLike]: `%${query}%` } }, { phone: { [Op.iLike]: `%${query}%` } }, { email: { [Op.iLike]: `%${query}%` } }, { reference: { [Op.iLike]: `%${query}%` } }];
  const status = params.get("status");
  if (status) where.status = status;
  if (access.identity!.role === "sales_executive") where.assignedTo = access.identity!.id;
  const rows = await Enquiry.findAll({ where, order: [["createdAt", "DESC"]], limit: 5000 });
  const headers = ["Reference", "Name", "Phone", "Email", "Service", "Location", "Status", "Priority", "Source", "Landing page", "Created at"];
  const data = rows.map((row) => [row.get("reference"), row.get("fullName"), row.get("phone"), row.get("email"), row.get("service"), row.get("location"), row.get("status"), row.get("priority"), row.get("source"), row.get("landingPage"), row.get("createdAt")].map(csvCell).join(","));
  return new Response([headers.map(csvCell).join(","), ...data].join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": "attachment; filename=roofshield-enquiries.csv", "Cache-Control": "no-store" } });
}
