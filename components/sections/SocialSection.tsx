import Image from "next/image";
import { FiArrowUpRight, FiMapPin, FiPlay, FiStar } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { COMPANY_INFO } from "@/lib/datas";

const CHANNELS = [
  {
    name: "YouTube",
    handle: "@RoofShieldWaterproofing",
    href: COMPANY_INFO.youtubeUrl,
    icon: FaYoutube,
    color: "bg-red-600",
    stat: "47 videos · 34,261 views",
    action: "Watch latest videos",
    image: "/images/site/roof-terrace.jpg",
    recent: "Site work, leakage repair and waterproofing process videos from real projects.",
  },
  {
    name: "Instagram",
    handle: "@roofshieldwaterproofing",
    href: COMPANY_INFO.instagramUrl,
    icon: FaInstagram,
    color: "bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600",
    stat: "Reels from live sites",
    action: "Watch latest reels",
    image: "/images/site/injection-grouting.jpg",
    recent: "Short reels of terrace, basement and injection grouting work in progress.",
  },
  {
    name: "Facebook",
    handle: "RoofShield Waterproofing",
    href: COMPANY_INFO.facebookUrl,
    icon: FaFacebookF,
    color: "bg-[#1877f2]",
    stat: "Project updates & offers",
    action: "See recent posts",
    image: "/images/site/building.jpg",
    recent: "Completed projects, seasonal offers and waterproofing tips for homeowners.",
  },
  {
    name: "Google Business Profile",
    handle: "Sector 62, Ghaziabad / Noida",
    href: COMPANY_INFO.googleBusinessUrl,
    icon: FiMapPin,
    color: "bg-emerald-600",
    stat: "5.0 ★ · 19 reviews",
    action: "Read reviews & directions",
    image: "/images/site/facade.jpg",
    recent: "Verified customer reviews, photos, hours and directions to reach us.",
  },
] as const;

/** Follow RoofShield: every official profile with logo, stats and latest content link. */
export default function SocialSection() {
  return (
    <section id="follow-us" className="section-pad bg-navy-950">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> Follow RoofShield
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              See our work before you <span className="text-brand-orange">call us</span>
            </h2>
            <p className="mt-4 text-pretty text-[15.5px] leading-relaxed text-slate-300 sm:text-base">
              Real site videos, reels, project posts and verified Google reviews — follow RoofShield
              Waterproofing Solutions on every platform.
            </p>
          </div>
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-[14px] font-bold text-white transition hover:bg-emerald-500"
          >
            <FaWhatsapp className="text-lg" /> Chat on WhatsApp
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CHANNELS.map((channel) => (
            <a
              key={channel.name}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-brand-orange/50 hover:bg-white/10"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={channel.image}
                  alt={`${channel.name} — RoofShield Waterproofing`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 to-transparent" />
                <span className={`absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl text-lg text-white shadow-lg ${channel.color}`}>
                  <channel.icon />
                </span>
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-extrabold text-navy-900">
                  {channel.name === "Google Business Profile" ? <FiStar className="text-brand-orange" /> : <FiPlay className="text-brand-orange" />}
                  {channel.stat}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[16.5px] font-extrabold text-white">{channel.name}</h3>
                <p className="mt-0.5 text-[13px] font-semibold text-electric-300">{channel.handle}</p>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-slate-300">{channel.recent}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-brand-orange">
                  {channel.action} <FiArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
