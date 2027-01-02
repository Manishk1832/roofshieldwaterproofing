import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { FiArrowRight, FiCheck, FiChevronRight, FiMapPin, FiPhoneCall, FiShield } from "react-icons/fi";
import type { LocationData } from "@/lib/locationData";
import { LOCATIONS } from "@/lib/locationData";
import { AREA_LOCATIONS } from "@/lib/areaLocationData";
import { COMPANY_INFO } from "@/lib/datas";
import { ALL_SERVICES } from "@/lib/services-data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MobileCallBar from "@/components/ui/MobileCallBar";

// Lead form is the only heavy client piece — load it lazily, below the fold.
const ContactSection = dynamic(() => import("@/components/sections/ContactSection"), {
  loading: () => <div className="section-pad bg-white" aria-hidden="true" />,
});

const CITY_IMAGE: Record<string, string> = {
  noida: "/images/site/building.jpg",
  delhi: "/images/site/facade.jpg",
  gurugram: "/images/site/industrial.jpg",
  "greater-noida": "/images/site/roof-terrace.jpg",
  ghaziabad: "/images/site/building.jpg",
};

/**
 * Location landing page — server-rendered, consistent with the homepage
 * design system (site-container, section-pad, same headings/cards).
 * No video hero, no eager map iframe, no client JS except navbar + lead form.
 */
