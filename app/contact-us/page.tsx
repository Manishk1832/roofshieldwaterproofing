import type { Metadata } from "next";
import Link from "next/link";
import { FiClock, FiMail, FiMapPin, FiPhoneCall, FiStar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/ContactSection";
import { COMPANY_INFO } from "@/lib/datas";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact RoofShield Waterproofing Solutions for a free waterproofing inspection in Noida, Ghaziabad, Greater Noida, Delhi and Gurugram. Call or WhatsApp +91 8799761140, open daily 7 AM – 11 PM.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  const cards = [
    {
      label: "Call us",
      value: COMPANY_INFO.phone,
      sub: "Free inspection booking",
      href: COMPANY_INFO.phoneTel,
      Icon: FiPhoneCall,
    },
    {
      label: "WhatsApp",
      value: "Chat on WhatsApp",
      sub: "Send photos of the leakage",
      href: COMPANY_INFO.whatsappUrl,
      Icon: FaWhatsapp,
    },
    {
      label: "Email",
      value: COMPANY_INFO.email,
      sub: "We reply during working hours",
      href: `mailto:${COMPANY_INFO.email}`,
      Icon: FiMail,
    },
    {
      label: "Working hours",
      value: "7:00 AM – 11:00 PM",
      sub: "Open daily, all seven days",
      href: COMPANY_INFO.phoneTel,
      Icon: FiClock,
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-950 pb-16 pt-[120px] md:pt-[156px] 2xl:pt-[168px]">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> Contact us
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Book your free waterproofing inspection
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-300">
              Tell us where the leakage or seepage is. We will inspect, find the source and give you a
              written quotation — no obligation. Serving {COMPANY_INFO.primaryServiceAreas}.
            </p>
          </div>
        </section>

        <section className="bg-mist pb-12 pt-20 lg:pb-14 lg:pt-24">
          <div className="site-container">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cards.map(({ label, value, sub, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,16,31,0.35)]"
                >
                  <Icon className="text-2xl text-brand-orange" />
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">{label}</p>
                  <p className="mt-1.5 break-words text-[17px] font-extrabold text-navy-900">{value}</p>
                  <p className="mt-1 text-[13.5px] text-slate-500">{sub}</p>
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-3xl border border-slate-200 bg-white p-6">
              <FiMapPin className="shrink-0 text-2xl text-brand-orange" />
              <p className="min-w-0 flex-1 text-[15px] font-medium text-slate-700">
                <span className="font-extrabold text-navy-900">Service area:</span> {COMPANY_INFO.address} —{" "}
                {COMPANY_INFO.primaryServiceAreas}
              </p>
              <Link
                href="/locations"
                className="rounded-full border border-slate-300 px-5 py-2.5 text-[13.5px] font-bold text-navy-900 transition hover:border-brand-orange hover:text-brand-orange"
              >
                All service areas
              </Link>
              <a
                href={COMPANY_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-navy-800"
              >
                <FiStar className="text-brand-orange" /> Google reviews
              </a>
            </div>
          </div>
        </section>

        {/* Tighter top/bottom margin than the homepage contact section,
            so the form sits evenly below the contact cards. */}
        <div className="[&>section]:py-12 lg:[&>section]:py-16">
          <ContactSection sourceSlug="contact-us" customHeadline="Send your enquiry" />
        </div>
      </main>
      <Footer />
    </>
  );
}
