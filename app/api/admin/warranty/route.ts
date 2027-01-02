import { requirePermission } from "@/lib/admin-auth";
import {
  certificateState,
  createCertificate,
  devErrorDetail,
  listCertificates,
  phoneDigits,
  revokeCertificate,
} from "@/lib/warranty";

const SERVICES = [
  "Roof & Terrace Waterproofing",
  "Wall Seepage Treatment",
  "PU Injection Grouting",
  "Basement Waterproofing",
  "Industrial Waterproofing",
  "Bathroom & Wet-Area Waterproofing",
];

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function GET(request: Request) {
  const access = await requirePermission("finance:read");
  if (access.response) return access.response;
  try {
    const q = new URL(request.url).searchParams.get("q")?.trim() ?? "";
    const { value: certificates, storage } = await listCertificates(q);
    return Response.json({
      certificates: certificates.map((cert) => ({ ...cert, state: certificateState(cert) })),
      storage,
    });
  } catch (error) {
    console.error("Warranty certificates could not be loaded.", error);
    return Response.json({ message: `Warranty storage is unavailable. Check DATABASE_URL and run npm run db:migrate.${devErrorDetail(error)}` }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const access = await requirePermission("finance:write");
  if (access.response) return access.response;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ message: "Invalid request." }, { status: 400 });

  const customerName = text(body.customerName, 160);
  const phone = text(body.phone, 24);
  const email = text(body.email, 254) || null;
  const propertyAddress = text(body.propertyAddress, 400);
  const city = text(body.city, 120);
  const service = text(body.service, 120);
  const systemUsed = text(body.systemUsed, 200) || null;
  const notes = text(body.notes, 1000) || null;
  const startDate = text(body.startDate, 10);
  const warrantyYears = Number(body.warrantyYears);
  const areaSqFt = body.areaSqFt === "" || body.areaSqFt == null ? null : Number(body.areaSqFt);

  if (!customerName || phoneDigits(phone).length !== 10 || !propertyAddress || !city) {
    return Response.json({ message: "Customer name, a valid 10-digit phone, property address and city are required." }, { status: 400 });
  }
  if (!SERVICES.includes(service)) return Response.json({ message: "Choose a valid service." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || Number.isNaN(Date.parse(startDate))) {
    return Response.json({ message: "Choose a valid warranty start date." }, { status: 400 });
  }
  if (!Number.isInteger(warrantyYears) || warrantyYears < 1 || warrantyYears > 30) {
    return Response.json({ message: "Warranty years must be between 1 and 30." }, { status: 400 });
  }
  if (areaSqFt !== null && (!Number.isInteger(areaSqFt) || areaSqFt <= 0)) {
    return Response.json({ message: "Area must be a positive whole number." }, { status: 400 });
  }

  try {
    const { value: certificate, storage } = await createCertificate({
      customerName, phone, email, propertyAddress, city, service,
      systemUsed, areaSqFt, startDate, warrantyYears, notes,
      issuedBy: access.identity?.name ?? "Admin",
    });
    return Response.json(
      { certificate: { ...certificate, state: certificateState(certificate) }, storage },
      { status: 201 },
    );
  } catch (error) {
    console.error("Warranty certificate could not be issued.", error);
    return Response.json({ message: `Certificate could not be issued. Check DATABASE_URL and run npm run db:migrate.${devErrorDetail(error)}` }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  const access = await requirePermission("finance:write");
  if (access.response) return access.response;
  const body = (await request.json().catch(() => null)) as { id?: unknown; action?: unknown } | null;
  const id = text(body?.id, 64);
  if (!id || body?.action !== "revoke") return Response.json({ message: "Invalid request." }, { status: 400 });
  try {
    const { value: certificate, storage } = await revokeCertificate(id);
    if (!certificate) return Response.json({ message: "Certificate not found." }, { status: 404 });
    return Response.json({ certificate: { ...certificate, state: certificateState(certificate) }, storage });
  } catch (error) {
    console.error("Warranty certificate could not be revoked.", error);
    return Response.json({ message: `Certificate could not be revoked.${devErrorDetail(error)}` }, { status: 503 });
  }
}
