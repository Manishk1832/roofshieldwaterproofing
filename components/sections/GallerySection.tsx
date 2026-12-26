"use client";

import { useEffect, useState } from "react";
import { FiArrowUpRight, FiImage } from "react-icons/fi";

type GalleryImage = { id: string; imageUrl: string; caption: string; altText: string };

export default function GallerySection() {
  const [images, setImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/gallery", { cache: "no-store" })
      .then((response) => response.json())
      .then((body: { images?: GalleryImage[] }) => { if (active) setImages(body.images || []); })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  return (
    <section id="gallery" className="overflow-hidden border-y border-slate-200 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[.16em] text-orange-800"><FiImage/>Work Gallery</span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">On-site work, <span className="text-gradient-electric">in focus.</span></h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">A look at waterproofing work completed by our teams across Delhi NCR.</p>
        </div>

        {images.length ? <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {images.map((image, index) => <a key={image.id} href={image.imageUrl} target="_blank" rel="noreferrer" className={`group relative block overflow-hidden rounded-2xl bg-slate-100 shadow-sm ${index === 0 ? "col-span-2 row-span-2 min-h-64 sm:min-h-80" : "min-h-36 sm:min-h-44"}`}>
            <img src={image.imageUrl} alt={image.altText || image.caption || "RoofShield waterproofing project"} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-80 transition group-hover:opacity-100"/>
            {image.caption && <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 text-sm font-semibold text-white sm:p-4"><span>{image.caption}</span><FiArrowUpRight className="shrink-0 opacity-0 transition group-hover:opacity-100"/></div>}
          </a>)}
        </div> : <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center sm:mt-14"><FiImage className="mx-auto text-2xl text-slate-400"/><p className="mt-3 text-sm font-semibold text-slate-700">Project photos are coming soon.</p><p className="mt-1 text-xs text-slate-500">Our latest work will appear here.</p></div>}
      </div>
    </section>
  );
}
