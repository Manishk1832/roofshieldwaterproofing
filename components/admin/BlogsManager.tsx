"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { FiArrowLeft, FiCheck, FiChevronLeft, FiChevronRight, FiClock, FiEdit2, FiExternalLink, FiFileText, FiPlus, FiRefreshCw, FiSearch, FiTrash2, FiX } from "react-icons/fi";

type Blog = {
  id: string; title: string; slug: string; excerpt: string | null; content: string;
  featuredImage: string | null; imageAlt: string | null; seoTitle: string | null; metaDescription: string | null;
  canonicalUrl: string | null; ogImage: string | null; status: "draft" | "published";
  scheduledAt: string | null; publishedAt: string | null; createdAt: string; updatedAt: string;
  authorName: string | null; tags: { id: string; name: string }[];
};

type Draft = {
  title: string; slug: string; excerpt: string; content: string; featuredImage: string;
  imageAlt: string; tags: string; seoTitle: string; metaDescription: string; canonicalUrl: string; status: "draft" | "published";
};

const emptyDraft: Draft = { title: "", slug: "", excerpt: "", content: "", featuredImage: "", imageAlt: "", tags: "", seoTitle: "", metaDescription: "", canonicalUrl: "", status: "draft" };
const slugify = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 260);
const when = (value: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
const readApiResponse = async (response: Response): Promise<Record<string, unknown>> => {
  const text = await response.text();
  if (!text) return { message: `The server returned an empty response (${response.status}). Please try again.` };
  try {
    const body: unknown = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : {};
  } catch {
    return { message: `The server could not process the request (${response.status}). Please try again.` };
  }
};
const responseMessage = (body: Record<string, unknown>, fallback: string) => {
  const message = typeof body.message === "string" ? body.message : fallback;
  return typeof body.detail === "string" ? `${message} (${body.detail})` : message;
};

export default function BlogsManager() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [slugEdited, setSlugEdited] = useState(false);
  const [preview, setPreview] = useState(false);

  const loadBlogs = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20", q: query });
      if (statusFilter) params.set("status", statusFilter);
      const response = await fetch(`/api/admin/blogs?${params}`, { cache: "no-store" });
      const body = await readApiResponse(response);
      if (!response.ok) throw new Error(responseMessage(body, "Could not load blog posts."));
      const pagination = body.pagination as { total?: number; pages?: number } | undefined;
      setBlogs(Array.isArray(body.blogs) ? body.blogs as Blog[] : []);
      setTotal(pagination?.total ?? 0); setPages(Math.max(1, pagination?.pages ?? 1));
    } catch (err) { setError(err instanceof Error ? err.message : "Could not load blog posts."); }
    finally { setLoading(false); }
  }, [page, query, statusFilter]);

  useEffect(() => { const timer = window.setTimeout(() => { void loadBlogs(); }, 150); return () => window.clearTimeout(timer); }, [loadBlogs]);

  function createBlog() {
    setEditingId(null); setDraft(emptyDraft); setSlugEdited(false); setPreview(false); setError(""); setEditorOpen(true);
  }

  async function editBlog(id: string) {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/admin/blogs/${id}`, { cache: "no-store" });
      const body = await readApiResponse(response);
      if (!response.ok) throw new Error(responseMessage(body, "Could not open blog post."));
      if (!body.blog || typeof body.blog !== "object") throw new Error("The server did not return this blog post.");
      const blog = body.blog as Blog;
      setEditingId(blog.id); setSlugEdited(true); setPreview(false);
      setDraft({ title: blog.title, slug: blog.slug, excerpt: blog.excerpt || "", content: blog.content || "", featuredImage: blog.featuredImage || "", imageAlt: blog.imageAlt || "", tags: (blog.tags || []).map((tag) => tag.name).join(", "), seoTitle: blog.seoTitle || "", metaDescription: blog.metaDescription || "", canonicalUrl: blog.canonicalUrl || "", status: blog.status });
      setEditorOpen(true);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not open blog post."); }
    finally { setLoading(false); }
  }

  async function saveBlog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { ...draft, tags: draft.tags.split(",").map((tag) => tag.trim()).filter(Boolean) };
      const response = await fetch(editingId ? `/api/admin/blogs/${editingId}` : "/api/admin/blogs", {
        method: editingId ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
      const body = await readApiResponse(response);
      if (!response.ok) throw new Error(responseMessage(body, "Could not save this blog post."));
      setEditorOpen(false); setEditingId(null); setDraft(emptyDraft); await loadBlogs();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save this blog post."); }
    finally { setSaving(false); }
  }

  async function deleteBlog(blog: Blog) {
    if (!window.confirm(`Move “${blog.title}” to deleted posts?`)) return;
    const response = await fetch(`/api/admin/blogs/${blog.id}`, { method: "DELETE" });
    const body = await readApiResponse(response);
    if (!response.ok) { setError(responseMessage(body, "Could not delete blog post.")); return; }
    await loadBlogs();
  }

  function setField<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  if (editorOpen) return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><button onClick={() => setEditorOpen(false)} className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-slate-800"><FiArrowLeft/>Back to blog posts</button><h2 className="text-xl font-bold text-[#12345b]">{editingId ? "Edit blog post" : "Create blog post"}</h2><p className="mt-1 text-xs text-slate-500">Write, optimize and manage the publication status.</p></div><div className="flex gap-2"><button type="button" onClick={() => setPreview((value) => !value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">{preview ? "Edit post" : "Preview"}</button></div></div>
    {error && <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">{error}</div>}
    {preview ? <article className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">{draft.featuredImage && <img src={draft.featuredImage} alt={draft.imageAlt} className="mb-7 max-h-80 w-full rounded-lg object-cover"/>}<p className="text-xs font-semibold uppercase tracking-[.15em] text-blue-700">RoofShield · Waterproofing guide</p><h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900">{draft.title || "Your blog title"}</h1><p className="mt-3 text-sm leading-6 text-slate-600">{draft.excerpt || "Your post excerpt will appear here."}</p><div className="my-7 h-px bg-slate-100"/><div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">{draft.content || "Your article content will appear here."}</div></article> : <form onSubmit={saveBlog} className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
      <div className="space-y-5"><section className="rounded-xl border border-slate-200 bg-white p-5"><div className="grid gap-4"><label className="text-xs font-semibold text-slate-600">Post title<input required minLength={3} maxLength={240} value={draft.title} onChange={(event) => { const value = event.target.value; setField("title", value); if (!slugEdited) setField("slug", slugify(value)); }} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10" placeholder="e.g. How to identify terrace leakage"/></label><label className="text-xs font-semibold text-slate-600">URL slug<div className="mt-1.5 flex rounded-lg border border-slate-200 focus-within:border-blue-400"><span className="border-r border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-400">/blog/</span><input required value={draft.slug} onChange={(event) => { setSlugEdited(true); setField("slug", slugify(event.target.value)); }} className="min-w-0 flex-1 rounded-r-lg px-3 py-2.5 text-sm outline-none" placeholder="terrace-leakage-guide"/></div></label><label className="text-xs font-semibold text-slate-600">Excerpt<textarea maxLength={500} rows={3} value={draft.excerpt} onChange={(event) => setField("excerpt", event.target.value)} className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10" placeholder="A short summary shown in blog listings and search results…"/><span className="mt-1 block text-right text-[10px] font-normal text-slate-400">{draft.excerpt.length}/500</span></label><label className="text-xs font-semibold text-slate-600">Article content<textarea required rows={18} value={draft.content} onChange={(event) => setField("content", event.target.value)} className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 px-3 py-3 font-mono text-xs leading-6 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10" placeholder="Write your article content here…"/><span className="mt-1 block text-[10px] font-normal text-slate-400">Plain text/Markdown source. Use Preview to review the reader view.</span></label></div></section>
        <section className="rounded-xl border border-slate-200 bg-white p-5"><div className="mb-4 flex items-center gap-2"><FiFileText className="text-blue-700"/><div><h3 className="text-sm font-bold text-slate-800">Featured image</h3><p className="text-[10px] text-slate-400">Paste a public image URL; uploads can be connected to storage later.</p></div></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold text-slate-600">Image URL<input value={draft.featuredImage} onChange={(event) => setField("featuredImage", event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder="https://…"/></label><label className="text-xs font-semibold text-slate-600">Image alt text<input value={draft.imageAlt} onChange={(event) => setField("imageAlt", event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder="Describe the image"/></label></div></section>
      </div>
      <div className="space-y-5"><section className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="text-sm font-bold text-slate-800">Publish</h3><label className="mt-4 block text-xs font-semibold text-slate-600">Status<select value={draft.status} onChange={(event) => setField("status", event.target.value as Draft["status"])} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs"><option value="draft">Draft</option><option value="published">Published</option></select></label><p className="mt-2 text-[10px] leading-4 text-slate-400">Published posts are public; drafts remain visible only in the admin.</p><div className="mt-5 flex gap-2"><button type="button" onClick={() => setEditorOpen(false)} className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600">Cancel</button><button disabled={saving} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#12345b] px-3 py-2.5 text-xs font-semibold text-white disabled:opacity-60">{saving ? <FiRefreshCw className="animate-spin"/> : <FiCheck/>}{saving ? "Saving…" : editingId ? "Save changes" : "Save post"}</button></div></section>
        <section className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="text-sm font-bold text-slate-800">Search appearance</h3><label className="mt-4 block text-xs font-semibold text-slate-600">SEO title<input maxLength={240} value={draft.seoTitle} onChange={(event) => setField("seoTitle", event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder={draft.title || "Search result title"}/><span className="mt-1 block text-right text-[10px] font-normal text-slate-400">{draft.seoTitle.length}/240</span></label><label className="mt-3 block text-xs font-semibold text-slate-600">Meta description<textarea maxLength={320} rows={4} value={draft.metaDescription} onChange={(event) => setField("metaDescription", event.target.value)} className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder={draft.excerpt || "Describe this article for search results…"}/><span className="mt-1 block text-right text-[10px] font-normal text-slate-400">{draft.metaDescription.length}/320</span></label><label className="mt-3 block text-xs font-semibold text-slate-600">Canonical URL<input value={draft.canonicalUrl} onChange={(event) => setField("canonicalUrl", event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder="Optional"/></label></section>
        <section className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="text-sm font-bold text-slate-800">Tags</h3><p className="mt-1 text-[10px] text-slate-400">Separate tags with commas.</p><input value={draft.tags} onChange={(event) => setField("tags", event.target.value)} className="mt-3 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder="roof repair, monsoon, terrace"/></section>
      </div>
    </form>}
  </div>;

  return <div className="space-y-4"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-lg font-bold text-[#12345b]">Blog posts <span className="ml-1 rounded-full bg-slate-100 px-2 py-1 align-middle text-[10px] font-semibold text-slate-500">{total}</span></h2><p className="mt-1 text-xs text-slate-500">Create articles, optimize their search snippets and publish when ready.</p></div><button onClick={createBlog} className="inline-flex items-center gap-2 rounded-lg bg-[#12345b] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1b4778]"><FiPlus/>New blog post</button></div>
    {error && <div role="alert" className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">{error}<button onClick={() => setError("")} aria-label="Dismiss error"><FiX/></button></div>}
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white"><div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="relative w-full sm:max-w-sm"><FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search titles or slugs" aria-label="Search blog posts" className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-blue-400 focus:bg-white"/></div><div className="flex items-center gap-2"><select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600"><option value="">All statuses</option><option value="draft">Drafts</option><option value="published">Published</option></select><button onClick={() => void loadBlogs()} aria-label="Refresh blog list" className="rounded-lg border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"><FiRefreshCw className={loading ? "animate-spin" : ""}/></button></div></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-[.12em] text-slate-400"><tr>{["Post", "Author", "Updated", "Status", "Actions"].map((item) => <th key={item} className="px-5 py-3.5">{item}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{blogs.map((blog) => <tr key={blog.id} className="transition hover:bg-slate-50/70"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-blue-50 text-blue-700">{blog.featuredImage ? <img src={blog.featuredImage} alt="" className="h-full w-full object-cover"/> : <FiFileText/>}</div><div className="min-w-0"><button onClick={() => void editBlog(blog.id)} className="block max-w-[420px] truncate text-left text-xs font-semibold text-slate-800 hover:text-blue-700">{blog.title}</button><p className="mt-1 max-w-[420px] truncate font-mono text-[10px] text-slate-400">/blog/{blog.slug}</p></div></div></td><td className="px-5 py-4 text-xs text-slate-600">{blog.authorName || "—"}</td><td className="px-5 py-4"><span className="inline-flex items-center gap-1.5 text-xs text-slate-500"><FiClock className="text-slate-400"/>{when(blog.updatedAt)}</span></td><td className="px-5 py-4"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${blog.status === "published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}><span className={`h-1.5 w-1.5 rounded-full ${blog.status === "published" ? "bg-emerald-500" : "bg-amber-500"}`}/>{blog.status === "published" ? "Published" : "Draft"}</span></td><td className="px-5 py-4"><div className="flex items-center justify-end gap-1"><button onClick={() => void editBlog(blog.id)} className="rounded-md p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700" title="Edit post" aria-label={`Edit ${blog.title}`}><FiEdit2/></button>{blog.status === "published" && <a href={`/blog/${blog.slug}`} target="_blank" rel="noreferrer" className="rounded-md p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700" title="Preview published post" aria-label={`Open ${blog.title}`}><FiExternalLink/></a>}<button onClick={() => void deleteBlog(blog)} className="rounded-md p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-700" title="Delete post" aria-label={`Delete ${blog.title}`}><FiTrash2/></button></div></td></tr>)}</tbody></table>{!blogs.length && <div className="px-5 py-16 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-400"><FiFileText/></div><p className="mt-3 text-sm font-semibold text-slate-700">{loading ? "Loading blog posts…" : "No blog posts found"}</p><p className="mt-1 text-xs text-slate-400">Start with a draft and publish it when it’s ready.</p></div>}</div>
      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3"><p className="text-[11px] text-slate-500">{total ? `${(page - 1) * 20 + 1}–${Math.min(page * 20, total)} of ${total}` : "0 posts"}</p><div className="flex items-center gap-1"><button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-md border border-slate-200 p-2 text-slate-500 disabled:opacity-40" aria-label="Previous blog page"><FiChevronLeft/></button><span className="px-2 text-[11px] text-slate-500">{page}/{pages}</span><button disabled={page >= pages} onClick={() => setPage((value) => value + 1)} className="rounded-md border border-slate-200 p-2 text-slate-500 disabled:opacity-40" aria-label="Next blog page"><FiChevronRight/></button></div></div>
    </section>
  </div>;
}
