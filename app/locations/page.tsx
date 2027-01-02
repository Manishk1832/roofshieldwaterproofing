import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import { FiArrowRight, FiMapPin, FiPhoneCall } from "react-icons/fi";
import { LOCATIONS } from "@/lib/locationData";
import { AREA_LOCATIONS } from "@/lib/areaLocationData";
import { COMPANY_INFO } from "@/lib/datas";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MobileCallBar from "@/components/ui/MobileCallBar";

const ContactSection = dynamic(() => import("@/components/sections/ContactSection"), {
  loading: () => <div className="section-pad bg-white" aria-hidden="true" />,
});

export const metadata: Metadata = {
  title: "Waterproofing Service Areas in Delhi NCR | RoofShield",
  description:
    "RoofShield waterproofing service areas: Noida sectors, Indirapuram, Vaishali, Vasundhara, Greater Noida, East Delhi and Gurugram. Free inspection — call 8799761140.",
  alternates: { canonical: "https://roofshieldwaterproofing.com/locations" },
  openGraph: {
    title: "Waterproofing Service Areas in Delhi NCR | RoofShield",
    description:
      "Find waterproofing services in your sector or locality across Noida, Ghaziabad, East Delhi and Gurugram.",
    url: "https://roofshieldwaterproofing.com/locations",
    siteName: "RoofShield Waterproofing Solutions",
    type: "website",
  },
};

const GROUPS = ["Noida", "Ghaziabad", "Greater Noida", "East Delhi", "Gurugram"] as const;

export default function LocationsIndexPage() {
  const cityPages = Object.values(LOCATIONS);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://roofshieldwaterproofing.com" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://roofshieldwaterproofing.com/locations" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-navy-950 pb-16 pt-[120px] md:pt-[156px] 2xl:pt-[168px]">
          <div className="site-container relative">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> <FiMapPin className="text-brand-orange" /> Service areas · Delhi NCR
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Waterproofing Services Near You
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">
              RoofShield covers Noida, Ghaziabad, East Delhi, Gurugram and Greater Noida.
              Pick your city, sector or locality below — inspection is free, and every
              completed job gets a warranty certificate you can verify online.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-brand-orange px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-brand-orange-hover">
                Book a Free Inspection
              </a>
              <a href={COMPANY_INFO.phoneTel} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[14.5px] font-bold text-white transition hover:bg-white/10">
                <FiPhoneCall /> {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="site-container">
            <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
              Main cities
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cityPages.map((loc) => (
                <Link
                  key={loc.slug}
                  href={loc.routePath}
                  className="group rounded-3xl border border-slate-200 bg-mist p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
                >
                  <FiMapPin className="text-brand-orange" />
                  <h3 className="mt-3 text-[17px] font-extrabold text-navy-900">
                    Waterproofing in {loc.city}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                    {loc.coverageAreas.slice(0, 3).join(" · ")}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-electric-600 transition group-hover:text-brand-orange">
                    View areas <FiArrowRight />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {GROUPS.map((group, index) => (
          <section key={group} className={`section-pad ${index % 2 === 0 ? "bg-mist" : "bg-white"}`}>
            <div className="site-container">
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
                <span className="h-px w-8 bg-brand-orange" /> {group}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl">
                Waterproofing in {group} — sectors &amp; localities
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {AREA_LOCATIONS.filter((loc) => loc.group === group).map((loc) => (
                  <Link
                    key={loc.slug}
                    href={loc.routePath}
                    className="group rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
                  >
                    <h3 className="text-[16px] font-extrabold text-navy-900">
                      Waterproofing in {loc.city}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                      Covers {loc.coverageAreas.slice(0, 4).join(", ")}
                      {loc.coverageAreas.length > 4 ? ` and ${loc.coverageAreas.length - 4} more` : ""}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-electric-600 transition group-hover:text-brand-orange">
                      View page <FiArrowRight />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))}

        <ContactSection defaultLocation="Other Delhi NCR" sourceSlug="locations" />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileCallBar />
    </>
  );
}
