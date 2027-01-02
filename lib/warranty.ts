import { randomInt, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { QueryTypes } from "sequelize";
import { sequelize } from "@/lib/db";

/** Warranty certificates: issued from the admin dashboard, verified publicly. */

export type WarrantyCertificate = {
  id: string;
  certificateNo: string;
  customerName: string;
  phone: string;
  email: string | null;
  propertyAddress: string;
  city: string;
  service: string;
  systemUsed: string | null;
  areaSqFt: number | null;
  startDate: string;
  warrantyYears: number;
  endDate: string;
  status: "active" | "revoked";
  notes: string | null;
  issuedBy: string | null;
  createdAt: string;
};

export const WARRANTY_COLUMNS = `
  id, certificate_no AS "certificateNo", customer_name AS "customerName", phone, email,
  property_address AS "propertyAddress", city, service, system_used AS "systemUsed",
  area_sq_ft AS "areaSqFt", start_date::text AS "startDate", warranty_years AS "warrantyYears",
  end_date::text AS "endDate", status, notes, issued_by AS "issuedBy", created_at AS "createdAt"`;

let ensured: Promise<void> | null = null;

/** Creates the table on first use so the feature works before db:migrate runs. */
export function ensureWarrantyTable(): Promise<void> {
  ensured ??= (async () => {
    await sequelize.query(`CREATE TABLE IF NOT EXISTS warranty_certificates (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      certificate_no TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      property_address TEXT NOT NULL,
      city TEXT NOT NULL,
      service TEXT NOT NULL,
      system_used TEXT,
      area_sq_ft INTEGER CHECK (area_sq_ft IS NULL OR area_sq_ft > 0),
      start_date DATE NOT NULL,
      warranty_years INTEGER NOT NULL CHECK (warranty_years BETWEEN 1 AND 30),
      end_date DATE NOT NULL,
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
      notes TEXT,
      issued_by TEXT,
      revoked_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
    await sequelize.query("CREATE INDEX IF NOT EXISTS warranty_certificates_phone_idx ON warranty_certificates (phone)");
  })().catch((error) => { ensured = null; throw error; });
  return ensured;
}

export function newCertificateNo(): string {
  const year = new Date().getFullYear();
  const suffix = String(randomInt(0, 1_000_000)).padStart(6, "0");
  return `RS-W-${year}-${suffix}`;
}

export function warrantyEndDate(startDate: string, years: number): string {
  const date = new Date(`${startDate}T00:00:00Z`);
  date.setUTCFullYear(date.getUTCFullYear() + years);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "").slice(-10);
}

/** Dev-only error detail so local database problems are diagnosable. */
export function devErrorDetail(error: unknown): string {
  if (process.env.NODE_ENV === "production") return "";
  const value = error as { original?: { code?: string; message?: string }; parent?: { code?: string }; code?: string; message?: string };
  const code = value.original?.code || value.parent?.code || value.code || "";
  const message = value.original?.message || value.message || "Unknown error";
  return ` [${code ? `${code}: ` : ""}${message}]`;
}

export function certificateState(cert: Pick<WarrantyCertificate, "status" | "endDate">): "valid" | "expired" | "revoked" {
  if (cert.status === "revoked") return "revoked";
  return new Date(`${cert.endDate}T23:59:59Z`).getTime() >= Date.now() ? "valid" : "expired";
}

/* ------------------------------------------------------------------ */
/* Storage: PostgreSQL first. In development only, if the database is  */
/* unreachable, certificates fall back to a local JSON file so the    */
/* demo flow works end to end. Production never uses the file.        */
/* ------------------------------------------------------------------ */

export type NewCertificate = Omit<WarrantyCertificate, "id" | "certificateNo" | "endDate" | "status" | "createdAt">;

export type WarrantyStoreResult<T> = { value: T; storage: "database" | "local-file" };

const LOCAL_FILE = path.join(process.cwd(), "data", "warranty-certificates.json");

async function readLocal(): Promise<WarrantyCertificate[]> {
  try {
    const parsed = JSON.parse(await readFile(LOCAL_FILE, "utf8")) as unknown;
    return Array.isArray(parsed) ? (parsed as WarrantyCertificate[]) : [];
  } catch {
    return [];
  }
}

async function writeLocal(certificates: WarrantyCertificate[]): Promise<void> {
  await mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await writeFile(LOCAL_FILE, `${JSON.stringify(certificates, null, 2)}\n`, "utf8");
}

function localAllowed(): boolean {
  return process.env.NODE_ENV === "development";
}

export async function listCertificates(q: string): Promise<WarrantyStoreResult<WarrantyCertificate[]>> {
  try {
    await ensureWarrantyTable();
    const certificates = await sequelize.query<WarrantyCertificate>(
      `SELECT ${WARRANTY_COLUMNS} FROM warranty_certificates
       WHERE (:q = '' OR certificate_no ILIKE :like OR customer_name ILIKE :like OR phone ILIKE :like OR city ILIKE :like)
       ORDER BY created_at DESC LIMIT 100`,
      { replacements: { q, like: `%${q}%` }, type: QueryTypes.SELECT },
    );
    const local = localAllowed() ? await readLocal() : [];
    const merged = [...local, ...certificates].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const needle = q.toLowerCase();
    return {
      value: needle ? merged.filter((c) => [c.certificateNo, c.customerName, c.phone, c.city].some((v) => v.toLowerCase().includes(needle))) : merged,
      storage: local.length ? "local-file" : "database",
    };
  } catch (error) {
    if (!localAllowed()) throw error;
    const needle = q.toLowerCase();
    const local = await readLocal();
    return {
      value: needle ? local.filter((c) => [c.certificateNo, c.customerName, c.phone, c.city].some((v) => v.toLowerCase().includes(needle))) : local,
      storage: "local-file",
    };
  }
}

export async function createCertificate(input: NewCertificate): Promise<WarrantyStoreResult<WarrantyCertificate>> {
  const endDate = warrantyEndDate(input.startDate, input.warrantyYears);
  try {
    await ensureWarrantyTable();
    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        const [certificate] = await sequelize.query<WarrantyCertificate>(
          `INSERT INTO warranty_certificates
             (certificate_no, customer_name, phone, email, property_address, city, service,
              system_used, area_sq_ft, start_date, warranty_years, end_date, notes, issued_by)
           VALUES (:certificateNo, :customerName, :phone, :email, :propertyAddress, :city, :service,
              :systemUsed, :areaSqFt, :startDate, :warrantyYears, :endDate, :notes, :issuedBy)
           RETURNING ${WARRANTY_COLUMNS}`,
          { replacements: { ...input, certificateNo: newCertificateNo(), endDate }, type: QueryTypes.SELECT },
        );
        return { value: certificate, storage: "database" };
      } catch (error) {
        const code = (error as { original?: { code?: string } }).original?.code;
        if (code !== "23505" || attempt === 4) throw error;
      }
    }
    throw new Error("Could not generate a certificate number.");
  } catch (error) {
    if (!localAllowed()) throw error;
    const local = await readLocal();
    let certificateNo = newCertificateNo();
    while (local.some((c) => c.certificateNo === certificateNo)) certificateNo = newCertificateNo();
    const certificate: WarrantyCertificate = {
      ...input,
      id: randomUUID(),
      certificateNo,
      endDate,
      status: "active",
      createdAt: new Date().toISOString(),
    };
    await writeLocal([certificate, ...local]);
    return { value: certificate, storage: "local-file" };
  }
}

export async function revokeCertificate(id: string): Promise<WarrantyStoreResult<WarrantyCertificate | null>> {
  try {
    await ensureWarrantyTable();
    const [certificate] = await sequelize.query<WarrantyCertificate>(
      `UPDATE warranty_certificates SET status = 'revoked', revoked_at = now(), updated_at = now()
       WHERE id = :id RETURNING ${WARRANTY_COLUMNS}`,
      { replacements: { id }, type: QueryTypes.SELECT },
    );
    if (certificate) return { value: certificate, storage: "database" };
  } catch (error) {
    if (!localAllowed()) throw error;
  }
  if (!localAllowed()) return { value: null, storage: "database" };
  const local = await readLocal();
  const index = local.findIndex((c) => c.id === id);
  if (index === -1) return { value: null, storage: "local-file" };
  local[index] = { ...local[index], status: "revoked" };
  await writeLocal(local);
  return { value: local[index], storage: "local-file" };
}

export async function findCertificate(certificateNo: string): Promise<WarrantyCertificate | null> {
  try {
    await ensureWarrantyTable();
    const [certificate] = await sequelize.query<WarrantyCertificate>(
      `SELECT ${WARRANTY_COLUMNS} FROM warranty_certificates WHERE upper(certificate_no) = :certificateNo LIMIT 1`,
      { replacements: { certificateNo }, type: QueryTypes.SELECT },
    );
    if (certificate) return certificate;
  } catch (error) {
    if (!localAllowed()) throw error;
  }
  if (!localAllowed()) return null;
  const local = await readLocal();
  return local.find((c) => c.certificateNo.toUpperCase() === certificateNo) ?? null;
}
