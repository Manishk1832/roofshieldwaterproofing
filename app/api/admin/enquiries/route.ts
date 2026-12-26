import { Op } from "sequelize";
import { Enquiry } from "@/lib/db";
import { requirePermission } from "@/lib/admin-auth";

export async function GET(request: Request) {
  const access = await requirePermission("enquiries:read");
  if (access.response) return access.response;
  const params = new URL(request.url).searchParams;
  const page = Math.max(1, Math.min(10000, Number(params.get("page")) || 1));
  const limit = Math.max(10, Math.min(100, Number(params.get("limit")) || 25));
  const search = (params.get("q") || "").trim().slice(0, 100);
  const status = params.get("status");
  const where: Record<string | symbol, unknown> = {};
  if (search) where[Op.or] = [
    { fullName: { [Op.iLike]: `%${search}%` } }, { phone: { [Op.iLike]: `%${search}%` } },
    { email: { [Op.iLike]: `%${search}%` } }, { reference: { [Op.iLike]: `%${search}%` } },
  ];
  if (status) where.status = status;
  const service = params.get("service")?.trim().slice(0, 120);
  const location = params.get("location")?.trim().slice(0, 160);
  const source = params.get("source")?.trim().slice(0, 80);
  const from = params.get("from");
  const to = params.get("to");
  if (service) where.service = { [Op.iLike]: `%${service}%` };
  if (location) where.location = { [Op.iLike]: `%${location}%` };
  if (source) where.source = source;
  if (from || to) {
    const createdAt: Record<symbol, Date> = {};
    if (from && !Number.isNaN(Date.parse(from))) createdAt[Op.gte] = new Date(from);
    if (to && !Number.isNaN(Date.parse(to))) { const end = new Date(to); end.setDate(end.getDate() + 1); createdAt[Op.lt] = end; }
    if (Object.keys(createdAt).length) where.createdAt = createdAt;
  }
  if (access.identity!.role === "sales_executive") where.assignedTo = access.identity!.id;
  const { count, rows } = await Enquiry.findAndCountAll({ where, limit, offset: (page - 1) * limit, order: [["createdAt", "DESC"]], attributes: { exclude: ["description"] } });
  return Response.json({ enquiries: rows, pagination: { page, limit, total: count, pages: Math.ceil(count / limit) } });
}
