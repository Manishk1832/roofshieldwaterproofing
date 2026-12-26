import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPublishedBlogs } from "@/lib/public-blogs";

export const metadata: Metadata = { title: "Waterproofing Guides", description: "Practical waterproofing and property care guidance from RoofShield." };

export default function BlogIndexPage() {
  return <><Navbar/><main className="min-h-[60vh] bg-white"><section className="border-b border-slate-200 bg-[#f3f6fa] px-5 py-16 sm:py-20"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">RoofShield knowledge center</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-[#12345b] sm:text-5xl">Waterproofing guides</h1><p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">Clear advice on leakage, dampness, building care, and choosing the right treatment for your property.</p></div></section><section className="mx-auto max-w-6xl px-5 py-12 sm:py-16"><Suspense fallback={<div className="grid min-h-48 place-items-center text-sm text-slate-500">Loading published guides…</div>}><PublishedBlogList/></Suspense></section></main><Footer/></>;
}

async function PublishedBlogList() {
  const posts = await getPublishedBlogs();
  return posts.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <article key={post.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">{post.featuredImage ? <img src={post.featuredImage} alt={post.imageAlt || ""} className="h-48 w-full object-cover"/> : <div className="grid h-48 place-items-center bg-[#e9f0f8] text-sm font-semibold text-[#12345b]">RoofShield guide</div>}<div className="p-5"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}</p><h2 className="mt-2 text-lg font-bold leading-snug text-[#12345b]"><Link href={`/blog/${post.slug}`} className="hover:text-blue-700">{post.title}</Link></h2><p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt || "Read this RoofShield guide for practical advice."}</p><Link href={`/blog/${post.slug}`} className="mt-4 inline-flex text-xs font-bold text-blue-700">Read article →</Link></div></article>)}</div> : <div className="rounded-xl border border-dashed border-slate-300 px-6 py-16 text-center"><h2 className="text-lg font-semibold text-slate-700">New guides are on the way</h2><p className="mt-2 text-sm text-slate-500">Published articles will appear here.</p></div>;
}
