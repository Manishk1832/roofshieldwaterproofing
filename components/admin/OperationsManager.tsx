"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { FiPlus, FiRefreshCw, FiSave, FiTrash2, FiX } from "react-icons/fi";
import { readAdminResponse } from "@/lib/admin-client";

type Collection = "employees" | "attendance" | "tasks" | "leaves" | "reports" | "projects" | "visits" | "photos";
type Scope = "people" | "projects";
type Field = { key: string; label: string; type?: string; required?: boolean; options?: string[]; source?: "employees" | "projects"; wide?: boolean };
const sections: { id: Collection; label: string; hint: string; fields: Field[]; title: string; subtitle: string }[] = [
  { id: "employees", label: "Employees", hint: "Profiles and roles", title: "Employee profiles", subtitle: "Maintain your operations team, roles, and employment status.", fields: [
    { key: "name", label: "Full name", required: true }, { key: "role", label: "Role", required: true }, { key: "phone", label: "Phone", required: true }, { key: "email", label: "Email", type: "email" }, { key: "department", label: "Department" }, { key: "employment_status", label: "Status", type: "select", options: ["active", "on_leave", "inactive"] }, { key: "joined_on", label: "Joined on", type: "date" }, { key: "notes", label: "Profile notes", type: "textarea", wide: true },
  ] },
  { id: "attendance", label: "Attendance", hint: "Daily attendance", title: "Attendance", subtitle: "Record daily attendance, check-in and check-out times.", fields: [ { key: "employee_id", label: "Employee", type: "select", source: "employees", required: true }, { key: "attendance_date", label: "Date", type: "date", required: true }, { key: "status", label: "Status", type: "select", options: ["present", "absent", "late", "half_day", "site_visit"] }, { key: "check_in", label: "Check in", type: "time" }, { key: "check_out", label: "Check out", type: "time" }, { key: "note", label: "Note", type: "textarea", wide: true } ] },
  { id: "tasks", label: "Tasks", hint: "Team assignments", title: "Employee tasks", subtitle: "Assign and track work through to completion.", fields: [ { key: "employee_id", label: "Assigned employee", type: "select", source: "employees", required: true }, { key: "title", label: "Task", required: true }, { key: "due_date", label: "Due date", type: "date" }, { key: "status", label: "Status", type: "select", options: ["todo", "in_progress", "completed", "blocked"] }, { key: "details", label: "Task details", type: "textarea", wide: true } ] },
  { id: "leaves", label: "Leave", hint: "Leave requests", title: "Leave management", subtitle: "Review leave requests and update approval status.", fields: [ { key: "employee_id", label: "Employee", type: "select", source: "employees", required: true }, { key: "leave_type", label: "Leave type", type: "select", options: ["casual", "sick", "earned", "unpaid"] }, { key: "start_date", label: "From", type: "date", required: true }, { key: "end_date", label: "To", type: "date", required: true }, { key: "status", label: "Decision", type: "select", options: ["pending", "approved", "rejected"] }, { key: "reason", label: "Reason", type: "textarea", wide: true } ] },
  { id: "reports", label: "Work reports", hint: "Daily updates", title: "Work reports", subtitle: "Capture completed work, time spent, and project updates.", fields: [ { key: "employee_id", label: "Employee", type: "select", source: "employees", required: true }, { key: "report_date", label: "Report date", type: "date", required: true }, { key: "project_name", label: "Project" }, { key: "hours", label: "Hours", type: "number" }, { key: "summary", label: "Work completed", type: "textarea", required: true, wide: true } ] },
  { id: "projects", label: "Projects", hint: "Sites and progress", title: "Project management", subtitle: "Manage site work, team assignment, status, and progress.", fields: [ { key: "title", label: "Project name", required: true }, { key: "location", label: "Site location", required: true }, { key: "status", label: "Status", type: "select", options: ["planned", "in_progress", "on_hold", "completed"] }, { key: "progress", label: "Progress %", type: "number" }, { key: "start_date", label: "Start date", type: "date" }, { key: "site_visit_date", label: "Next site visit", type: "date" }, { key: "team_ids", label: "Assign team member", type: "select", source: "employees", wide: true }, { key: "problem", label: "Reported issue", type: "textarea", wide: true }, { key: "treatment", label: "Work / treatment plan", type: "textarea", wide: true }, { key: "notes", label: "Internal notes", type: "textarea", wide: true } ] },
  { id: "visits", label: "Site visits", hint: "Inspection records", title: "Site visits", subtitle: "Log inspections, findings, and next steps for each project.", fields: [ { key: "project_id", label: "Project", type: "select", source: "projects", required: true }, { key: "visit_date", label: "Visit date", type: "date", required: true }, { key: "visited_by", label: "Visited by", type: "select", source: "employees" }, { key: "findings", label: "Findings", type: "textarea", wide: true }, { key: "next_steps", label: "Next steps", type: "textarea", wide: true } ] },
  { id: "photos", label: "Progress photos", hint: "Site documentation", title: "Progress photos", subtitle: "Attach image links and captions to project timelines.", fields: [ { key: "project_id", label: "Project", type: "select", source: "projects", required: true }, { key: "image_url", label: "Image URL", type: "url", required: true, wide: true }, { key: "caption", label: "Caption", wide: true }, { key: "taken_at", label: "Photo date", type: "date" }, { key: "uploaded_by", label: "Added by", type: "select", source: "employees" } ] },
];
type RecordItem = Record<string, string | number | null> & { id: string };
const today = () => new Date().toISOString().slice(0, 10);
const pretty = (value: unknown) => String(value ?? "—").replaceAll("_", " ");

