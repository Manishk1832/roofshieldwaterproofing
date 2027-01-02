import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhoneCall, FiStar } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import {
  COMPANY_INFO,
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICE_LINKS,
  NAV_LOCATIONS,
} from "@/lib/datas";

/** RoofShield footer, designed from scratch to match the new header. */
export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="site-container pb-10 pt-16">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label="RoofShield home">
              <span className="relative block h-12 w-10">
                <Image src="/images/roofshield-logo.png" alt="RoofShield logo" fill className="object-contain" />
              </span>
              <span className="leading-none">
                <span className="block text-[21px] font-extrabold tracking-tight text-white">
                  ROOF<span className="text-electric-400">SHIELD</span>
                </span>
                <span className="mt-1 block text-[9.5px] font-bold uppercase tracking-[0.22em] text-slate-400">
                  Waterproofing Solutions
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-slate-400">
              <strong className="text-slate-200">{COMPANY_INFO.tagline}</strong> Inspection-led roof, terrace,
              wall, basement and industrial waterproofing across Delhi NCR.
            </p>
            <a
              href="/contact-us"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-[13.5px] font-bold text-white transition hover:bg-brand-orange-hover"
            >
              Book a free inspection <FiArrowUpRight />
            </a>
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { label: "RoofShield on Facebook", href: COMPANY_INFO.facebookUrl, Icon: FaFacebookF },
                { label: "RoofShield on Instagram", href: COMPANY_INFO.instagramUrl, Icon: FaInstagram },
                { label: "RoofShield on YouTube", href: COMPANY_INFO.youtubeUrl, Icon: FaYoutube },
                { label: "Chat on WhatsApp", href: COMPANY_INFO.whatsappUrl, Icon: FaWhatsapp },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[15px] text-slate-200 transition hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] font-medium">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="transition hover:text-white">{link.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] font-medium">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="transition hover:text-white">{link.name}</a>
                </li>
              ))}
              {NAV_LOCATIONS.map((loc) => (
                <li key={loc.name}>
                  <Link href={loc.href} className="transition hover:text-white">Waterproofing in {loc.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/locations" className="font-bold text-electric-400 transition hover:text-white">All service areas</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-[14px] font-medium">
              <li>
                <a href={COMPANY_INFO.phoneTel} className="flex items-center gap-3 transition hover:text-white">
                  <FiPhoneCall className="shrink-0 text-brand-orange" /> {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-white">
                  <FaWhatsapp className="shrink-0 text-emerald-400" /> Chat on WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-3 transition hover:text-white">
                  <FiMail className="shrink-0 text-electric-400" /> {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 shrink-0 text-electric-400" /> {COMPANY_INFO.address}
              </li>
              <li className="flex items-center gap-3">
                <FiClock className="shrink-0 text-electric-400" /> {COMPANY_INFO.operatingHours}
              </li>
              <li>
                <a
                  href={COMPANY_INFO.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[13px] font-bold text-white transition hover:border-brand-orange hover:text-brand-orange"
                >
                  <FiStar className="text-brand-orange" /> View Google Business Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-[12.5px] leading-relaxed text-slate-500 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2027 {COMPANY_INFO.legalName}. All rights reserved.</p>
          <p className="max-w-2xl">{COMPANY_INFO.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
