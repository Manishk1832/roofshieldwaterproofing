"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";

const CASES = [
  {
    id: "terrace",
    label: "Terrace",
    title: "Terrace waterproofing",
    location: "Terrace leakage case",
    beforeImage: "/images/site/before-terrace.jpg",
    afterImage: "/images/site/roof-terrace.jpg",
    before: "Ponding water, cracked joints and damp ceilings below.",
    after: "Elastomeric system, sealed drains, 48-hour ponding test passed.",
  },
  {
    id: "wall",
    label: "Wall Seepage",
    title: "Wall & facade treatment",
    location: "Wall seepage case",
    beforeImage: "/images/site/before-wall.jpg",
    afterImage: "/images/site/facade.jpg",
    before: "Damp patches, peeling paint and salt deposits on walls.",
    after: "Crack injection, breathable exterior protection, clean finish.",
  },
  {
    id: "basement",
    label: "Basement",
    title: "Basement waterproofing",
    location: "Basement seepage case",
    beforeImage: "/images/site/before-basement.jpg",
    afterImage: "/images/site/basement.jpg",
    before: "Groundwater seeping through walls and floor joints.",
    after: "Injection grouting + crystalline coating, dry parking bays.",
  },
] as const;

/** Draggable before/after comparison, placed after the Trust section. */
export default function BeforeAfter() {
  const [active, setActive] = useState<(typeof CASES)[number]>(CASES[0]);
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, percent)));
  };

  return (
    <section id="before-after" className="section-pad bg-mist">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-electric-700">
              <span className="h-px w-8 bg-brand-orange" /> Before &amp; after
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[44px]">
              Drag to see the <span className="text-brand-orange">difference</span>
            </h2>
            <p className="mt-4 text-pretty text-[15.5px] leading-relaxed text-slate-600 sm:text-base">
              Slide the handle to compare a real leakage problem with the clean, finished result after treatment.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CASES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActive(item);
                  setPosition(50);
                }}
                className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
                  active.id === item.id
                    ? "bg-navy-900 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={frameRef}
          role="slider"
          aria-label={`Before and after comparison: ${active.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") setPosition((v) => Math.max(4, v - 4));
            if (event.key === "ArrowRight") setPosition((v) => Math.min(96, v + 4));
          }}
          onPointerDown={(event) => {
            dragging.current = true;
            (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
            update(event.clientX);
          }}
          onPointerMove={(event) => {
            if (dragging.current) update(event.clientX);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onPointerCancel={() => {
            dragging.current = false;
          }}
          className="relative mt-10 aspect-[16/10] cursor-ew-resize touch-none select-none overflow-hidden rounded-[2rem] border border-slate-200 bg-navy-950 shadow-[0_32px_64px_-32px_rgba(4,16,31,0.5)] outline-none focus-visible:ring-2 focus-visible:ring-brand-orange sm:aspect-[21/10]"
        >
          {/* After (base layer) */}
          <Image
            src={active.afterImage}
            alt={`${active.title} after RoofShield treatment`}
            fill
            sizes="100vw"
            className="pointer-events-none object-cover"
            draggable={false}
          />
          {/* Before (clipped layer) */}
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <Image
              src={active.beforeImage}
              alt={`${active.title} before treatment`}
              fill
              sizes="100vw"
              className="pointer-events-none object-cover"
              draggable={false}
            />
          </div>

          <span className="absolute left-5 top-5 rounded-full bg-navy-950/85 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
            Before
          </span>
          <span className="absolute right-5 top-5 rounded-full bg-brand-orange px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
            After
          </span>

          {/* Handle */}
          <div className="absolute inset-y-0" style={{ left: `${position}%` }}>
            <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_16px_rgba(0,0,0,0.55)]" />
            <div className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy-900 shadow-[0_12px_28px_-8px_rgba(4,16,31,0.6)]">
              <FiChevronsLeft className="-mr-2.5" />
              <FiChevronsRight className="-ml-2.5" />
            </div>
          </div>

          {/* Caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent p-5 pt-16 sm:p-7 sm:pt-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-electric-300">{active.location}</p>
            <h3 className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">{active.title}</h3>
            <div className="mt-3 grid max-w-3xl gap-2 text-[13.5px] leading-relaxed text-slate-200 sm:grid-cols-2">
              <p><span className="font-bold text-white">Before:</span> {active.before}</p>
              <p><span className="font-bold text-brand-orange">After:</span> {active.after}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