export default function OperationsManager({ scope }: { scope: Scope }) {
  const visibleSections = sections.filter((item) => scope === "people" ? ["employees", "attendance", "tasks", "leaves", "reports"].includes(item.id) : ["projects", "visits", "photos"].includes(item.id));
  const [sectionId, setSectionId] = useState<Collection>(scope === "people" ? "employees" : "projects");
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [employees, setEmployees] = useState<RecordItem[]>([]);
  const [projects, setProjects] = useState<RecordItem[]>([]);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const section = sections.find((item) => item.id === sectionId)!;

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [active, employeeRes, projectRes] = await Promise.all([
        fetch(`/api/admin/operations/${sectionId}`, { cache: "no-store" }),
        sectionId === "employees" ? Promise.resolve(null) : fetch(scope === "projects" ? "/api/admin/operations/team-members" : "/api/admin/operations/employees", { cache: "no-store" }),
        sectionId === "projects" ? Promise.resolve(null) : fetch("/api/admin/operations/projects", { cache: "no-store" }),
      ]);
      const data = await readAdminResponse(active); if (!active.ok) throw new Error(data.message || "Unable to load records.");
      setRecords(data.records || []);
      if (employeeRes) { const body = await readAdminResponse(employeeRes); if (!employeeRes.ok) throw new Error(body.message); setEmployees(body.records || []); }
      else if (sectionId === "employees") setEmployees(data.records || []);
      if (projectRes) { const body = await readAdminResponse(projectRes); if (!projectRes.ok) throw new Error(body.message); setProjects(body.records || []); }
      else if (sectionId === "projects") setProjects(data.records || []);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to load records."); }
    finally { setLoading(false); }
  }, [sectionId, scope]);
  useEffect(() => { void load(); }, [load]);

  const resetForm = () => { setDraft({}); setEditing(null); setFormOpen(false); };
  const beginCreate = () => { setDraft(Object.fromEntries(section.fields.map((field) => [field.key, field.type === "date" ? (field.key === "joined_on" ? "" : today()) : field.options?.[0] || ""]))); setEditing(null); setFormOpen(true); };
  const beginEdit = (item: RecordItem) => { setDraft(Object.fromEntries(section.fields.map((field) => [field.key, field.key === "team_ids" && Array.isArray(item[field.key]) ? (item[field.key] as unknown as unknown[]).map(String).join(",") : String(item[field.key] ?? "").slice(0, field.type === "date" ? 10 : undefined)]))); setEditing(item.id); setFormOpen(true); };
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { ...draft, ...(sectionId === "projects" ? { team_ids: draft.team_ids ? draft.team_ids.split(",").filter(Boolean) : [] } : {}), ...(editing ? { id: editing } : {}) };
      const response = await fetch(`/api/admin/operations/${sectionId}`, { method: editing ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await readAdminResponse(response); if (!response.ok) throw new Error(body.message || "Unable to save this record.");
      resetForm(); await load();
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to save this record."); }
    finally { setSaving(false); }
  }
  async function remove(id: string) {
    if (!window.confirm("Delete this record?")) return;
    const response = await fetch(`/api/admin/operations/${sectionId}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const body = await readAdminResponse(response); if (!response.ok) { setError(body.message || "Could not delete record."); return; } await load();
  }
  const labelFor = (field: Field, value: unknown) => field.source === "employees" ? employees.find((person) => person.id === value)?.name || "—" : field.source === "projects" ? projects.find((project) => project.id === value)?.title || "—" : pretty(value);

  return <div className="space-y-5">
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{visibleSections.map((item) => <button key={item.id} onClick={() => { setSectionId(item.id); resetForm(); }} className={`rounded-xl border px-4 py-3 text-left transition ${sectionId === item.id ? "border-[#12345b] bg-[#12345b] text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"}`}><span className="block text-sm font-semibold">{item.label}</span><span className={`mt-1 block text-[11px] ${sectionId === item.id ? "text-blue-100" : "text-slate-400"}`}>{item.hint}</span></button>)}</div>
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,.025)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6"><div><h2 className="text-base font-bold text-[#12345b]">{section.title}</h2><p className="mt-1 text-xs text-slate-500">{section.subtitle}</p></div><div className="flex gap-2"><button onClick={() => void load()} className="rounded-lg border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50" aria-label="Refresh"><FiRefreshCw className={loading ? "animate-spin" : ""}/></button><button onClick={beginCreate} className="inline-flex items-center gap-2 rounded-lg bg-[#12345b] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#1b4778]"><FiPlus/>Add record</button></div></div>
      {error && <p role="alert" className="mx-5 mt-4 rounded-lg bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</p>}
      {formOpen && <form onSubmit={save} className="m-5 rounded-xl border border-blue-100 bg-blue-50/40 p-4 sm:m-6 sm:p-5"><div className="mb-4 flex items-center justify-between"><h3 className="text-sm font-bold text-slate-800">{editing ? "Update record" : "Add new record"}</h3><button type="button" onClick={resetForm} className="rounded-md p-1.5 text-slate-400 hover:bg-white" aria-label="Close form"><FiX/></button></div><div className="grid gap-3 sm:grid-cols-2">{section.fields.map((field) => <label key={field.key} className={`text-[11px] font-semibold text-slate-600 ${field.wide ? "sm:col-span-2" : ""}`}>{field.label}{field.type === "textarea" ? <textarea required={field.required} value={draft[field.key] || ""} onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })} rows={3} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-normal outline-none focus:border-blue-400"/> : field.type === "select" ? <select required={field.required} multiple={field.key === "team_ids"} value={field.key === "team_ids" ? (draft[field.key] || "").split(",").filter(Boolean) : draft[field.key] || ""} onChange={(event) => setDraft({ ...draft, [field.key]: field.key === "team_ids" ? Array.from(event.target.selectedOptions, (option) => option.value).join(",") : event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-normal capitalize">{field.source && <option value="">Select {field.label.toLowerCase()}</option>}{(field.source === "employees" ? employees.map((x) => [String(x.id), String(x.name)]) : field.source === "projects" ? projects.map((x) => [String(x.id), String(x.title)]) : (field.options || []).map((value) => [value, pretty(value)])).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select> : <input required={field.required} type={field.type || "text"} min={field.type === "number" ? 0 : undefined} max={field.key === "progress" ? 100 : undefined} step={field.key === "hours" ? "0.5" : "1"} value={draft[field.key] || ""} onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-normal outline-none focus:border-blue-400"/>}</label>)}</div><div className="mt-4 flex justify-end gap-2"><button type="button" onClick={resetForm} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600">Cancel</button><button disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-[#12345b] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60">{saving ? <FiRefreshCw className="animate-spin"/> : <FiSave/>}{saving ? "Saving…" : "Save record"}</button></div></form>}
      {loading ? <div className="grid min-h-48 place-items-center text-sm text-slate-400"><span className="inline-flex items-center gap-2"><FiRefreshCw className="animate-spin"/>Loading records…</span></div> : records.length ? <div className="divide-y divide-slate-100">{records.map((record) => <article key={record.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div className="min-w-0"><h3 className="truncate text-sm font-semibold capitalize text-slate-800">{String(record.title || record.name || record.summary || record.caption || record.image_url || section.label.slice(0, -1))}</h3><div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">{section.fields.slice(0, 5).filter((field) => record[field.key] != null && record[field.key] !== "").map((field) => <span key={field.key}><span className="text-slate-400">{field.label}:</span> {labelFor(field, record[field.key])}</span>)}</div></div><div className="flex shrink-0 gap-2"><button onClick={() => beginEdit(record)} className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-50">Edit</button><button onClick={() => void remove(record.id)} aria-label="Delete record" className="rounded-lg border border-rose-100 p-2 text-rose-500 hover:bg-rose-50"><FiTrash2/></button></div></article>)}</div> : <div className="px-5 py-14 text-center"><p className="text-sm font-semibold text-slate-700">No {section.label.toLowerCase()} records yet</p><p className="mt-1 text-xs text-slate-400">Add a record to get started.</p><button onClick={beginCreate} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><FiPlus/>Add {section.label.toLowerCase()}</button></div>}
      <div className="border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400">{records.length} record{records.length === 1 ? "" : "s"}</div>
    </section>
  </div>;
}
