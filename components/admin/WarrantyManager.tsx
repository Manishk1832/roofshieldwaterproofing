"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FiAward, FiPrinter, FiRefreshCw, FiSearch, FiShield, FiSlash } from "react-icons/fi";

type Certificate = {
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
  state: "valid" | "expired" | "revoked";
  notes: string | null;
  issuedBy: string | null;
  createdAt: string;
};

const SERVICES = [
  "Roof & Terrace Waterproofing",
  "Wall Seepage Treatment",
  "PU Injection Grouting",
  "Basement Waterproofing",
  "Industrial Waterproofing",
  "Bathroom & Wet-Area Waterproofing",
];

const inputClass = "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-[13.5px] text-slate-800 outline-none transition focus:border-[#f28c28] focus:ring-2 focus:ring-orange-100";
const labelClass = "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500";

function formatDate(value: string): string {
  const date = new Date(`${value.slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function printCertificate(cert: Certificate) {
  const win = window.open("", "_blank", "width=1100,height=800");
  if (!win) return;
  const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const logo = `${window.location.origin}/images/roofshield-logo.png`;
  const years = `${cert.warrantyYears} Year${cert.warrantyYears > 1 ? "s" : ""}`;
  win.document.write(`<!doctype html><html><head><title>${esc(cert.certificateNo)} — RoofShield Warranty Certificate</title>
  <style>
    @page { size: A4 landscape; margin: 6mm; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; box-sizing: border-box; }
    body { font-family: "Segoe UI", Arial, sans-serif; margin: 0; color: #0b1b2b; }
    .cert { position: relative; overflow: hidden; border-radius: 22px; border: 3px solid #0e2f52; height: 196mm;
      display: flex; flex-direction: column;
      background: linear-gradient(160deg, #ffffff 55%, #eaf4fc 100%); padding: 0 0 16px; page-break-inside: avoid; }
    .cert::before { content: ""; position: absolute; inset: 10px; border: 1.5px solid #f96d2b;
      border-radius: 16px; pointer-events: none; }
    .watermark { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: 380px; opacity: 0.07; pointer-events: none; }
    .watermark-text { position: absolute; top: 54%; left: 50%; transform: translate(-50%, -50%) rotate(-24deg);
      font-size: 62px; font-weight: 900; letter-spacing: 0.18em; color: rgba(14,47,82,0.055);
      white-space: nowrap; pointer-events: none; }
    .head { position: relative; display: flex; align-items: center; gap: 20px;
      background: linear-gradient(100deg, #04101f 0%, #0a2440 55%, #16406e 100%);
      padding: 15px 40px; color: #fff; }
    .head img { height: 52px; width: auto; background: #fff; border-radius: 14px; padding: 6px 10px; }
    .brand { font-size: 26px; font-weight: 900; letter-spacing: 0.06em; line-height: 1; }
    .brand span { color: #f96d2b; }
    .tagline { margin-top: 5px; font-size: 12.5px; letter-spacing: 0.32em; text-transform: uppercase; color: #7dd3fc; }
    .head-right { margin-left: auto; text-align: right; font-size: 12.5px; line-height: 1.7; color: #cbd5e1; }
    .head-right strong { color: #fff; }
    .stripe { height: 7px; background: linear-gradient(90deg, #f96d2b, #38bdf8, #f96d2b); }
    .body { position: relative; text-align: center; padding: 16px 52px 0; flex: 1; }
    .kicker { font-size: 12px; font-weight: 800; letter-spacing: 0.42em; text-transform: uppercase; color: #ea580c; }
    h2 { font-family: Georgia, serif; font-size: 34px; margin: 5px 0 2px; color: #0a2440; letter-spacing: 0.02em; }
    .rule { width: 190px; height: 3px; margin: 9px auto; border-radius: 99px;
      background: linear-gradient(90deg, transparent, #f96d2b, transparent); }
    .intro { font-size: 13px; color: #475569; margin: 0 auto; max-width: 720px; line-height: 1.65; }
    .customer { font-family: Georgia, serif; font-size: 26px; font-weight: 700; color: #0e2f52; margin: 10px 0 2px; }
    .no { display: inline-block; margin-top: 9px; font-family: Consolas, monospace; font-size: 16px; font-weight: 700;
      color: #9a3412; background: #fff4ec; border: 1.5px dashed #f96d2b; border-radius: 999px; padding: 7px 22px; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 11px; margin: 16px auto 0; max-width: 880px; text-align: left; }
    .cell { background: rgba(255,255,255,0.85); border: 1px solid #dbeafe; border-top: 3px solid #38bdf8;
      border-radius: 14px; padding: 9px 14px; }
    .cell.orange { border-top-color: #f96d2b; }
    .cell label { display: block; font-size: 10px; font-weight: 800; letter-spacing: 0.2em;
      text-transform: uppercase; color: #94a3b8; margin-bottom: 5px; }
    .cell div { font-size: 13.5px; font-weight: 700; color: #0a2440; line-height: 1.45; }
    .foot { position: relative; display: flex; align-items: flex-end; justify-content: space-between;
      gap: 30px; padding: 14px 52px 0; }
    .seal { width: 94px; height: 94px; border-radius: 50%; flex-shrink: 0; display: flex; flex-direction: column;
      align-items: center; justify-content: center; text-align: center; color: #fff;
      background: radial-gradient(circle at 32% 28%, #ffb37e, #f96d2b 55%, #c2410c);
      border: 3px dashed rgba(255,255,255,0.85); outline: 3px solid #f96d2b; transform: rotate(-8deg); }
    .seal strong { font-size: 18px; line-height: 1; }
    .seal span { font-size: 9px; font-weight: 800; letter-spacing: 0.22em; text-transform: uppercase; margin-top: 4px; }
    .sign { text-align: center; font-size: 12px; color: #64748b; }
    .sign .line { width: 210px; border-bottom: 1.5px solid #0e2f52; height: 24px; margin-bottom: 7px; }
    .sign strong { color: #0a2440; font-size: 13px; }
    .verify { max-width: 430px; font-size: 12px; line-height: 1.65; color: #64748b; }
    .verify strong { color: #0a2440; }
  </style></head>
  <body><div class="cert">
    <img class="watermark" src="${logo}" alt="" />
    <div class="watermark-text">ROOFSHIELD</div>
    <div class="head">
      <img src="${logo}" alt="RoofShield logo" />
      <div>
        <div class="brand">ROOF<span>SHIELD</span></div>
        <div class="tagline">Waterproofing Solutions</div>
      </div>
      <div class="head-right">
        <strong>+91 8799761140</strong> · info@roofshieldwaterproofing.com<br/>
        Noida, Ghaziabad, Delhi NCR, India<br/>
        <strong>roofshieldwaterproofing.com</strong>
      </div>
    </div>
    <div class="stripe"></div>
    <div class="body">
      <div class="kicker">Certificate of Warranty</div>
      <h2>Waterproofing Warranty</h2>
      <div class="rule"></div>
      <p class="intro">This is to certify that the waterproofing work carried out by
        <strong>RoofShield Waterproofing Solutions</strong> at the property below is covered under our
        workmanship warranty for the period stated on this certificate.</p>
      <div class="customer">${esc(cert.customerName)}</div>
      <div class="no">${esc(cert.certificateNo)}</div>
      <div class="grid">
        <div class="cell"><label>Property</label><div>${esc(cert.propertyAddress)}, ${esc(cert.city)}</div></div>
        <div class="cell orange"><label>Service</label><div>${esc(cert.service)}${cert.systemUsed ? `<br/><span style="font-weight:500;color:#475569">${esc(cert.systemUsed)}</span>` : ""}</div></div>
        <div class="cell"><label>Area Covered</label><div>${cert.areaSqFt ? `${cert.areaSqFt.toLocaleString("en-IN")} sq ft` : "As per project agreement"}</div></div>
        <div class="cell orange"><label>Warranty Period</label><div>${years}</div></div>
        <div class="cell"><label>Valid From</label><div>${formatDate(cert.startDate)}</div></div>
        <div class="cell orange"><label>Valid Until</label><div>${formatDate(cert.endDate)}</div></div>
      </div>
    </div>
    <div class="foot">
      <p class="verify"><strong>Verify this certificate</strong> anytime at <strong>roofshieldwaterproofing.com</strong> using the
        certificate number and your registered phone number. Coverage is governed by the written project
        agreement and workmanship terms issued with this certificate.</p>
      <div class="seal"><strong>${esc(years)}</strong><span>Warranty</span></div>
      <div class="sign"><div class="line"></div><strong>Authorised Signatory</strong><br/>RoofShield Waterproofing Solutions</div>
    </div>
  </div>
  <script>window.addEventListener("load", function () { setTimeout(function () { window.print(); }, 350); });</script>
  </body></html>`);
  win.document.close();
}

export default function WarrantyManager() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [issuing, setIssuing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    customerName: "", phone: "", email: "", propertyAddress: "", city: "Noida",
    service: SERVICES[0], systemUsed: "", areaSqFt: "", startDate: today, warrantyYears: "5", notes: "",
  });

  const load = useCallback(async (q: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/warranty?q=${encodeURIComponent(q)}`, { cache: "no-store" });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.message || "Could not load certificates.");
      setCertificates(body.certificates ?? []);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load certificates.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { void load(query); }, 250);
    return () => window.clearTimeout(timer);
  }, [load, query]);

  async function issue(event: FormEvent) {
    event.preventDefault();
    setIssuing(true); setError(""); setSuccess("");
    try {
      const response = await fetch("/api/admin/warranty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, warrantyYears: Number(form.warrantyYears), areaSqFt: form.areaSqFt ? Number(form.areaSqFt) : null }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.message || "Certificate could not be issued.");
      setSuccess(`Certificate ${body.certificate.certificateNo} issued for ${body.certificate.customerName}. Valid until ${formatDate(body.certificate.endDate)}.${body.storage === "local-file" ? " Saved locally (database unavailable — demo mode)." : ""}`);
      setForm((prev) => ({ ...prev, customerName: "", phone: "", email: "", propertyAddress: "", areaSqFt: "", notes: "" }));
      await load(query);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Certificate could not be issued.");
    } finally { setIssuing(false); }
  }

  async function revoke(cert: Certificate) {
    if (!window.confirm(`Revoke certificate ${cert.certificateNo}? The customer will no longer be able to verify it as valid.`)) return;
    const response = await fetch("/api/admin/warranty", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: cert.id, action: "revoke" }),
    });
    if (response.ok) void load(query);
    else setError("Certificate could not be revoked.");
  }

  const set = (key: keyof typeof form) => (event: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <form onSubmit={issue} className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="flex items-center gap-2 text-[16px] font-bold text-[#12345b]"><FiAward className="text-[#f28c28]" /> Issue warranty certificate</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">The customer can verify it on the landing page with the certificate number and their phone number.</p>
        <div className="mt-5 space-y-4">
          <div><label className={labelClass}>Customer name *</label><input required value={form.customerName} onChange={set("customerName")} className={inputClass} placeholder="e.g. Ramesh Gupta" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelClass}>Phone *</label><input required value={form.phone} onChange={set("phone")} className={inputClass} placeholder="98765 43210" inputMode="tel" /></div>
            <div><label className={labelClass}>Email</label><input type="email" value={form.email} onChange={set("email")} className={inputClass} placeholder="Optional" /></div>
          </div>
          <div><label className={labelClass}>Property address *</label><textarea required value={form.propertyAddress} onChange={set("propertyAddress")} className={inputClass} rows={2} placeholder="House / society, sector, landmark" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelClass}>City *</label><input required value={form.city} onChange={set("city")} className={inputClass} /></div>
            <div><label className={labelClass}>Area (sq ft)</label><input type="number" min="1" value={form.areaSqFt} onChange={set("areaSqFt")} className={inputClass} placeholder="Optional" /></div>
          </div>
          <div><label className={labelClass}>Service *</label>
            <select value={form.service} onChange={set("service")} className={inputClass}>
              {SERVICES.map((service) => <option key={service}>{service}</option>)}
            </select>
          </div>
          <div><label className={labelClass}>System / material used</label><input value={form.systemUsed} onChange={set("systemUsed")} className={inputClass} placeholder="e.g. Elastomeric PU membrane, 5 coats" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelClass}>Warranty start *</label><input type="date" required value={form.startDate} onChange={set("startDate")} className={inputClass} /></div>
            <div><label className={labelClass}>Warranty years *</label><input type="number" min="1" max="30" required value={form.warrantyYears} onChange={set("warrantyYears")} className={inputClass} /></div>
          </div>
          <div><label className={labelClass}>Notes (internal)</label><textarea value={form.notes} onChange={set("notes")} className={inputClass} rows={2} placeholder="Optional" /></div>
        </div>
        {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">{error}</p>}
        {success && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-[13px] font-medium text-emerald-700">{success}</p>}
        <button type="submit" disabled={issuing} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#f28c28] px-4 py-3 text-[13.5px] font-bold text-white transition hover:bg-[#ea580c] disabled:opacity-60">
          <FiShield /> {issuing ? "Issuing…" : "Issue certificate"}
        </button>
      </form>

      <section className="h-fit rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <h3 className="text-[16px] font-bold text-[#12345b]">Issued certificates <span className="text-slate-400">({certificates.length})</span></h3>
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search number, name, phone, city" className="w-64 rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-[13px] outline-none focus:border-[#f28c28]" />
          </div>
        </div>
        {loading ? (
          <p className="flex items-center gap-2 p-6 text-[13.5px] text-slate-500"><FiRefreshCw className="animate-spin" /> Loading certificates…</p>
        ) : certificates.length === 0 ? (
          <p className="p-6 text-[13.5px] text-slate-500">No certificates yet. Issue the first one using the form.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {certificates.map((cert) => (
              <li key={cert.id} className="flex flex-wrap items-center gap-4 p-5">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[13.5px] font-bold text-[#12345b]">{cert.certificateNo}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide ${cert.state === "valid" ? "bg-emerald-50 text-emerald-700" : cert.state === "expired" ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>{cert.state}</span>
                  </p>
                  <p className="mt-1 truncate text-[13.5px] font-semibold text-slate-800">{cert.customerName} · {cert.phone}</p>
                  <p className="mt-0.5 truncate text-[12.5px] text-slate-500">{cert.service} · {cert.city} · {formatDate(cert.startDate)} → {formatDate(cert.endDate)} ({cert.warrantyYears} yr)</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button type="button" onClick={() => printCertificate(cert)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"><FiPrinter /> Print</button>
                  {cert.status === "active" && (
                    <button type="button" onClick={() => void revoke(cert)} className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 px-3.5 py-2 text-[12.5px] font-semibold text-red-600 transition hover:bg-red-50"><FiSlash /> Revoke</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
