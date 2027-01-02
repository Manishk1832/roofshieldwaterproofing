import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiPhoneCall, FiShield, FiStar } from "react-icons/fi";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY_INFO } from "@/lib/datas";
import { ALL_SERVICES } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "RoofShield Waterproofing Solutions — inspection-led terrace, bathroom, wall seepage, basement and industrial waterproofing across Noida, Ghaziabad, Greater Noida, Delhi and Gurugram.",
  alternates: { canonical: "/about-us" },
};

const PRINCIPLES = [
  {
    title: "Inspection before quotation",
    text: "We first find where the water is entering and why — joints, cracks, drains, slope or plumbing. The treatment is specified only after this diagnosis, so you never pay for coating over a problem that needed repair first.",
  },
  {
    title: "Right system for the structure",
    text: "A terrace, a bathroom and a basement fail for different reasons. We match the chemical system — elastomeric coating, APP membrane, PU injection grouting, crystalline or cementitious treatment — to your surface, movement and water pressure.",
  },
  {
    title: "Certified application systems",
    text: "We apply systems from trusted brands including Dr. Fixit, Pidilite, Asian Paints, Sika, Fosroc, STP Limited, Berger and Master Builders Solutions, following each manufacturer's application method.",
  },
  {
    title: "Warranty you can verify",
    text: "Completed work is covered by a written warranty certificate. You can verify your certificate any time on our homepage with the certificate number and your phone number.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-950 pb-16 pt-[120px] md:pt-[156px] 2xl:pt-[168px]">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> About us
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              We stop leakage at its source, not just on the surface
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-300">
              {COMPANY_INFO.fullName} is a waterproofing team serving homes, housing societies,
              offices and industrial buildings across {COMPANY_INFO.primaryServiceAreas}.{" "}
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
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

        <section className="section-pad bg-white">
          <div className="site-container grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-slate-200 shadow-[0_32px_64px_-32px_rgba(4,16,31,0.45)]">
              <Image
                src="/images/site/roof-terrace.jpg"
                alt="Waterproofed terrace by RoofShield"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
                <span className="h-px w-8 bg-brand-orange" /> Who we are
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
                Built on rigorous inspection. Not guesswork.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                Most waterproofing failures we are called to fix were not caused by a bad product —
                they were caused by coating over dampness, cracks or a blocked drain without treating
                the cause. Our work starts with finding that cause, then repairing it, then protecting
                the surface with the correct system and testing the result.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  `${ALL_SERVICES.length} waterproofing services — terrace to basement, bathroom to water tank`,
                  "Free on-site inspection and a written, itemised quotation",
                  "Service across Noida, Ghaziabad, Greater Noida, Delhi and Gurugram",
                  "Open daily, 7:00 AM – 11:00 PM",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[15px] font-medium text-slate-700">
                    <FiCheck className="mt-1 shrink-0 text-brand-orange" /> {point}
                  </li>
                ))}
              </ul>
              <a
                href={COMPANY_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-[14px] font-bold text-navy-900 transition hover:border-brand-orange hover:text-brand-orange"
              >
                <FiStar className="text-brand-orange" /> Rated 5.0 on Google — read our reviews
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad bg-mist">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
              <span className="h-px w-8 bg-brand-orange" /> How we work
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
              Four principles behind every RoofShield job
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
                >
                  <FiShield className="text-2xl text-brand-orange" />
                  <h3 className="mt-4 text-[18px] font-extrabold text-navy-900">{item.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-navy-800"
              >
                See all services <FiArrowRight />
              </Link>
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-[14.5px] font-bold text-navy-900 transition hover:border-brand-orange hover:text-brand-orange"
              >
                Check your service area <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
