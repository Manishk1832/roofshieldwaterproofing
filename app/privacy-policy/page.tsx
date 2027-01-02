import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY_INFO } from "@/lib/datas";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RoofShield Waterproofing Solutions collects, uses and protects the information you share through our website, enquiry form and warranty verification.",
  alternates: { canonical: "/privacy-policy" },
};

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Information we collect",
    body: [
      "When you send an enquiry through this website, we collect the details you provide: your name, phone number, email address (if given), property type, the service you need, your location and a description of the problem.",
      "When you verify a warranty certificate on our homepage, we use the certificate number and phone number you enter only to check and display that certificate.",
      "When you contact us by phone, WhatsApp or email, we keep the details of that conversation so we can respond and follow up on your work.",
      "Like most websites, we may collect basic technical information such as your browser type, device and the pages you visit, through cookies and analytics tools, only after you accept our cookie notice.",
    ],
  },
  {
    title: "2. How we use your information",
    body: [
      "To respond to your enquiry, schedule a free inspection and prepare a quotation.",
      "To carry out the waterproofing work you approve, issue your warranty certificate and provide after-service support.",
      "To contact you about your enquiry, appointment or ongoing work by phone, WhatsApp, SMS or email.",
      "To improve our website and services using aggregated, non-identifying usage information.",
      "We do not sell your personal information to anyone.",
    ],
  },
  {
    title: "3. Sharing your information",
    body: [
      "We share your details only where needed to serve you — for example with our own inspection and application team members assigned to your job.",
      "We may share information if required by law, a court order or a government authority.",
      "Links on this website to other websites (such as Google, Facebook, Instagram and YouTube) are governed by those websites' own privacy policies.",
    ],
  },
  {
    title: "4. Cookies and analytics",
    body: [
      "This website uses cookies to remember your preferences and, with your consent, to measure how visitors use the site so we can improve it. You can accept or decline analytics cookies through the notice shown on the site, and you can delete cookies at any time from your browser settings.",
    ],
  },
  {
    title: "5. How long we keep your information",
    body: [
      "Enquiry details are kept for as long as needed to respond to you and maintain our business records. Warranty certificate records are kept for the duration of the warranty and a reasonable period after it, so your certificate can be verified and honoured.",
    ],
  },
  {
    title: "6. Your choices and rights",
    body: [
      "You may ask us at any time to show you the personal information we hold about you, correct it, or delete it where we are not required to keep it for warranty or legal reasons.",
      "You may ask us to stop contacting you for follow-ups or offers at any time, and we will respect that request.",
      "To make any of these requests, contact us using the details below.",
    ],
  },
  {
    title: "7. Security",
    body: [
      "We take reasonable technical and organisational steps to protect your information against unauthorised access, loss or misuse. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "8. Changes to this policy",
    body: [
      "We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-navy-950 pb-16 pt-[120px] md:pt-[156px] 2xl:pt-[168px]">
          <div className="site-container">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-300">
              <span className="h-px w-8 bg-brand-orange" /> Privacy policy
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Your information stays with us — and only for your work
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-300">
              This policy explains what {COMPANY_INFO.fullName} collects through this website, why,
              and the choices you have. Last updated: January 2027.
            </p>
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="site-container">
            <div className="mx-auto max-w-3xl">
              {SECTIONS.map((section) => (
                <div key={section.title} className="mb-10">
                  <h2 className="text-xl font-extrabold tracking-tight text-navy-900 sm:text-2xl">
                    {section.title}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}

              <div className="rounded-3xl border border-slate-200 bg-mist p-7">
                <h2 className="text-xl font-extrabold tracking-tight text-navy-900">9. Contact us</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
                  For any question about this Privacy Policy or your personal information, contact{" "}
                  {COMPANY_INFO.fullName}:
                </p>
                <ul className="mt-4 space-y-2 text-[15px] font-medium text-slate-700">
                  <li>
                    Phone:{" "}
                    <a href={COMPANY_INFO.phoneTel} className="font-bold text-electric-600 hover:text-brand-orange">
                      {COMPANY_INFO.phone}
                    </a>
                  </li>
                  <li>
                    Email:{" "}
                    <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold text-electric-600 hover:text-brand-orange">
                      {COMPANY_INFO.email}
                    </a>
                  </li>
                  <li>Service area: {COMPANY_INFO.address}</li>
                  <li>
                    Or use our{" "}
                    <Link href="/contact-us" className="font-bold text-electric-600 hover:text-brand-orange">
                      Contact Us page
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