export default function LocationPageTemplate({
  location,
  relatedLocations,
}: {
  location: LocationData;
  relatedLocations?: LocationData[];
}) {
  // City pages link to the other cities + the Ghaziabad / East Delhi hubs;
  // area-cluster pages pass their same-region neighbours instead, so no
  // page ends up with dozens of internal links.
  const hubLocations = AREA_LOCATIONS.filter(
    (l) => l.slug === "ghaziabad" || l.slug === "east-delhi",
  );
  // City pages also link down to their own area-cluster pages.
  const CITY_GROUP: Record<string, string> = {
    noida: "Noida",
    delhi: "East Delhi",
    gurugram: "Gurugram",
    "greater-noida": "Greater Noida",
  };
  const ownAreaPages = AREA_LOCATIONS.filter(
    (l) => l.group === CITY_GROUP[location.slug],
  );
  const otherLocations =
    relatedLocations && relatedLocations.length > 0
      ? relatedLocations
      : [...Object.values(LOCATIONS), ...hubLocations, ...ownAreaPages].filter(
          (l) => l.slug !== location.slug,
        );
  const heroImage =
    location.image ?? CITY_IMAGE[location.slug] ?? "/images/site/roof-terrace.jpg";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: "RoofShield Waterproofing Solutions",
        url: `https://roofshieldwaterproofing.com${location.routePath}`,
        telephone: COMPANY_INFO.phone,
        email: COMPANY_INFO.email,
        areaServed: [
          { "@type": "City", name: location.city },
          ...location.coverageAreas.map((area) => ({ "@type": "Place", name: area })),
        ],
        openingHours: "Mo-Su 07:00-23:00",
        sameAs: [COMPANY_INFO.googleBusinessUrl],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://roofshieldwaterproofing.com" },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://roofshieldwaterproofing.com/locations" },
          { "@type": "ListItem", position: 3, name: `Waterproofing in ${location.city}`, item: `https://roofshieldwaterproofing.com${location.routePath}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: location.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-navy-950 pb-16 pt-[120px] md:pt-[156px] 2xl:pt-[168px]">
          <Image src={heroImage} alt={`Waterproofing services in ${location.city}`} fill priority sizes="100vw" className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/50" />
          <div className="site-container relative">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-slate-300">
              <Link href="/" className="hover:text-white">Home</Link>
              <FiChevronRight className="text-slate-500" />
              <Link href="/locations" className="hover:text-white">Service Areas</Link>
              <FiChevronRight className="text-slate-500" />
              <span className="text-brand-orange">Waterproofing in {location.city}</span>
            </nav>
            <p className="mt-8 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> <FiMapPin className="text-brand-orange" /> {location.city} · Delhi NCR
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              {location.heroHeadline}
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">{location.heroSubheadline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-brand-orange px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-orange-hover">
                {location.heroCta}
              </a>
              <a href={COMPANY_INFO.phoneTel} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-white/10">
                <FiPhoneCall /> {COMPANY_INFO.phone}
              </a>
              <a href={COMPANY_INFO.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-white/10">
                ⭐ 5.0 on Google
              </a>
            </div>
          </div>
        </section>

        {/* Intro + coverage */}
        <section className="section-pad bg-white">
          <div className="site-container grid gap-12 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
                <span className="h-px w-8 bg-brand-orange" /> Local coverage
              </p>
              <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[44px]">
                {location.introTitle}
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed text-slate-600">{location.introDescription}</p>
              <div className="mt-7 rounded-3xl border border-slate-200 bg-mist p-6">
                <h3 className="text-[15px] font-extrabold text-navy-900">Regional climatic &amp; structural challenges</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">{location.localChallenges}</p>
              </div>
            </div>
            <aside className="h-fit rounded-3xl border border-slate-200 bg-mist p-6 lg:p-7">
              <h2 className="text-[18px] font-extrabold text-navy-900">{location.city} service areas</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                Inspection teams actively deployed across these {location.city} localities:
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {location.coverageAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[13px] font-medium text-slate-800">
                    <FiCheck className="mt-0.5 shrink-0 text-brand-orange" /> {area}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-electric-600 transition hover:text-brand-orange">
                Check if your sector is covered <FiArrowRight />
              </a>
            </aside>
          </div>
        </section>

        {/* Common problems */}
        <section className="section-pad bg-mist">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
              <span className="h-px w-8 bg-brand-orange" /> Common problems
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[44px]">
              Leakage problems we fix in {location.city}
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {location.commonProblems.map((problem) => (
                <article key={problem.title} className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]">
                  <h3 className="text-[16.5px] font-extrabold text-navy-900">{problem.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{problem.description}</p>
                  <p className="mt-4 border-t border-slate-100 pt-4 text-[13.5px] leading-relaxed text-slate-700">
                    <span className="font-bold text-brand-orange">Treatment: </span>{problem.treatment}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services in this city */}
        <section className="section-pad bg-white">
          <div className="site-container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
                  <span className="h-px w-8 bg-brand-orange" /> Services
                </p>
                <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[44px]">
                  Waterproofing services in {location.city}
                </h2>
              </div>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-[14px] font-bold text-navy-900 transition hover:border-brand-orange hover:text-brand-orange">
                View all services <FiArrowRight />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {ALL_SERVICES.slice(0, 8).map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image src={service.image} alt={`${service.name} in ${location.city}`} fill loading="lazy" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-[16px] font-extrabold text-navy-900">{service.name} in {location.city}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{service.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-electric-600 transition group-hover:text-brand-orange">
                      View service <FiArrowRight />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <p className="mt-8 flex items-center gap-2.5 text-[14px] font-semibold text-slate-700">
              <FiShield className="shrink-0 text-brand-orange" />
              Every {location.city} project ends with water testing and a warranty certificate you can verify online.
            </p>
          </div>
        </section>

        {/* FAQs — native details, zero JavaScript */}
        <section className="section-pad bg-mist">
          <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
                <span className="h-px w-8 bg-brand-orange" /> FAQs
              </p>
              <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
                Waterproofing in {location.city}, answered
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                Still unsure? Call {COMPANY_INFO.phone} ({COMPANY_INFO.operatingHours}) for a free inspection.
              </p>
            </div>
            <div className="space-y-4">
              {location.faqs.map((faq) => (
                <details key={faq.question} className="group rounded-3xl border border-slate-200 bg-white p-6">
                  <summary className="cursor-pointer list-none text-[16px] font-extrabold text-navy-900 marker:hidden">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Other locations */}
        <section className="bg-white py-14">
          <div className="site-container">
            <h2 className="text-[18px] font-extrabold text-navy-900">Waterproofing in other areas</h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  href={other.routePath}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-[13.5px] font-bold text-slate-700 transition hover:border-brand-orange hover:text-brand-orange"
                >
                  <FiMapPin className="text-brand-orange" /> Waterproofing in {other.city}
                </Link>
              ))}
              <Link
                href="/locations"
                className="inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-brand-orange"
              >
                All service areas <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>

        <ContactSection
          defaultLocation={
            location.group === "East Delhi" ? "Delhi" : (location.group ?? location.city)
          }
          sourceSlug={location.slug}
        />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileCallBar />
    </>
  );
}
