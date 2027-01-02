"use client";

import { FormEvent, ReactNode, useCallback, useEffect, useState } from "react";
import {
  FiActivity, FiBarChart2, FiCheck,
  FiChevronDown, FiChevronLeft, FiChevronRight, FiClipboard, FiClock, FiDownload,
  FiFileText, FiFilter, FiHome, FiImage, FiLogOut, FiMapPin, FiMenu, FiMessageSquare, FiPhone,
  FiRefreshCw, FiSearch, FiShield, FiUsers, FiX, FiBriefcase, FiPlus, FiTrash2,
} from "react-icons/fi";
import BlogsManager from "@/components/admin/BlogsManager";
import OperationsManager from "@/components/admin/OperationsManager";
import BusinessManager from "@/components/admin/BusinessManager";
import GalleryManager from "@/components/admin/GalleryManager";
import WarrantyManager from "@/components/admin/WarrantyManager";
import { readAdminResponse } from "@/lib/admin-client";

type View = "overview" | "enquiries" | "analytics" | "blogs" | "gallery" | "people" | "projects" | "finance" | "administration" | "warranty";
type AdminUser = { id: string; name: string; email: string; role: string; permissions: string[] };
type QuoteLine = { description: string; quantity: number; rate: number };
type QuoteDetails = { lines: QuoteLine[]; taxPercent: number; validDays: number; terms: string };
type Enquiry = {
  id: string; reference: string; fullName: string; phone: string; email: string | null;
  propertyType: string; service: string; location: string; areaSqFt: number | null;
  description?: string; source: string; landingPage: string | null; status: string; outcome?: string | null; projectId?: string | null;
  priority: string; quotationAmount: string | number | null; quoteDetails?: QuoteDetails | null; createdAt: string; assignedTo?: string | null;
};
type Activity = { id: string; type: string; body: string; created_at: string; user_name?: string | null };
type Assignee = { id: string; name: string; email: string; role: string };
type FollowUp = { id: string; dueAt: string; note: string; completedAt: string | null; assignedTo: string | null; assigneeName?: string | null };
type QuoteVersion = { id: string; reference: string; version: number; total: number | string; status: string; validUntil: string; createdAt: string; sentAt: string | null; documentToken: string };
type Communication = { id: string; channel: string; purpose: string; recipient: string; status: string; detail: string; createdAt: string; quoteReference?: string | null };
type DashboardData = {
  metrics: Record<string, string | number>;
  visitsByDay: { day: string; visits: string | number; enquiries: string | number }[];
  leadsByStatus: { status: string; total: string | number }[];
  enquiriesByService: { service: string; total: string | number }[];
  enquiriesByLocation: { location: string; total: string | number }[];
  trafficSources: { source: string; total: string | number }[];
  recentEnquiries: Enquiry[];
};

const statuses = ["new", "contact_pending", "contacted", "inspection_scheduled", "quotation_requested", "quotation_sent", "negotiation", "approved", "rejected", "won", "lost", "spam"];
const statusLabel = (value: string) => value.replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase());
const number = (value: string | number | undefined) => Number(value || 0);
const formatNumber = (value: string | number | undefined) => new Intl.NumberFormat("en-IN").format(number(value));
const formatMoney = (value: string | number | undefined) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(number(value));
const formatDate = (value: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
const statusTone = (status: string) => ({
  new: "bg-blue-50 text-blue-700 ring-blue-600/15", contact_pending: "bg-sky-50 text-sky-700 ring-sky-600/15", contacted: "bg-violet-50 text-violet-700 ring-violet-600/15",
  inspection_scheduled: "bg-amber-50 text-amber-800 ring-amber-600/15", quotation_requested: "bg-yellow-50 text-yellow-800 ring-yellow-600/15", quotation_sent: "bg-orange-50 text-orange-800 ring-orange-600/15",
  negotiation: "bg-cyan-50 text-cyan-800 ring-cyan-600/15", won: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/15", rejected: "bg-rose-50 text-rose-700 ring-rose-600/15", lost: "bg-slate-100 text-slate-600 ring-slate-500/15", spam: "bg-rose-50 text-rose-700 ring-rose-600/15",
}[status] || "bg-slate-100 text-slate-600 ring-slate-500/15");

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,.025)] ${className}`}>{children}</section>;
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusTone(status)}`}>{statusLabel(status)}</span>;
}

function MiniLineChart({ data, height = 190, compact = false }: { data: { day: string; visits: string | number; enquiries: string | number }[]; height?: number; compact?: boolean }) {
  const width = 640;
  const pad = { left: 12, right: 12, top: 12, bottom: 28 };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const max = Math.max(1, ...data.flatMap((item) => [number(item.visits), number(item.enquiries)]));
  const points = (key: "visits" | "enquiries") => data.map((item, index) => {
    const x = pad.left + (data.length < 2 ? plotWidth / 2 : (index / (data.length - 1)) * plotWidth);
    const y = pad.top + plotHeight - (number(item[key]) / max) * plotHeight;
    return `${x},${y}`;
  }).join(" ");
  const ticks = [0, .5, 1];
  return <div className="w-full">
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Daily visits and enquiries over the last 30 days" className="h-auto w-full overflow-visible">
      <defs><linearGradient id="visit-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity=".18"/><stop offset="100%" stopColor="#2563eb" stopOpacity="0"/></linearGradient></defs>
      {ticks.map((tick) => { const y = pad.top + plotHeight * tick; return <g key={tick}><line x1={pad.left} x2={width - pad.right} y1={y} y2={y} stroke="#e8edf3" strokeDasharray={tick === 1 ? undefined : "3 5"}/><text x={pad.left} y={y - 5} fill="#94a3b8" fontSize="10">{Math.round(max * (1 - tick))}</text></g>; })}
      {data.length > 1 && <polygon points={`${pad.left},${pad.top + plotHeight} ${points("visits")} ${width - pad.right},${pad.top + plotHeight}`} fill="url(#visit-fill)"/>}
      <polyline points={points("visits")} fill="none" stroke="#2563eb" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points={points("enquiries")} fill="none" stroke="#f28c28" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      {!compact && data.filter((_, index) => index % Math.max(1, Math.floor(data.length / 5)) === 0 || index === data.length - 1).map((item, index) => {
        const originalIndex = data.indexOf(item); const x = pad.left + (data.length < 2 ? plotWidth / 2 : (originalIndex / (data.length - 1)) * plotWidth);
        return <text key={`${item.day}-${index}`} x={x} y={height - 5} fill="#94a3b8" fontSize="10" textAnchor={originalIndex === 0 ? "start" : originalIndex === data.length - 1 ? "end" : "middle"}>{item.day}</text>;
      })}
    </svg>
    {data.length === 0 && <p className="py-5 text-center text-xs text-slate-500">No analytics events for this period yet.</p>}
  </div>;
}

