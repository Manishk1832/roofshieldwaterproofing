"use client";

import React, { useState, useEffect, useRef } from "react";
import { registerGSAP } from "@/lib/gsap";
import { validateLeadForm, ValidationErrors, LeadFormData } from "@/lib/validation";
import {
  FiPhoneCall,
  FiMapPin,
  FiClock,
  FiShield,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { CONTACT_SECTION_DATA, COMPANY_INFO } from "@/lib/datas";

interface ContactSectionProps {
  defaultLocation?: string;
  sourceSlug?: string;
  customHeadline?: string;
}

export default function ContactSection({
  defaultLocation = "Noida",
  sourceSlug = "homepage",
  customHeadline,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<LeadFormData>({
    fullName: "",
    phone: "",
    email: "",
    propertyType: "Residential",
    service: "Roof & Terrace Waterproofing",
    location: defaultLocation,
    description: "",
    sourceSlug: sourceSlug,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [leadRefId, setLeadRefId] = useState("");
  const [apiErrorMessage, setApiErrorMessage] = useState("");

  useEffect(() => {
    const { gsap } = registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-content-box", {
        opacity: 0,
        y: 25,
        duration: 0.5,
        ease: "power2.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: section,
          start: "top 90%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-level error on change
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiErrorMessage("");

    const validation = validateLeadForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);

    try {
      // Temporary: send enquiry by EmailJS until the production database is set up.
      // Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and
      // NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in Vercel env vars to enable.
      const emailjsService = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const emailjsTemplate = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const emailjsKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      if (emailjsService && emailjsTemplate && emailjsKey) {
        const mailRes = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailjsService,
            template_id: emailjsTemplate,
            user_id: emailjsKey,
            template_params: {
              from_name: formData.fullName,
              phone: formData.phone,
              reply_to: formData.email,
              property_type: formData.propertyType,
              service: formData.service,
              location: formData.location,
              message: formData.description,
              source: formData.sourceSlug,
            },
          }),
        });
        if (mailRes.ok) {
          setSubmitSuccess(true);
          setLeadRefId("CONFIRMED");
          return;
        }
      }

      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSubmitSuccess(true);
        setLeadRefId(result.leadId || "CONFIRMED");
      } else {
        setApiErrorMessage(
          result.message ||
            `Unable to submit enquiry. Please call us directly at ${COMPANY_INFO.phone}.`
        );
      }
    } catch {
      setApiErrorMessage(
        `Network connection error. Please call ${COMPANY_INFO.phone} or message us on WhatsApp.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 bg-slate-50 border-t border-slate-200/90 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-electric-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="site-container relative z-10">
        <div className="contact-content-box grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Conversion Copy & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold tracking-widest uppercase">
                <FiShield className="text-sm" />
                <span>{CONTACT_SECTION_DATA.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {customHeadline || CONTACT_SECTION_DATA.defaultHeadline}
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                {CONTACT_SECTION_DATA.description}
              </p>
            </div>

            {/* Direct Action Quick Buttons */}
            <div className="space-y-4">
              {/* Phone Direct */}
              <a
                href={COMPANY_INFO.phoneTel}
                className="bg-white p-4 rounded-xl flex items-center justify-between group border border-slate-200 shadow-xs hover:shadow-md hover:border-sky-300 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:scale-105 transition-transform">
                    <FiPhoneCall className="text-lg text-brand-orange" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold block">
                      {CONTACT_SECTION_DATA.phoneLabel}
                    </span>
                    <span className="text-lg font-bold text-slate-900">
                      {COMPANY_INFO.phone}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-sky-600 group-hover:translate-x-1 transition-transform">
                  Call Now →
                </span>
              </a>

              {/* WhatsApp Direct */}
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-4 rounded-xl flex items-center justify-between group border border-slate-200 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                    <FaWhatsapp className="text-xl" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold block">
                      {CONTACT_SECTION_DATA.whatsappLabel}
                    </span>
                    <span className="text-lg font-bold text-slate-900">
                      {COMPANY_INFO.whatsappNumber}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                  Open Chat →
                </span>
              </a>
            </div>

            {/* Service Area Badge List */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <FiMapPin className="text-sky-600 text-sm" />
                <span>{CONTACT_SECTION_DATA.zonesLabel}</span>
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                {CONTACT_SECTION_DATA.zonesDescription}
              </p>
              <div className="pt-1 flex items-center gap-2 text-[11px] text-slate-500">
                <FiClock className="text-brand-orange text-xs" />
                <span>{CONTACT_SECTION_DATA.hoursNotice}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl relative">
              {submitSuccess ? (
                /* Success State */
                <div className="py-12 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mx-auto">
                    <FiCheckCircle className="text-3xl" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-900">
                      {CONTACT_SECTION_DATA.successState.title}
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      {CONTACT_SECTION_DATA.successState.messageIntro}
                    </p>
                    <span className="inline-block px-4 py-1.5 rounded-lg bg-slate-100 font-mono text-sky-800 text-sm font-bold border border-slate-200">
                      {leadRefId}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    A technical lead will call you at{" "}
                    <strong className="text-slate-900">{formData.phone}</strong> within 2 business hours to confirm site timing and address details.
                  </p>

                  <div className="pt-4 flex flex-wrap justify-center gap-4">
                    <button
                      onClick={() => {
                        setSubmitSuccess(false);
                        setFormData({
                          fullName: "",
                          phone: "",
                          email: "",
                          propertyType: "Residential",
                          service: "Roof & Terrace Waterproofing",
                          location: defaultLocation,
                          description: "",
                          sourceSlug: sourceSlug,
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-300 transition-colors shadow-xs"
                    >
                      {CONTACT_SECTION_DATA.successState.anotherEnquiryButton}
                    </button>

                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-colors"
                    >
                      {CONTACT_SECTION_DATA.successState.whatsappButton}
                    </a>
                  </div>
                </div>
              ) : (
                /* Lead Form */
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-bold text-slate-900">
                      {CONTACT_SECTION_DATA.form.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {CONTACT_SECTION_DATA.form.subtitle}
                    </p>
                  </div>

                  {apiErrorMessage && (
                    <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-3">
                      <FiAlertCircle className="text-base shrink-0" />
                      <span>{apiErrorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="fullName"
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Rajesh Sharma"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400 transition-colors ${
                          errors.fullName
                            ? "border-rose-500 focus:ring-rose-500"
                            : "border-slate-300 focus:border-sky-500"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-rose-500 font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="phone"
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400 transition-colors ${
                          errors.phone
                            ? "border-rose-500 focus:ring-rose-500"
                            : "border-slate-300 focus:border-sky-500"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-rose-500 font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Optional email for the enquiry reference and written updates */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-700 block">Email <span className="font-normal text-slate-400">(optional)</span></label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email || ""}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400 transition-colors ${errors.email ? "border-rose-500 focus:ring-rose-500" : "border-slate-300 focus:border-sky-500"}`}
                      />
                      {errors.email && <p className="text-[11px] text-rose-500 font-medium">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {/* Property Type */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="propertyType"
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Property Type
                      </label>
                      <select
                        id="propertyType"
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400"
                      >
                        {CONTACT_SECTION_DATA.form.propertyTypeOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Service Required */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="service"
                        className="text-xs font-semibold text-slate-700 block"
                      >
                        Service Required
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400"
                      >
                        {CONTACT_SECTION_DATA.form.serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Location */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="location"
                      className="text-xs font-semibold text-slate-700 block"
                    >
                      Project Location / City <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400"
                    >
                      {CONTACT_SECTION_DATA.form.locationOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="description"
                      className="text-xs font-semibold text-slate-700 block"
                    >
                      Describe The Problem <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={3}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="e.g. Ceiling leaking in top floor terrace bedroom during monsoon; paint peeling on side wall..."
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-400 transition-colors ${
                        errors.description
                          ? "border-rose-500 focus:ring-rose-500"
                          : "border-slate-300 focus:border-sky-500"
                      }`}
                    />
                    {errors.description && (
                      <p className="text-[11px] text-rose-500 font-medium">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-base shadow-lg shadow-brand-orange/20 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    {submitting ? (
                      <span>{CONTACT_SECTION_DATA.form.submittingText}</span>
                    ) : (
                      <>
                        <FiSend className="text-lg" />
                        <span>{CONTACT_SECTION_DATA.form.submitButtonText}</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-500 text-center">
                    {CONTACT_SECTION_DATA.form.privacyNotice}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
