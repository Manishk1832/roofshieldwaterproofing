import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowRight, FiCheck, FiChevronRight, FiPhoneCall, FiShield } from "react-icons/fi";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY_INFO } from "@/lib/datas";
import { ALL_SERVICES } from "@/lib/services-data";
import { SERVICE_SEO } from "@/lib/service-seo";

const SITE_URL = "https://roofshieldwaterproofing.com";
const AREAS = ["Noida", "Greater Noida", "Delhi", "Gurugram", "Ghaziabad"];

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  const title = `${service.name} in Delhi NCR | RoofShield Waterproofing`;
  const description = `${service.short} Professional ${service.name.toLowerCase()} in ${AREAS.join(", ")} with free inspection and verifiable warranty. Call ${COMPANY_INFO.phone}.`;
  return {
    title,
    description,
    keywords: [
      service.name.toLowerCase(),
      `${service.name.toLowerCase()} near me`,
      ...AREAS.map((area) => `${service.name.toLowerCase()} in ${area.toLowerCase()}`),
      "waterproofing services delhi ncr",
      "roofshield waterproofing",
    ],
    alternates: { canonical: `${SITE_URL}/services/${service.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/services/${service.slug}`,
      siteName: "RoofShield Waterproofing Solutions",
      type: "website",
      images: [{ url: `${SITE_URL}${service.image}`, alt: service.name }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();
  const seo = SERVICE_SEO[service.slug];
  const related = ALL_SERVICES.filter((s) => s.slug !== service.slug && s.category === service.category).slice(0, 3);
  const fallbackRelated = related.length
    ? related
    : ALL_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.name,
        description: service.description,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: {
          "@type": "LocalBusiness",
          name: "RoofShield Waterproofing Solutions",
          telephone: COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
          url: SITE_URL,
          areaServed: AREAS,
        },
        areaServed: AREAS.map((name) => ({ "@type": "City", name })),
        serviceType: service.category,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}/services/${service.slug}` },
        ],
      },
      ...(seo
        ? [
            {
              "@type": "FAQPage",
              mainEntity: seo.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const process = [
    { title: "Free inspection & diagnosis", text: `We inspect the affected area, trace where water is entering and explain the root cause before quoting — no guesswork, no forced packages.` },
    { title: "Surface preparation", text: `Loose material, old failed coating and dust are removed so the ${service.name.toLowerCase()} system bonds with a sound substrate.` },
    { title: "Crack & joint treatment", text: "Cracks, joints, corners and penetrations — the points that actually leak — are treated first with flexible sealing systems." },
    { title: "System application", text: service.description },
    { title: "Testing & warranty", text: "The finished work is water-tested wherever applicable, and you receive a warranty certificate you can verify anytime on our homepage." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-navy-950 pb-16 pt-[120px] md:pt-[156px] 2xl:pt-[168px]">
          <Image src={service.image} alt={service.name} fill priority className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/50" />
          <div className="site-container relative">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-slate-300">
              <Link href="/" className="hover:text-white">Home</Link>
              <FiChevronRight className="text-slate-500" />
              <Link href="/services" className="hover:text-white">Services</Link>
              <FiChevronRight className="text-slate-500" />
              <span className="text-brand-orange">{service.name}</span>
            </nav>
            <p className="mt-8 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> {service.category}
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              {service.name} in Delhi NCR
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">{service.short}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="rounded-full bg-brand-orange px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-orange-hover">
                Get Free Inspection
              </Link>
              <a href={COMPANY_INFO.phoneTel} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-white/10">
                <FiPhoneCall /> {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </section>

        {/* About + signs */}
        <section className="section-pad bg-white">
          <div className="site-container grid gap-12 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
                <span className="h-px w-8 bg-brand-orange" /> About this service
              </p>
              <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
                Professional {service.name.toLowerCase()} that fixes the source, not the symptom
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed text-slate-600">{service.description}</p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                RoofShield provides {service.name.toLowerCase()} across {AREAS.join(", ")} for homes, housing
                societies, offices, warehouses and industrial buildings. Every project starts with a free
                inspection, a clear written quotation and ends with a warranty certificate that customers can
                verify online with their certificate number and phone.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {service.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-mist px-4 py-3.5 text-[14px] font-semibold text-navy-900">
                    <FiCheck className="mt-0.5 shrink-0 text-brand-orange" /> {point}
                  </li>
                ))}
                <li className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-mist px-4 py-3.5 text-[14px] font-semibold text-navy-900">
                  <FiShield className="mt-0.5 shrink-0 text-brand-orange" /> Verifiable written warranty
                </li>
              </ul>
            </div>
            {seo && (
              <aside className="h-fit rounded-3xl border border-slate-200 bg-mist p-6 lg:p-7">
                <h2 className="text-[18px] font-extrabold text-navy-900">Signs you need {service.name.toLowerCase()}</h2>
                <ul className="mt-4 space-y-3">
                  {seo.signs.map((sign) => (
                    <li key={sign} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-slate-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" /> {sign}
                    </li>
                  ))}
                </ul>
                <Link href="/#contact" className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-electric-600 transition hover:text-brand-orange">
                  Book a free inspection <FiArrowRight />
                </Link>
              </aside>
            )}
          </div>
        </section>

        {/* Process */}
        <section className="section-pad bg-navy-950">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> How we work
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Our {service.name.toLowerCase()} process
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
              {process.map((step, index) => (
                <article key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <span className="text-[13px] font-extrabold tracking-widest text-brand-orange">
                    STEP {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[16px] font-extrabold text-white">{step.title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-300">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        {seo && (
          <section className="section-pad bg-white">
            <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
                  <span className="h-px w-8 bg-brand-orange" /> FAQs
                </p>
                <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
                  {service.name} questions, answered
                </h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                  Still unsure? Call us on {COMPANY_INFO.phone} ({COMPANY_INFO.operatingHours}) or request a free
                  inspection and we will assess your site before recommending anything.
                </p>
              </div>
              <div className="space-y-4">
                {seo.faqs.map((faq) => (
                  <article key={faq.question} className="rounded-3xl border border-slate-200 bg-mist p-6">
                    <h3 className="text-[16px] font-extrabold text-navy-900">{faq.question}</h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related services */}
        <section className="section-pad bg-mist">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
              <span className="h-px w-8 bg-brand-orange" /> Related services
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
              You may also need
            </h2>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {fallbackRelated.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-[16.5px] font-extrabold text-navy-900">{item.name}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{item.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-electric-600 transition group-hover:text-brand-orange">
                      View service <FiArrowRight />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