function Bars({ items, labelKey, valueKey, color = "bg-blue-600" }: { items: { [key: string]: string | number }[]; labelKey: string; valueKey: string; color?: string }) {
  const max = Math.max(1, ...items.map((item) => number(item[valueKey])));
  if (!items.length || items.every((item) => !number(item[valueKey]))) return <p className="py-8 text-center text-sm text-slate-500">No recorded data yet.</p>;
  return <div className="space-y-4">{items.map((item) => <div key={String(item[labelKey])}>
    <div className="mb-1.5 flex justify-between gap-3 text-xs"><span className="truncate font-medium text-slate-700">{String(item[labelKey])}</span><span className="shrink-0 text-slate-500">{formatNumber(item[valueKey])}</span></div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${color}`} style={{ width: `${Math.max(2, number(item[valueKey]) / max * 100)}%` }}/></div>
  </div>)}</div>;
}

export default function AdminConsole() {
  const [signedIn, setSignedIn] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [view, setView] = useState<View>("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [assignees, setAssignees] = useState<Assignee[]>([]);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [quoteVersions, setQuoteVersions] = useState<QuoteVersion[]>([]);
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState("");
  const [draftStatus, setDraftStatus] = useState("");
  const [draftOutcome, setDraftOutcome] = useState("");
  const [draftPriority, setDraftPriority] = useState("");
  const [draftQuote, setDraftQuote] = useState("");
  const [draftQuoteDetails, setDraftQuoteDetails] = useState<QuoteDetails | null>(null);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const params = new URLSearchParams({ q: query, page: String(page), limit: "25" });
      if (filter) params.set("status", filter);
      const identityResponse = await fetch("/api/admin/login", { cache: "no-store" });
      if (identityResponse.status === 401) { setSignedIn(false); return; }
      const identityBody = await readAdminResponse(identityResponse);
      if (!identityResponse.ok) throw new Error(identityBody.message || "Could not validate admin session.");
      const currentUser = identityBody.user as AdminUser;
      setUser(currentUser);
      // A valid identity opens the dashboard even if a data request fails
      // (e.g. local database not running yet); the error shows inside.
      setSignedIn(true);
      const canReadEnquiries = currentUser.permissions.includes("*") || currentUser.permissions.includes("enquiries:read") || currentUser.permissions.includes("enquiries:assigned:read");
      const canReadAnalytics = currentUser.permissions.includes("*") || currentUser.permissions.includes("analytics:read");
      const canEditContent = currentUser.permissions.includes("*") || currentUser.permissions.includes("content:write");
      const canManagePeople = currentUser.permissions.includes("*") || currentUser.permissions.includes("employees:read");
      const canManageProjects = currentUser.permissions.includes("*") || currentUser.permissions.includes("projects:read");
      const canManageFinance = currentUser.permissions.includes("*") || currentUser.permissions.some((permission) => ["finance:read", "inventory:read", "reports:read"].includes(permission));
      const canManageAdministration = currentUser.permissions.includes("*") || currentUser.permissions.some((permission) => ["reviews:read", "notifications:read", "settings:read", "security:read"].includes(permission));
      const [leadResponse, overviewResponse] = await Promise.all([
        canReadEnquiries ? fetch(`/api/admin/enquiries?${params}`, { cache: "no-store" }) : Promise.resolve(null),
        canReadAnalytics ? fetch("/api/admin/overview", { cache: "no-store" }) : Promise.resolve(null),
      ]);
      if (leadResponse?.ok) {
        const leadData = await readAdminResponse(leadResponse);
        setEnquiries(leadData.enquiries); setTotal(leadData.pagination.total); setPages(Math.max(1, leadData.pagination.pages));
      } else if (leadResponse) {
        const leadData = await readAdminResponse(leadResponse);
        setEnquiries([]); setTotal(0); setPages(1);
        setError(leadData.message || "Could not load enquiries. Check the local database connection.");
      } else { setEnquiries([]); setTotal(0); setPages(1); }
      if (overviewResponse?.ok) setDashboard(await readAdminResponse(overviewResponse) as DashboardData);
      else if (!canReadAnalytics) setDashboard(null);
      if (!canReadAnalytics && !canReadEnquiries && canEditContent) setView("blogs");
      else if (!canReadAnalytics && !canReadEnquiries && !canEditContent && canManagePeople) setView("people");
      else if (!canReadAnalytics && !canReadEnquiries && !canEditContent && !canManagePeople && canManageProjects) setView("projects");
      else if (!canReadAnalytics && !canReadEnquiries && !canEditContent && !canManagePeople && !canManageProjects && canManageFinance) setView("finance");
      else if (!canReadAnalytics && !canReadEnquiries && !canEditContent && !canManagePeople && !canManageProjects && !canManageFinance && canManageAdministration) setView("administration");
      else if (!canReadAnalytics && canReadEnquiries) setView("enquiries");
      setSignedIn(true);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to load admin data."); }
    finally { setLoading(false); }
  }, [query, filter, page]);

  useEffect(() => { const timer = window.setTimeout(() => { void loadData(); }, 180); return () => window.clearTimeout(timer); }, [loadData]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Sign in failed.");
      setUser(body.user); setPassword(""); setSignedIn(true); await loadData();
    } catch (err) { setError(err instanceof Error ? err.message : "Sign in failed."); }
    finally { setLoading(false); }
  }

  async function openLead(id: string) {
    setDetailLoading(true); setError("");
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, { cache: "no-store" });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not load enquiry details.");
      setSelected(body.enquiry); setActivities(body.activities || []);
      setAssignees(body.assignees || []); setFollowUps(body.followUps || []); setQuoteVersions(body.quotations || []); setCommunications(body.communications || []);
      setDraftStatus(body.enquiry.status); setDraftPriority(body.enquiry.priority); setDraftQuote(body.enquiry.quotationAmount == null ? "" : String(body.enquiry.quotationAmount)); setNote("");
      setDraftOutcome(body.enquiry.outcome || "");
      setDraftQuoteDetails(body.enquiry.quoteDetails || { lines: [{ description: body.enquiry.service, quantity: 1, rate: Number(body.enquiry.quotationAmount) || 0 }], taxPercent: 0, validDays: 15, terms: "" });
    } catch (err) { setError(err instanceof Error ? err.message : "Could not load enquiry details."); }
    finally { setDetailLoading(false); }
  }

  async function saveLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selected) return;
    setSaving(true); setError("");
    try {
      const response = await fetch(`/api/admin/enquiries/${selected.id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: draftStatus, outcome: draftOutcome, priority: draftPriority, assignedTo: selected.assignedTo || null, quotationAmount: draftQuote ? Number(draftQuote) : null, quoteDetails: draftQuoteDetails, ...(note.trim() ? { internalNote: note.trim() } : {}) }),
      });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not save enquiry.");
      setSelected(body.enquiry); setNote(""); await openLead(body.enquiry.id); await loadData();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save enquiry."); }
    finally { setSaving(false); }
  }

  async function signOut() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setSignedIn(false); setUser(null); setEnquiries([]); setDashboard(null); setSelected(null);
  }

  function exportCsv() {
    const params = new URLSearchParams({ q: query });
    if (filter) params.set("status", filter);
    window.location.assign(`/api/admin/enquiries/export?${params}`);
  }

  const metrics = dashboard?.metrics || {};
  if (!signedIn) return <LoginScreen email={email} password={password} loading={loading} error={error} onEmail={setEmail} onPassword={setPassword} onSubmit={signIn}/>;

  const canReadEnquiries = user?.permissions.includes("*") || user?.permissions.includes("enquiries:read") || user?.permissions.includes("enquiries:assigned:read");
  const canReadAnalytics = user?.permissions.includes("*") || user?.permissions.includes("analytics:read");
  const canEditContent = user?.permissions.includes("*") || user?.permissions.includes("content:write");
  const canManagePeople = user?.permissions.includes("*") || user?.permissions.includes("employees:read");
  const canManageProjects = user?.permissions.includes("*") || user?.permissions.includes("projects:read");
  const canManageFinance = user?.permissions.includes("*") || user?.permissions.some((permission) => ["finance:read", "inventory:read", "reports:read"].includes(permission));
  const canManageAdministration = user?.permissions.includes("*") || user?.permissions.some((permission) => ["reviews:read", "notifications:read", "settings:read", "security:read"].includes(permission));
  const nav = [
    ...(canReadAnalytics ? [{ key: "overview" as const, label: "Overview", icon: <FiHome/> }] : []),
    ...(canReadEnquiries ? [{ key: "enquiries" as const, label: "Enquiries", icon: <FiUsers/>, count: number(metrics.new_enquiries) }] : []),
    ...(canReadAnalytics ? [{ key: "analytics" as const, label: "Analytics", icon: <FiBarChart2/> }] : []),
    ...(canManagePeople ? [{ key: "people" as const, label: "People", icon: <FiUsers/> }] : []),
    ...(canManageProjects ? [{ key: "projects" as const, label: "Projects", icon: <FiMapPin/> }] : []),
    ...(canManageFinance ? [{ key: "finance" as const, label: "Finance", icon: <FiBriefcase/> }] : []),
    ...(canManageFinance ? [{ key: "warranty" as const, label: "Warranty", icon: <FiShield/> }] : []),
    ...(canManageAdministration ? [{ key: "administration" as const, label: "Admin & insights", icon: <FiShield/> }] : []),
    ...(canEditContent ? [{ key: "blogs" as const, label: "Blogs", icon: <FiFileText/>, count: number(metrics.published_blogs) }] : []),
    ...(canEditContent ? [{ key: "gallery" as const, label: "Gallery", icon: <FiImage/> }] : []),
  ];

  return <div className="min-h-screen bg-[#f3f6fa] text-slate-900">
    {mobileNav && <button aria-label="Close navigation overlay" onClick={() => setMobileNav(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col bg-[#12345b] text-white transition-transform duration-200 ${mobileNav ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
      <div className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6"><div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-0.5"><img src="/images/roofshield-logo.png" alt="RoofShield logo" className="h-full w-full object-contain"/></div><div><p className="text-[15px] font-bold tracking-wide">RoofShield</p><p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[.18em] text-blue-200">Operations CRM</p></div><button onClick={() => setMobileNav(false)} className="ml-auto rounded p-2 text-blue-100 lg:hidden" aria-label="Close navigation"><FiX/></button></div>
      <div className="px-4 pt-7"><p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-blue-200/70">Workspace</p><nav className="space-y-1" aria-label="CRM navigation">{nav.map((item) => <button key={item.key} onClick={() => { setView(item.key); setMobileNav(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition ${view === item.key ? "bg-white/12 text-white shadow-inner" : "text-blue-100 hover:bg-white/[.07] hover:text-white"}`}><span className="text-[17px]">{item.icon}</span><span>{item.label}</span>{item.count ? <span className="ml-auto rounded-full bg-[#f28c28] px-2 py-0.5 text-[10px] font-bold text-white">{formatNumber(item.count)}</span> : null}</button>)}</nav></div>
      <div className="mt-8 px-4"><p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-blue-200/70">Quick access</p><button onClick={() => { setView("enquiries"); setFilter("new"); setPage(1); setMobileNav(false); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium text-blue-100 transition hover:bg-white/[.07] hover:text-white"><FiClock className="text-[17px]"/>New leads</button><button onClick={() => { setView("enquiries"); setFilter("inspection_scheduled"); setPage(1); setMobileNav(false); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium text-blue-100 transition hover:bg-white/[.07] hover:text-white"><FiClipboard className="text-[17px]"/>Inspections</button></div>
      <div className="mt-auto p-4"><div className="mb-3 rounded-lg border border-white/10 bg-white/[.06] p-3"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400"/><span className="text-[11px] font-semibold text-blue-50">PostgreSQL connected</span></div><p className="mt-1 pl-4 text-[10px] text-blue-200/80">CRM data is up to date</p></div><div className="flex items-center gap-3 rounded-lg px-2 py-2"><div className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-sm font-bold">{(user?.name || "A").slice(0, 1).toUpperCase()}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{user?.name || "Administrator"}</p><p className="truncate text-[10px] capitalize text-blue-200">{(user?.role || "admin").replaceAll("_", " ")}</p></div><button onClick={signOut} className="rounded-md p-2 text-blue-200 hover:bg-white/10 hover:text-white" title="Sign out" aria-label="Sign out"><FiLogOut/></button></div></div>
    </aside>

    <div className="min-h-screen lg:pl-[258px]">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur"><div className="flex h-[76px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-9"><div className="flex min-w-0 items-center gap-3"><button onClick={() => setMobileNav(true)} className="rounded-md border border-slate-200 p-2 text-slate-600 lg:hidden" aria-label="Open navigation"><FiMenu/></button><div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-400">RoofShield / Workspace</p><h1 className="mt-1 truncate text-lg font-bold text-[#12345b]">{view === "overview" ? "Overview" : view === "enquiries" ? "Enquiry management" : view === "blogs" ? "Blog management" : view === "gallery" ? "Gallery management" : view === "people" ? "People" : view === "projects" ? "Projects" : view === "finance" ? "Finance" : view === "warranty" ? "Warranty certificates" : view === "administration" ? "Admin & insights" : "Website analytics"}</h1></div></div><div className="flex items-center gap-2 sm:gap-3"><div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>System online</div><button onClick={() => void loadData()} className="rounded-lg border border-slate-200 p-2.5 text-slate-500 transition hover:border-slate-300 hover:bg-slate-50" title="Refresh data" aria-label="Refresh data"><FiRefreshCw className={loading ? "animate-spin" : ""}/></button><div className="hidden h-8 w-px bg-slate-200 sm:block"/><div className="hidden text-right sm:block"><p className="text-xs font-semibold text-slate-800">{user?.name || "Administrator"}</p><p className="text-[10px] capitalize text-slate-500">{(user?.role || "admin").replaceAll("_", " ")}</p></div><div className="grid h-9 w-9 place-items-center rounded-full bg-[#12345b] text-xs font-bold text-white sm:hidden">{(user?.name || "A").slice(0, 1).toUpperCase()}</div></div></div></header>

      <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
        {view !== "blogs" && <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-medium text-slate-500">Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}</p><h2 className="mt-1 text-2xl font-bold tracking-tight text-[#12345b]">{view === "overview" ? "Business at a glance" : view === "enquiries" ? "Manage your enquiries" : view === "gallery" ? "Manage homepage photos" : view === "people" ? "Employee management" : view === "projects" ? "Project management" : view === "finance" ? "Quotations and billing" : view === "warranty" ? "Issue and manage warranty certificates" : view === "administration" ? "Reviews, reports and controls" : "Understand your website traffic"}</h2><p className="mt-1.5 text-sm text-slate-500">{view === "overview" ? "A live view of enquiries and consented website activity." : view === "enquiries" ? "Track, qualify and follow up on incoming leads." : view === "gallery" ? "Upload and manage photos displayed in the homepage gallery." : view === "people" ? "Profiles, attendance, tasks, leave and work reports." : view === "projects" ? "Site visits, project progress, team assignments and photos." : view === "finance" ? "Quotations, invoices, payment history, expenses and inventory." : view === "warranty" ? "Issue waterproofing warranty certificates customers can verify on the website." : view === "administration" ? "Customer reviews, notifications, website settings, accounts, permissions and audit logs." : "First-party analytics from visitors who gave consent."}</p></div>{view === "enquiries" && <button onClick={exportCsv} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#12345b] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1b4778]"><FiDownload/>Export CSV</button>}</div>}
        {error && <div role="alert" className="mb-5 flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"><span>{error}</span><button onClick={() => setError("")} aria-label="Dismiss error"><FiX/></button></div>}
        {view === "warranty" ? <WarrantyManager/> : view === "gallery" ? <GalleryManager/> : view === "people" ? <OperationsManager key="people" scope="people"/> : view === "projects" ? <OperationsManager key="projects" scope="projects"/> : view === "finance" ? <BusinessManager key="finance" permissions={user?.permissions || []} scope="finance"/> : view === "administration" ? <BusinessManager key="administration" permissions={user?.permissions || []} scope="administration"/> : !dashboard && loading ? <div className="grid min-h-64 place-items-center text-sm text-slate-500"><span className="inline-flex items-center gap-2"><FiRefreshCw className="animate-spin"/>Loading CRM data…</span></div> : view === "overview" ? <Overview dashboard={dashboard} onOpenEnquiries={() => setView("enquiries")} onOpenLead={openLead}/> : view === "analytics" ? <Analytics dashboard={dashboard}/> : view === "blogs" ? <BlogsManager/> : <EnquiriesView enquiries={enquiries} query={query} filter={filter} page={page} pages={pages} total={total} loading={loading} onQuery={(value) => { setQuery(value); setPage(1); }} onFilter={(value) => { setFilter(value); setPage(1); }} onPage={setPage} onOpen={openLead} onExport={exportCsv}/>}
        <footer className="mt-8 flex flex-col gap-1 border-t border-slate-200 pt-4 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between"><span>RoofShield operations · CRM data is stored in PostgreSQL</span><span>Analytics may undercount or overcount visitors due to consent and blocked scripts.</span></footer>
      </main>
    </div>
    {selected && <LeadDrawer enquiry={selected} activities={activities} assignees={assignees} followUps={followUps} quoteVersions={quoteVersions} communications={communications} onRefresh={async () => openLead(selected.id)} loading={detailLoading} saving={saving} note={note} status={draftStatus} outcome={draftOutcome} priority={draftPriority} quote={draftQuote} quoteDetails={draftQuoteDetails} onClose={() => setSelected(null)} onNote={setNote} onStatus={setDraftStatus} onOutcome={setDraftOutcome} onPriority={setDraftPriority} onAssignedTo={(assignedTo) => setSelected((current) => current ? { ...current, assignedTo } : current)} onQuote={setDraftQuote} onQuoteDetails={setDraftQuoteDetails} onSave={saveLead}/>}
  </div>;
}

function LoginScreen({ email, password, loading, error, onEmail, onPassword, onSubmit }: { email: string; password: string; loading: boolean; error: string; onEmail: (value: string) => void; onPassword: (value: string) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <main className="flex min-h-screen bg-[#eef2f7] text-slate-900"><div className="hidden flex-1 flex-col justify-between overflow-hidden bg-[#12345b] p-12 text-white lg:flex"><div className="flex items-center gap-3"><div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-0.5"><img src="/images/roofshield-logo.png" alt="RoofShield logo" className="h-full w-full object-contain"/></div><div><p className="font-bold">RoofShield</p><p className="text-[10px] uppercase tracking-[.2em] text-blue-200">Waterproofing solutions</p></div></div><div className="relative z-10 max-w-xl"><p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-orange-300">Operations workspace</p><h1 className="text-4xl font-bold leading-tight">Every enquiry gets a clear next step.</h1><p className="mt-5 max-w-md text-sm leading-6 text-blue-100">Review incoming requests, coordinate inspections and keep customer follow-ups moving from one place.</p></div><div className="text-xs text-blue-200">Private workspace · Delhi NCR</div><div className="pointer-events-none absolute -bottom-40 left-[20%] h-[450px] w-[450px] rounded-full border border-white/10"/><div className="pointer-events-none absolute -bottom-28 left-[25%] h-[350px] w-[350px] rounded-full border border-white/10"/></div><div className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10"><div className="w-full max-w-[400px]"><div className="mb-8 lg:hidden"><div className="mb-4 grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-white p-0.5"><img src="/images/roofshield-logo.png" alt="RoofShield logo" className="h-full w-full object-contain"/></div><p className="text-xs font-bold uppercase tracking-[.16em] text-blue-700">RoofShield CRM</p></div><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Secure sign in</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-[#12345b]">Welcome back</h2><p className="mt-2 text-sm leading-6 text-slate-500">Sign in with your administrator account to open the CRM.</p><form onSubmit={onSubmit} className="mt-8 space-y-5"><label className="block text-xs font-semibold text-slate-700">Work email<input required type="email" autoComplete="username" value={email} onChange={(event) => onEmail(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" placeholder="you@company.com"/></label><label className="block text-xs font-semibold text-slate-700">Password<input required type="password" autoComplete="current-password" value={password} onChange={(event) => onPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" placeholder="Enter your password"/></label>{error && <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs leading-5 text-rose-800">{error}</div>}<button disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#12345b] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1b4778] disabled:cursor-wait disabled:opacity-60">{loading ? <><FiRefreshCw className="animate-spin"/>Signing in…</> : <>Sign in to CRM<FiChevronRight/></>}</button></form><p className="mt-8 border-t border-slate-200 pt-5 text-center text-[11px] text-slate-400">Authorized RoofShield personnel only</p></div></div></main>;
}

function Overview({ dashboard, onOpenEnquiries, onOpenLead }: { dashboard: DashboardData | null; onOpenEnquiries: () => void; onOpenLead: (id: string) => void }) {
  const metrics = dashboard?.metrics || {};
  const cards = [
    { label: "Total enquiries", value: metrics.enquiries, icon: <FiUsers/>, tone: "bg-blue-50 text-blue-700", note: "All time" },
    { label: "New enquiries", value: metrics.new_enquiries, icon: <FiMessageSquare/>, tone: "bg-orange-50 text-orange-700", note: "Needs attention" },
    { label: "Pending callbacks", value: metrics.pending_callbacks, icon: <FiPhone/>, tone: "bg-sky-50 text-sky-700", note: "Contact pending" },
    { label: "Quotations sent", value: metrics.quotations_sent, icon: <FiFileText/>, tone: "bg-amber-50 text-amber-700", note: "Awaiting client decision" },
    { label: "Won leads", value: metrics.won_enquiries, icon: <FiCheck/>, tone: "bg-emerald-50 text-emerald-700", note: "Converted" },
    { label: "Conversion rate", value: metrics.conversion_rate, displayValue: `${number(metrics.conversion_rate)}%`, icon: <FiBarChart2/>, tone: "bg-violet-50 text-violet-700", note: "Won enquiries ÷ total" },
    { label: "Paid revenue", value: metrics.revenue, displayValue: formatMoney(metrics.revenue), icon: <FiBriefcase/>, tone: "bg-teal-50 text-teal-700", note: "Recorded payments" },
  ];
  const pipelineTotal = (dashboard?.leadsByStatus || []).reduce((sum, item) => sum + number(item.total), 0);
  const leadValue = (status: string) => number((dashboard?.leadsByStatus || []).find((item) => item.status === status)?.total);
  return <div className="space-y-5">
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <article key={card.label} className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,.025)] sm:p-5"><div className="flex items-start justify-between"><div><p className="text-xs font-medium text-slate-500">{card.label}</p><p className="mt-2 text-[28px] font-bold leading-none tracking-tight text-[#12345b]">{"displayValue" in card ? card.displayValue : formatNumber(card.value)}</p></div><span className={`grid h-10 w-10 place-items-center rounded-xl text-lg ${card.tone}`}>{card.icon}</span></div><p className="mt-3 text-[10px] text-slate-400">{card.note}</p></article>)}</section>
    <section className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,.8fr)]"><Panel><div className="flex items-start justify-between px-5 pt-5"><div><h3 className="text-sm font-bold text-slate-800">Traffic & enquiry activity</h3><p className="mt-1 text-[11px] text-slate-500">Daily totals for the last 30 days</p></div><span className="rounded-md border border-slate-200 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600">Last 30 days <FiChevronDown className="ml-1 inline"/></span></div><div className="px-4 pb-1 pt-5 sm:px-5"><div className="mb-2 flex gap-4 text-[10px] font-medium text-slate-500"><span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-blue-600"/>Website visits</span><span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#f28c28]"/>Enquiries</span></div><MiniLineChart data={dashboard?.visitsByDay || []}/></div></Panel>
      <Panel><div className="flex items-start justify-between px-5 pt-5"><div><h3 className="text-sm font-bold text-slate-800">Lead pipeline</h3><p className="mt-1 text-[11px] text-slate-500">Open enquiries by current stage</p></div><button onClick={onOpenEnquiries} className="text-[11px] font-semibold text-blue-700 hover:text-blue-900">View all</button></div><div className="px-5 pb-5 pt-4"><div className="mb-5 flex items-end gap-2"><span className="text-3xl font-bold text-[#12345b]">{formatNumber(pipelineTotal)}</span><span className="mb-1 text-[11px] text-slate-500">total leads</span></div><div className="mb-5 flex h-2 overflow-hidden rounded-full bg-slate-100">{["new", "contact_pending", "contacted", "inspection_scheduled", "quotation_requested", "quotation_sent", "negotiation", "approved", "rejected", "won", "lost"].map((status) => <div key={status} className={`${status === "won" ? "bg-emerald-500" : status === "new" ? "bg-blue-500" : status === "contacted" ? "bg-violet-500" : status === "inspection_scheduled" ? "bg-amber-500" : status === "quotation_sent" ? "bg-orange-500" : "bg-cyan-500"}`} style={{ width: `${pipelineTotal ? leadValue(status) / pipelineTotal * 100 : 0}%` }}/>)}</div><div className="space-y-3">{["new", "contact_pending", "contacted", "inspection_scheduled", "quotation_requested", "quotation_sent", "negotiation", "approved", "rejected", "won", "lost"].map((status) => <div key={status} className="flex items-center justify-between text-xs"><span className="inline-flex items-center gap-2 text-slate-600"><i className={`h-2 w-2 rounded-full ${status === "won" ? "bg-emerald-500" : status === "new" ? "bg-blue-500" : status === "contacted" ? "bg-violet-500" : status === "inspection_scheduled" ? "bg-amber-500" : status === "quotation_sent" ? "bg-orange-500" : "bg-cyan-500"}`}/>{statusLabel(status)}</span><span className="font-semibold text-slate-800">{formatNumber(leadValue(status))}</span></div>)}</div></div></Panel>
    </section>
    <section className="grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(300px,.9fr)]"><Panel className="overflow-hidden"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h3 className="text-sm font-bold text-slate-800">Recent enquiries</h3><p className="mt-1 text-[11px] text-slate-500">Latest requests received from the website</p></div><button onClick={onOpenEnquiries} className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900">All enquiries<FiChevronRight/></button></div><div className="divide-y divide-slate-100">{(dashboard?.recentEnquiries || []).slice(0, 6).map((lead) => <button key={lead.id} onClick={() => onOpenLead(lead.id)} className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition hover:bg-slate-50"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-800">{lead.fullName.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-800">{lead.fullName}</p><p className="mt-1 truncate text-[10px] text-slate-500">{lead.service} · {lead.location}</p></div><div className="hidden text-right sm:block"><StatusBadge status={lead.status}/><p className="mt-1 text-[10px] text-slate-400">{formatDate(lead.createdAt)}</p></div><FiChevronRight className="shrink-0 text-slate-300 sm:hidden"/></button>)}{!dashboard?.recentEnquiries?.length && <div className="px-5 py-12 text-center"><FiUsers className="mx-auto text-2xl text-slate-300"/><p className="mt-3 text-xs font-semibold text-slate-600">No enquiries yet</p><p className="mt-1 text-[11px] text-slate-400">New website requests will appear here.</p></div>}</div></Panel>
      <Panel><div className="px-5 pt-5"><h3 className="text-sm font-bold text-slate-800">Enquiries by service</h3><p className="mt-1 text-[11px] text-slate-500">Most requested services</p></div><div className="p-5 pt-4"><Bars items={dashboard?.enquiriesByService || []} labelKey="service" valueKey="total" color="bg-[#f28c28]"/></div></Panel></section>
  </div>;
}

function Analytics({ dashboard }: { dashboard: DashboardData | null }) {
  const metrics = dashboard?.metrics || {};
  return <div className="space-y-5"><div className="grid gap-3 sm:grid-cols-3">{[["Page views", metrics.visits], ["Approx. unique visitors", metrics.unique_visitors], ["Visitors today", metrics.visitors_today]].map(([label, value]) => <article key={label} className="rounded-xl border border-slate-200/80 bg-white p-5"><p className="text-xs font-medium text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold text-[#12345b]">{formatNumber(value)}</p></article>)}</div><Panel><div className="px-5 pt-5"><h3 className="text-sm font-bold">Website visits and enquiry submissions</h3><p className="mt-1 text-[11px] text-slate-500">Consent-based first-party events · last 30 days</p></div><div className="px-5 pb-5 pt-4"><div className="mb-2 flex gap-4 text-[10px] font-medium text-slate-500"><span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-blue-600"/>Page views</span><span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#f28c28]"/>Enquiry submissions</span></div><MiniLineChart data={dashboard?.visitsByDay || []} height={260}/><p className="mt-3 text-[10px] leading-4 text-slate-400">Analytics can undercount or overcount visitors when people decline consent, block scripts, or use multiple devices. No fingerprinting or form contents are collected.</p></div></Panel><section className="grid gap-5 lg:grid-cols-3"><Panel><div className="px-5 pt-5"><h3 className="text-sm font-bold">Top services</h3><p className="mt-1 text-[11px] text-slate-500">From submitted enquiries</p></div><div className="p-5"><Bars items={dashboard?.enquiriesByService || []} labelKey="service" valueKey="total"/></div></Panel><Panel><div className="px-5 pt-5"><h3 className="text-sm font-bold">Top locations</h3><p className="mt-1 text-[11px] text-slate-500">From submitted enquiries</p></div><div className="p-5"><Bars items={dashboard?.enquiriesByLocation || []} labelKey="location" valueKey="total" color="bg-violet-600"/></div></Panel><Panel><div className="px-5 pt-5"><h3 className="text-sm font-bold">Traffic sources</h3><p className="mt-1 text-[11px] text-slate-500">Referrer and campaign source</p></div><div className="p-5"><Bars items={dashboard?.trafficSources || []} labelKey="source" valueKey="total" color="bg-emerald-600"/></div></Panel></section></div>;
}

function EnquiriesView({ enquiries, query, filter, page, pages, total, loading, onQuery, onFilter, onPage, onOpen, onExport }: { enquiries: Enquiry[]; query: string; filter: string; page: number; pages: number; total: number; loading: boolean; onQuery: (value: string) => void; onFilter: (value: string) => void; onPage: (value: number) => void; onOpen: (id: string) => void; onExport: () => void }) {
  const statusTabs = ["", ...statuses.filter((status) => status !== "spam")];
  return <div className="space-y-4"><div className="flex flex-wrap gap-2">{statusTabs.map((status) => <button key={status || "all"} onClick={() => onFilter(status)} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${filter === status ? "bg-[#12345b] text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}>{status ? statusLabel(status) : "All enquiries"}{status === "" && <span className="ml-1.5 opacity-70">{formatNumber(total)}</span>}</button>)}</div>
    <Panel className="overflow-hidden"><div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="relative min-w-0 flex-1 sm:max-w-md"><FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400"/><input aria-label="Search enquiries" placeholder="Search by name, phone or enquiry ID" value={query} onChange={(event) => onQuery(event.target.value)} className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"/></div><div className="flex items-center gap-2"><span className="hidden items-center gap-1.5 text-[10px] text-slate-400 sm:inline-flex"><FiFilter/>Newest first</span><button onClick={onExport} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><FiDownload/>Export</button></div></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[920px] text-left"><thead className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400"><tr>{["Enquiry", "Service & property", "Location", "Received", "Priority", "Stage", ""].map((heading, index) => <th key={`${heading}-${index}`} className="px-4 py-3.5 first:pl-5 last:pr-5">{heading}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{enquiries.map((lead) => <tr key={lead.id} onClick={() => onOpen(lead.id)} className="cursor-pointer transition hover:bg-blue-50/35"><td className="px-4 py-4 pl-5"><div className="flex items-center gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">{lead.fullName.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</div><div><p className="text-xs font-semibold text-slate-800">{lead.fullName}</p><p className="mt-1 font-mono text-[10px] text-slate-400">{lead.reference}</p></div></div></td><td className="px-4 py-4"><p className="text-xs font-medium text-slate-700">{lead.service}</p><p className="mt-1 text-[10px] text-slate-400">{lead.propertyType}{lead.areaSqFt ? ` · ${formatNumber(lead.areaSqFt)} sq ft` : ""}</p></td><td className="px-4 py-4"><span className="inline-flex items-center gap-1 text-xs text-slate-600"><FiMapPin className="text-slate-400"/>{lead.location}</span></td><td className="px-4 py-4 text-xs text-slate-500">{formatDate(lead.createdAt)}</td><td className="px-4 py-4"><span className={`rounded px-2 py-1 text-[10px] font-semibold capitalize ${lead.priority === "urgent" ? "bg-rose-50 text-rose-700" : lead.priority === "high" ? "bg-orange-50 text-orange-700" : "bg-slate-100 text-slate-500"}`}>{lead.priority}</span></td><td className="px-4 py-4"><StatusBadge status={lead.status}/></td><td className="px-4 py-4 pr-5 text-right"><FiChevronRight className="inline text-slate-300"/></td></tr>)}</tbody></table>{!enquiries.length && <div className="px-5 py-16 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-400"><FiSearch/></div><p className="mt-3 text-sm font-semibold text-slate-700">{loading ? "Loading enquiries…" : "No enquiries match these filters"}</p><p className="mt-1 text-xs text-slate-400">Try a different search or stage.</p></div>}</div>
      <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-[11px] text-slate-500">Showing <span className="font-semibold text-slate-700">{enquiries.length ? (page - 1) * 25 + 1 : 0}–{Math.min(page * 25, total)}</span> of <span className="font-semibold text-slate-700">{formatNumber(total)}</span> enquiries</p><div className="flex items-center gap-1"><button disabled={page <= 1} onClick={() => onPage(page - 1)} className="rounded-md border border-slate-200 p-2 text-slate-500 disabled:opacity-40" aria-label="Previous page"><FiChevronLeft/></button><span className="px-2 text-[11px] text-slate-500">Page {page} of {pages}</span><button disabled={page >= pages} onClick={() => onPage(page + 1)} className="rounded-md border border-slate-200 p-2 text-slate-500 disabled:opacity-40" aria-label="Next page"><FiChevronRight/></button></div></div>
    </Panel>
  </div>;
}

function LeadDrawer({ enquiry, activities, assignees, followUps, quoteVersions, communications, onRefresh, loading, saving, note, status, outcome, priority, quote, quoteDetails, onClose, onNote, onStatus, onOutcome, onPriority, onAssignedTo, onQuote, onQuoteDetails, onSave }: { enquiry: Enquiry; activities: Activity[]; assignees: Assignee[]; followUps: FollowUp[]; quoteVersions: QuoteVersion[]; communications: Communication[]; onRefresh: () => Promise<void>; loading: boolean; saving: boolean; note: string; status: string; outcome: string; priority: string; quote: string; quoteDetails: QuoteDetails | null; onClose: () => void; onNote: (value: string) => void; onStatus: (value: string) => void; onOutcome: (value: string) => void; onPriority: (value: string) => void; onAssignedTo: (value: string | null) => void; onQuote: (value: string) => void; onQuoteDetails: (value: QuoteDetails) => void; onSave: (event: FormEvent<HTMLFormElement>) => void }) {
  const details = quoteDetails || { lines: [{ description: enquiry.service, quantity: 1, rate: Number(quote) || 0 }], taxPercent: 0, validDays: 15, terms: "" };
  const subtotal = details.lines.reduce((sum, line) => sum + line.quantity * line.rate, 0);
  const tax = subtotal * details.taxPercent / 100;
  const total = subtotal + tax;
  const money = (amount: number) => `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(amount)}`;
  const rawPhoneDigits = enquiry.phone.replace(/\D/g, "");
  const canShare = subtotal > 0 && details.lines.every((line) => line.description.trim());
  const [quoteAction, setQuoteAction] = useState("");
  const [quoteMessage, setQuoteMessage] = useState("");
  const [quoteError, setQuoteError] = useState("");
  const [followUpAt, setFollowUpAt] = useState("");
  const [followUpNote, setFollowUpNote] = useState("");
  const [followUpBusy, setFollowUpBusy] = useState(false);
  const [projectBusy, setProjectBusy] = useState(false);

  async function saveQuote(action: "draft" | "email" | "whatsapp") {
    const popup = action === "whatsapp" ? window.open("about:blank", "_blank") : null;
    setQuoteAction(action); setQuoteError(""); setQuoteMessage("");
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}/quotations`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, quoteDetails: details }) });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not save this quotation.");
      if (action === "whatsapp" && body.shareUrl) {
        if (popup) popup.location.href = body.shareUrl;
        else window.location.assign(body.shareUrl);
      }
      setQuoteMessage(body.message || "Quotation saved.");
      await onRefresh();
    } catch (cause) {
      if (popup) popup.close();
      setQuoteError(cause instanceof Error ? cause.message : "Could not save this quotation.");
    } finally { setQuoteAction(""); }
  }

  async function scheduleFollowUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setFollowUpBusy(true); setQuoteError("");
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}/follow-ups`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ dueAt: new Date(followUpAt).toISOString(), note: followUpNote }) });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not schedule follow-up.");
      setFollowUpAt(""); setFollowUpNote(""); await onRefresh();
    } catch (cause) { setQuoteError(cause instanceof Error ? cause.message : "Could not schedule follow-up."); }
    finally { setFollowUpBusy(false); }
  }

  async function toggleFollowUp(followUp: FollowUp) {
    const response = await fetch(`/api/admin/enquiries/${enquiry.id}/follow-ups`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ followUpId: followUp.id, completed: !followUp.completedAt }) });
    const body = await readAdminResponse(response);
    if (!response.ok) { setQuoteError(body.message || "Could not update follow-up."); return; }
    await onRefresh();
  }

  async function createProject() {
    setProjectBusy(true); setQuoteError("");
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}/project`, { method: "POST" });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not create project.");
      setQuoteMessage(body.message); await onRefresh();
    } catch (cause) { setQuoteError(cause instanceof Error ? cause.message : "Could not create project."); }
    finally { setProjectBusy(false); }
  }
  function updateDetails(next: QuoteDetails) {
    onQuoteDetails(next);
    const nextSubtotal = next.lines.reduce((sum, line) => sum + line.quantity * line.rate, 0);
    onQuote(String((nextSubtotal * (1 + next.taxPercent / 100)).toFixed(2)));
  }
  return <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/35" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><aside role="dialog" aria-modal="true" aria-labelledby="lead-drawer-title" className="flex h-full w-full max-w-155 flex-col overflow-y-auto bg-white shadow-2xl"><div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-7"><div><p className="font-mono text-[10px] font-semibold tracking-wide text-slate-400">{enquiry.reference}</p><h2 id="lead-drawer-title" className="mt-1 text-xl font-bold text-[#12345b]">{enquiry.fullName}</h2><p className="mt-1 text-xs text-slate-500">Received {formatDate(enquiry.createdAt)}</p></div><button onClick={onClose} className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50" aria-label="Close enquiry details"><FiX/></button></div>
    {loading ? <div className="grid flex-1 place-items-center text-sm text-slate-500"><FiRefreshCw className="animate-spin"/></div> : <div className="space-y-5 p-5 sm:p-7"><div className="grid grid-cols-3 gap-2"><a href={`tel:${enquiry.phone}`} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#12345b] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#1b4778]"><FiPhone/>Call</a><button type="button" disabled={!canShare || Boolean(quoteAction)} onClick={() => void saveQuote("whatsapp")} className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-800 disabled:opacity-50"><FiMessageSquare/>{quoteAction === "whatsapp" ? "Preparing…" : "WhatsApp quote"}</button><button type="button" disabled={!canShare || !enquiry.email || Boolean(quoteAction)} onClick={() => void saveQuote("email")} className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-800 disabled:opacity-50"><FiFileText/>{quoteAction === "email" ? "Sending…" : "Email PDF"}</button></div>
      {quoteError && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">{quoteError}</p>}{quoteMessage && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{quoteMessage}</p>}<Panel className="p-4"><h3 className="text-xs font-bold text-slate-800">Customer & project</h3><div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">{[["Phone", enquiry.phone], ["Email", enquiry.email || "—"], ["Property type", enquiry.propertyType], ["Required service", enquiry.service], ["Location", enquiry.location], ["Approx. area", enquiry.areaSqFt ? `${formatNumber(enquiry.areaSqFt)} sq ft` : "Not provided"], ["Lead source", enquiry.source || "Website"], ["Landing page", enquiry.landingPage || "—"]].map(([label, value]) => <div key={label}><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</p><p className="mt-1 break-words text-xs font-medium text-slate-700">{value}</p></div>)}</div><label className="mt-4 block text-[10px] font-semibold text-slate-500">Assigned sales owner<select value={enquiry.assignedTo || ""} onChange={(event) => onAssignedTo(event.target.value || null)} className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs"><option value="">Unassigned</option>{assignees.map((person) => <option key={person.id} value={person.id}>{person.name} · {person.role.replaceAll("_", " ")}</option>)}</select></label><div className="mt-4 border-t border-slate-100 pt-4"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Customer message</p><p className="mt-1.5 whitespace-pre-wrap text-xs leading-5 text-slate-700">{enquiry.description || "No message provided."}</p></div></Panel>
      <form onSubmit={onSave} className="space-y-4"><Panel className="p-4"><div className="mb-4 flex items-center justify-between"><div><h3 className="text-xs font-bold text-slate-800">Quotation builder</h3><p className="mt-1 text-[10px] text-slate-500">Build an itemized quote, then send it by WhatsApp or email.</p></div><span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-orange-800">{enquiry.reference}</span></div><div className="space-y-2">{details.lines.map((line, index) => <div key={index} className="grid grid-cols-[minmax(0,1fr)_68px_100px_32px] gap-2"><label className="sr-only" htmlFor={`quote-description-${index}`}>Work item description</label><input id={`quote-description-${index}`} value={line.description} onChange={(event) => updateDetails({ ...details, lines: details.lines.map((item, itemIndex) => itemIndex === index ? { ...item, description: event.target.value } : item) })} className="min-w-0 rounded-md border border-slate-200 px-2.5 py-2 text-xs" placeholder="Work item or material"/><label className="sr-only" htmlFor={`quote-quantity-${index}`}>Quantity</label><input id={`quote-quantity-${index}`} type="number" min="0.01" step="0.01" value={line.quantity} onChange={(event) => updateDetails({ ...details, lines: details.lines.map((item, itemIndex) => itemIndex === index ? { ...item, quantity: Number(event.target.value) || 0 } : item) })} className="w-full rounded-md border border-slate-200 px-2 py-2 text-xs" aria-label="Quantity"/><label className="sr-only" htmlFor={`quote-rate-${index}`}>Rate in rupees</label><input id={`quote-rate-${index}`} type="number" min="0" step="0.01" value={line.rate} onChange={(event) => updateDetails({ ...details, lines: details.lines.map((item, itemIndex) => itemIndex === index ? { ...item, rate: Number(event.target.value) || 0 } : item) })} className="w-full rounded-md border border-slate-200 px-2 py-2 text-xs" placeholder="Rate ₹"/><button type="button" disabled={details.lines.length < 2} onClick={() => updateDetails({ ...details, lines: details.lines.filter((_, itemIndex) => itemIndex !== index) })} className="grid place-items-center rounded-md border border-slate-200 text-slate-400 hover:text-rose-600 disabled:opacity-30" aria-label="Remove work item"><FiTrash2/></button></div>)}</div><button type="button" onClick={() => updateDetails({ ...details, lines: [...details.lines, { description: "", quantity: 1, rate: 0 }] })} className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900"><FiPlus/>Add item</button><div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2"><label className="text-[10px] font-semibold text-slate-500">Tax / GST %<input type="number" min="0" max="100" step="0.01" value={details.taxPercent} onChange={(event) => updateDetails({ ...details, taxPercent: Number(event.target.value) || 0 })} className="mt-1.5 w-full rounded-md border border-slate-200 px-2.5 py-2 text-xs"/></label><label className="text-[10px] font-semibold text-slate-500">Valid for (days)<input type="number" min="1" max="365" value={details.validDays} onChange={(event) => updateDetails({ ...details, validDays: Number(event.target.value) || 1 })} className="mt-1.5 w-full rounded-md border border-slate-200 px-2.5 py-2 text-xs"/></label></div><label className="mt-3 block text-[10px] font-semibold text-slate-500">Customer terms / notes<textarea value={details.terms} maxLength={1500} rows={2} onChange={(event) => updateDetails({ ...details, terms: event.target.value })} className="mt-1.5 w-full rounded-md border border-slate-200 px-3 py-2 text-xs" placeholder="Payment schedule, work scope, exclusions…"/></label><div className="mt-4 rounded-lg bg-slate-50 p-3"><div className="flex justify-between text-[11px] text-slate-500"><span>Subtotal</span><span>{money(subtotal)}</span></div>{details.taxPercent > 0 && <div className="mt-1.5 flex justify-between text-[11px] text-slate-500"><span>Tax ({details.taxPercent}%)</span><span>{money(tax)}</span></div>}<div className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-[#12345b]"><span>Quotation total</span><span>{money(total)}</span></div></div></Panel><Panel className="p-4"><div className="mb-4 flex items-center justify-between"><h3 className="text-xs font-bold text-slate-800">Lead management</h3><StatusBadge status={status}/></div><div className="grid gap-3 sm:grid-cols-2"><label className="text-[10px] font-semibold text-slate-500">Stage<select value={status} onChange={(event) => onStatus(event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-700">{statuses.map((item) => <option key={item} value={item}>{statusLabel(item)}</option>)}</select></label><label className="text-[10px] font-semibold text-slate-500">Priority<select value={priority} onChange={(event) => onPriority(event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-700">{["low", "normal", "high", "urgent"].map((item) => <option key={item} value={item}>{statusLabel(item)}</option>)}</select></label><label className="text-[10px] font-semibold text-slate-500">Contact outcome<select value={outcome} onChange={(event) => onOutcome(event.target.value)} className="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs"><option value="">Not recorded</option>{["contacted", "no_answer", "callback_required", "site_visit_required", "quotation_requested", "approved", "rejected"].map((item) => <option key={item} value={item}>{statusLabel(item)}</option>)}</select></label></div><p className="mt-3 text-[10px] text-slate-500">Quotation amount saved with this lead: <strong>{quote ? money(Number(quote)) : "Not saved yet"}</strong></p><label className="mt-4 block text-[10px] font-semibold text-slate-500">Internal note<textarea value={note} onChange={(event) => onNote(event.target.value)} rows={3} maxLength={4000} className="mt-1.5 w-full resize-y rounded-md border border-slate-200 px-3 py-2.5 text-xs leading-5 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10" placeholder="Record a call outcome, next step, or other note…"/></label><p className="mt-1 text-right text-[9px] text-slate-400">Internal only · {note.length}/4000</p></Panel><button disabled={saving} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#12345b] px-4 py-3 text-xs font-semibold text-white hover:bg-[#1b4778] disabled:opacity-60">{saving ? <><FiRefreshCw className="animate-spin"/>Saving…</> : <><FiCheck/>Save enquiry changes</>}</button></form>
      <div className="grid gap-4 xl:grid-cols-2"><Panel className="p-4"><div className="mb-4"><h3 className="text-xs font-bold text-slate-800">Follow-up schedule</h3><p className="mt-1 text-[10px] text-slate-500">Schedule a callback or site visit and mark it complete when done.</p></div><form onSubmit={scheduleFollowUp} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"><label className="sr-only" htmlFor="follow-up-date">Follow-up date and time</label><input id="follow-up-date" required type="datetime-local" value={followUpAt} onChange={(event) => setFollowUpAt(event.target.value)} className="min-w-0 rounded-md border border-slate-200 px-2 py-2 text-xs"/><label className="sr-only" htmlFor="follow-up-note">Follow-up note</label><input id="follow-up-note" required maxLength={1000} value={followUpNote} onChange={(event) => setFollowUpNote(event.target.value)} placeholder="Callback / inspection details" className="min-w-0 rounded-md border border-slate-200 px-2 py-2 text-xs"/><button disabled={followUpBusy || !followUpAt || !followUpNote.trim()} className="rounded-md bg-[#12345b] px-3 py-2 text-[10px] font-semibold text-white disabled:opacity-50">{followUpBusy ? "Saving…" : "Schedule"}</button></form><div className="mt-4 space-y-2">{followUps.map((item) => <div key={item.id} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3"><button type="button" onClick={() => void toggleFollowUp(item)} className={`grid h-5 w-5 shrink-0 place-items-center rounded border text-[10px] ${item.completedAt ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 bg-white text-transparent"}`} aria-label={item.completedAt ? "Reopen follow-up" : "Complete follow-up"}><FiCheck/></button><div className="min-w-0 flex-1"><p className={`text-xs font-semibold ${item.completedAt ? "text-slate-400 line-through" : "text-slate-700"}`}>{item.note}</p><p className="mt-1 text-[10px] text-slate-400">{new Date(item.dueAt).toLocaleString("en-IN")}{item.assigneeName ? ` · ${item.assigneeName}` : ""}</p></div></div>)}{!followUps.length && <p className="py-3 text-center text-xs text-slate-400">No follow-ups scheduled.</p>}</div></Panel><Panel className="p-4"><div className="mb-4 flex items-center justify-between"><div><h3 className="text-xs font-bold text-slate-800">Quotation history</h3><p className="mt-1 text-[10px] text-slate-500">Each save creates a numbered, immutable version.</p></div><button type="button" disabled={!canShare || Boolean(quoteAction)} onClick={() => void saveQuote("draft")} className="rounded-md border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-700 disabled:opacity-50">{quoteAction === "draft" ? "Saving…" : "Save version"}</button></div><div className="space-y-2">{quoteVersions.map((item) => <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3"><div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-700">{item.reference} · v{item.version}</p><p className="mt-1 text-[10px] capitalize text-slate-400">{statusLabel(item.status)} · valid until {new Date(item.validUntil).toLocaleDateString("en-IN")} · ₹{formatNumber(item.total)}</p></div><a href={`/api/quotes/${item.documentToken}/pdf`} target="_blank" rel="noreferrer" className="shrink-0 rounded-md border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-blue-700">PDF</a></div>)}{!quoteVersions.length && <p className="py-3 text-center text-xs text-slate-400">No quotation versions saved.</p>}</div></Panel></div>{communications.length > 0 && <Panel className="p-4"><div className="mb-3"><h3 className="text-xs font-bold text-slate-800">Communication log</h3><p className="mt-1 text-[10px] text-slate-500">Provider acceptance is recorded; WhatsApp delivery is not confirmed.</p></div><div className="space-y-2">{communications.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2"><div className="min-w-0"><p className="text-xs font-semibold capitalize text-slate-700">{item.channel} · {item.purpose.replaceAll("_", " ")}{item.quoteReference ? ` · ${item.quoteReference}` : ""}</p><p className="mt-1 truncate text-[10px] text-slate-500">{item.recipient || "No recipient"}{item.detail ? ` · ${item.detail}` : ""}</p></div><span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold ${item.status === "sent" ? "bg-emerald-50 text-emerald-700" : item.status === "prepared" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"}`}>{statusLabel(item.status)}</span></div>)}</div></Panel>}{["approved", "won"].includes(status) && !enquiry.projectId && <Panel className="flex flex-wrap items-center justify-between gap-3 border-emerald-200 bg-emerald-50 p-4"><div><h3 className="text-xs font-bold text-emerald-900">Project handoff</h3><p className="mt-1 text-[10px] text-emerald-800">Create an operations project from this approved enquiry.</p></div><button type="button" disabled={projectBusy} onClick={() => void createProject()} className="rounded-lg bg-emerald-700 px-3 py-2 text-[11px] font-semibold text-white disabled:opacity-50">{projectBusy ? "Creating…" : "Create project"}</button></Panel>}{enquiry.projectId && <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">This enquiry is linked to project {enquiry.projectId}.</p>}<Panel className="p-4"><div className="mb-4 flex items-center justify-between"><h3 className="text-xs font-bold text-slate-800">Activity timeline</h3><span className="text-[10px] text-slate-400">{activities.length} records</span></div>{activities.length ? <div className="space-y-4">{activities.map((activity) => <div key={activity.id} className="relative flex gap-3"><div className="relative flex w-3 shrink-0 justify-center"><span className={`mt-1 h-2 w-2 rounded-full ${activity.type === "note" ? "bg-orange-500" : "bg-blue-500"}`}/><span className="absolute top-4 h-full w-px bg-slate-100 last:hidden"/></div><div className="min-w-0 flex-1 pb-1"><div className="flex items-center justify-between gap-2"><p className="text-[11px] font-semibold capitalize text-slate-700">{activity.type.replaceAll("_", " ")}</p><time className="shrink-0 text-[9px] text-slate-400">{formatDate(activity.created_at)}</time></div><p className="mt-1 whitespace-pre-wrap text-[11px] leading-5 text-slate-500">{activity.body}</p></div></div>)}</div> : <p className="text-xs text-slate-500">No activity has been recorded yet.</p>}</Panel>
    </div>}
  </aside></div>;
}
