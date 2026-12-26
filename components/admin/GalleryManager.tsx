"use client";

import { type ChangeEvent, type FormEvent, useCallback, useEffect, useState } from "react";
import { FiImage, FiRefreshCw, FiTrash2, FiUploadCloud } from "react-icons/fi";
import { readAdminResponse } from "@/lib/admin-client";

type GalleryImage = { id: string; imageUrl: string; caption: string; altText: string; createdAt?: string };

export default function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [altText, setAltText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadImages = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/gallery", { cache: "no-store" });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not load gallery images.");
      setImages(body.images || []);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load gallery images."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { void loadImages(); }, [loadImages]);

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] || null;
    setFile(selected);
    setError("");
    if (selected && !altText) setAltText(caption || selected.name.replace(/\.[^.]+$/, ""));
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) { setError("Choose an image to upload."); return; }
    setSaving(true); setError(""); setMessage("");
    try {
      const form = new FormData(); form.set("file", file); form.set("caption", caption); form.set("altText", altText);
      const response = await fetch("/api/admin/gallery", { method: "POST", body: form });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not upload this image.");
      setImages((current) => [body.image, ...current]);
      setFile(null); setCaption(""); setAltText("");
      const input = document.getElementById("gallery-file") as HTMLInputElement | null;
      if (input) input.value = "";
      setMessage("Image uploaded and added to the homepage gallery.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not upload this image."); }
    finally { setSaving(false); }
  }

  async function remove(image: GalleryImage) {
    setDeleting(image.id); setError(""); setMessage("");
    try {
      const response = await fetch(`/api/admin/gallery?id=${encodeURIComponent(image.id)}`, { method: "DELETE" });
      const body = await readAdminResponse(response);
      if (!response.ok) throw new Error(body.message || "Could not delete this image.");
      setImages((current) => current.filter((item) => item.id !== image.id));
      setMessage("Image removed from the gallery.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not delete this image."); }
    finally { setDeleting(""); }
  }

  return <div className="space-y-6">
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-700"><FiUploadCloud className="text-lg"/></span><div><h3 className="text-sm font-bold text-slate-800">Upload a gallery photo</h3><p className="mt-1 text-xs text-slate-500">Images upload to Cloudinary and appear on the homepage right away.</p></div></div>
      <form onSubmit={upload} className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-slate-600 sm:col-span-2">Image <input id="gallery-file" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required onChange={chooseFile} className="mt-1.5 block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700"/><span className="mt-1 block font-normal text-slate-400">JPG, PNG, WebP, or AVIF · up to 8 MB</span></label>
        <label className="text-xs font-semibold text-slate-600">Caption <input maxLength={240} value={caption} onChange={(event) => setCaption(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder="e.g. Terrace waterproofing in Noida"/></label>
        <label className="text-xs font-semibold text-slate-600">Image description <input maxLength={240} value={altText} onChange={(event) => setAltText(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-xs outline-none focus:border-blue-400" placeholder="Describe the photo for accessibility"/></label>
        <div className="sm:col-span-2"><button disabled={saving || !file} className="inline-flex items-center gap-2 rounded-lg bg-[#12345b] px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">{saving ? <FiRefreshCw className="animate-spin"/> : <FiUploadCloud/>}{saving ? "Uploading…" : "Upload photo"}</button></div>
      </form>
      {error && <p role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-800">{error}</p>}
      {message && <p role="status" className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs text-emerald-800">{message}</p>}
    </section>

    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h3 className="text-sm font-bold text-slate-800">Homepage gallery</h3><p className="mt-1 text-xs text-slate-500">{images.length} {images.length === 1 ? "photo" : "photos"} · newest first</p></div><button onClick={() => void loadImages()} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><FiRefreshCw className={loading ? "animate-spin" : ""}/>Refresh</button></div>
      {loading ? <div className="grid min-h-36 place-items-center text-sm text-slate-500"><FiRefreshCw className="animate-spin"/></div> : images.length ? <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">{images.map((image) => <article key={image.id} className="overflow-hidden rounded-xl border border-slate-200"><div className="relative aspect-[4/3] bg-slate-100"><img src={image.imageUrl} alt={image.altText || image.caption || "Gallery image"} className="h-full w-full object-cover"/></div><div className="flex items-center justify-between gap-3 p-3"><div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-700">{image.caption || image.altText || "Untitled image"}</p><p className="mt-1 text-[10px] text-slate-400">Shown on the homepage</p></div><button disabled={deleting === image.id} onClick={() => void remove(image)} title="Delete image" aria-label={`Delete ${image.caption || "gallery image"}`} className="rounded-lg border border-rose-100 p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-50">{deleting === image.id ? <FiRefreshCw className="animate-spin"/> : <FiTrash2/>}</button></div></article>)}</div> : <div className="grid min-h-48 place-items-center px-6 text-center"><div><FiImage className="mx-auto text-2xl text-slate-300"/><p className="mt-3 text-sm font-semibold text-slate-700">No photos uploaded yet</p><p className="mt-1 text-xs text-slate-500">Uploaded photos will show here and on the homepage.</p></div></div>}
    </section>
  </div>;
}
