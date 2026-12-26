import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPublishedBlog } from "@/lib/public-blogs";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlog(slug);
  if (!post) return { title: "Article not found" };
  return { title: post.seoTitle || post.title, description: post.metaDescription || post.excerpt || undefined, alternates: { canonical: `/blog/${post.slug}` }, openGraph: { title: post.seoTitle || post.title, description: post.metaDescription || post.excerpt || undefined, images: post.featuredImage ? [post.featuredImage] : undefined, type: "article" } };
}

export default function BlogArticlePage({ params }: Props) {
  return <><Navbar/><main className="min-h-[60vh] bg-white"><Suspense fallback={<div className="mx-auto grid min-h-96 max-w-4xl place-items-center px-5 text-sm text-slate-500">Loading article…</div>}><PublishedBlogArticle params={params}/></Suspense></main><Footer/></>;
}

async function PublishedBlogArticle({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedBlog(slug);
  if (!post) notFound();
  return <article className="mx-auto max-w-4xl px-5 py-12 sm:py-16"><Link href="/blog" className="text-xs font-semibold text-blue-700">← All guides</Link><p className="mt-8 text-[10px] font-bold uppercase tracking-[.18em] text-blue-700">RoofShield knowledge center</p><h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#12345b] sm:text-5xl">{post.title}</h1>{post.excerpt && <p className="mt-5 text-base leading-7 text-slate-600">{post.excerpt}</p>}<div className="mt-5 flex gap-3 text-xs text-slate-500"><span>{post.authorName || "RoofShield"}</span>{post.publishedAt && <><span>·</span><time>{new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time></>}</div>{post.featuredImage && <img src={post.featuredImage} alt={post.imageAlt || ""} className="mt-8 max-h-[480px] w-full rounded-xl object-cover"/>}<div className="mt-10 whitespace-pre-wrap text-sm leading-7 text-slate-700">{post.content}</div></article>;
}
