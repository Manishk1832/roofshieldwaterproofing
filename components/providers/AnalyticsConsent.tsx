"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const consentKey = "roofshield_analytics_consent";

function sendEvent(type: string, path: string) {
  const query = new URLSearchParams(window.location.search);
  void fetch("/api/analytics", {
    method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
    body: JSON.stringify({ consent: true, type, path, source: query.get("utm_source"), medium: query.get("utm_medium"), campaign: query.get("utm_campaign") }),
  }).catch(() => undefined);
}

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    setChoice(window.localStorage.getItem(consentKey));
    const onChoice = () => setChoice(window.localStorage.getItem(consentKey));
    window.addEventListener("roofshield-consent-change", onChoice);
    return () => window.removeEventListener("roofshield-consent-change", onChoice);
  }, []);

  useEffect(() => {
    if (choice !== "accepted" || !pathname || pathname.startsWith("/admin")) return;
    sendEvent("page_view", pathname);
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a,button") : null;
      if (!target) return;
      const href = target instanceof HTMLAnchorElement ? target.href : "";
      const type = href.startsWith("tel:") ? "phone_click" : href.includes("wa.me") ? "whatsapp_click" : target.hasAttribute("data-analytics") ? "cta_click" : null;
      if (type) sendEvent(type, pathname);
    };
    const onForm = () => sendEvent("form_start", pathname);
    document.addEventListener("click", onClick);
    const forms = Array.from(document.querySelectorAll("form"));
    forms.forEach((form) => form.addEventListener("focusin", onForm, { once: true }));
    return () => { document.removeEventListener("click", onClick); forms.forEach((form) => form.removeEventListener("focusin", onForm)); };
  }, [choice, pathname]);

  if (pathname?.startsWith("/admin")) return null;
  function choose(value: "accepted" | "declined") {
    window.localStorage.setItem(consentKey, value);
    setChoice(value);
    window.dispatchEvent(new Event("roofshield-consent-change"));
  }

  if (choice !== null && !showSettings) return <button onClick={() => setShowSettings(true)} className="fixed bottom-3 left-3 z-[90] rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow" aria-label="Open analytics privacy settings">Privacy settings</button>;
  return <aside className="fixed inset-x-4 bottom-4 z-[100] mx-auto flex max-w-3xl flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-xl sm:flex-row sm:items-center sm:justify-between" aria-label="Analytics consent">
    <p className="text-sm leading-relaxed text-slate-700">RoofShield uses optional first-party analytics to understand site visits. It does not use fingerprinting or collect form contents. You can decline and still use the website.</p>
    <div className="flex shrink-0 gap-2">{choice === "accepted" && <button onClick={() => { void fetch("/api/analytics", { method: "DELETE" }); window.localStorage.removeItem(consentKey); choose("declined"); setShowSettings(false); }} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold">Delete my analytics</button>}<button onClick={() => { choose("declined"); setShowSettings(false); }} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold">Decline</button><button onClick={() => { choose("accepted"); setShowSettings(false); }} className="rounded-md bg-[#12345B] px-3 py-2 text-sm font-semibold text-white">Allow analytics</button></div>
  </aside>;
}
