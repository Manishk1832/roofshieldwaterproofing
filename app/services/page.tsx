import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiPhoneCall } from "react-icons/fi";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY_INFO } from "@/lib/datas";
import { ALL_SERVICES } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Waterproofing Services | RoofShield",
  description:
    "Terrace, bathroom, balcony, kitchen, basement, lift pit, water tank, injection grouting and complete waterproofing services across Delhi NCR by RoofShield.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-950 pb-16 pt-[120px] md:pt-[156px] 2xl:pt-[168px]">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300"><span className="h-px w-8 bg-brand-orange" /> Our services</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Engineering-grade waterproofing for every section of your building
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-300">
              We first find where water is entering and why, then specify the right chemical system for your
              structure — {ALL_SERVICES.length} services, one accountable team, warranty you can verify online.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="rounded-full bg-brand-orange px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-orange-hover"
              >
                Get Free Inspection
              </Link>
              <a
                href={COMPANY_INFO.phoneTel}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-white/10"
              >
                <FiPhoneCall /> {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad bg-mist">
          <div className="site-container grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {ALL_SERVICES.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="group flex scroll-mt-36 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-navy-950/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                    {service.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-[18px] font-extrabold text-navy-900">{service.name}</h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{service.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[13.5px] font-medium text-slate-700">
                        <FiCheck className="mt-0.5 shrink-0 text-brand-orange" /> {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-electric-600 transition hover:text-brand-orange"
                  >
                    View service <FiArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
