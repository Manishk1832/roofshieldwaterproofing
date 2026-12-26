"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { registerGSAP } from "@/lib/gsap";
import { FiArrowRight, FiChevronDown, FiPhoneCall, FiShield } from "react-icons/fi";
import { HERO_DATA, COMPANY_INFO } from "@/lib/datas";

interface HeroVideoProps {
  customHeadline?: string;
  customSubheadline?: string;
  customCta?: string;
  sourceSlug?: string;
}

export default function HeroVideo({
  customHeadline,
  customSubheadline,
  customCta,
}: HeroVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stage1Ref = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const stage3Ref = useRef<HTMLDivElement>(null);

  const [videoError, setVideoError] = useState(false);
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false);
  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(1);

  useEffect(() => {
    // Check reduced motion or small mobile screens
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobileDevice = window.innerWidth < 768;

    if (prefersReducedMotion || isMobileDevice) {
      const timer = setTimeout(() => setIsMobileOrReduced(true), 0);
      return () => clearTimeout(timer);
    }

    const { gsap, ScrollTrigger } = registerGSAP();
    const video = videoRef.current;
    const container = containerRef.current;

    if (!container || !video) return;

    let targetTime = 0;
    let rafId: number | null = null;
    let lastSeekTimestamp = 0;
    const SEEK_INTERVAL_MS = 60; // 60ms throttle prevents hardware decoder queue overload

    // Smooth seek loop using rAF with hardware fastSeek and interval throttling
    const smoothSeek = () => {
      const now = performance.now();
      if (
        video &&
        !video.seeking &&
        now - lastSeekTimestamp > SEEK_INTERVAL_MS &&
        Math.abs(video.currentTime - targetTime) > 0.08
      ) {
        lastSeekTimestamp = now;
        const v = video as HTMLVideoElement & { fastSeek?: (time: number) => void };
        if (typeof v.fastSeek === "function") {
          v.fastSeek(targetTime);
        } else {
          video.currentTime = targetTime;
        }
      }
      rafId = requestAnimationFrame(smoothSeek);
    };

    const ctx = gsap.context(() => {
      rafId = requestAnimationFrame(smoothSeek);

      // Pinned scrub timeline initialized immediately to prevent layout shift
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "+=1400",
        pin: true,
        scrub: 0.3,
        onUpdate: (self) => {
          const progress = self.progress;
          const dur = (video && video.duration && !isNaN(video.duration)) ? video.duration : 10;
          targetTime = progress * dur;

          // Sync narrative stages with progress thresholds
          if (progress < 0.33) {
            setActiveStage(1);
          } else if (progress < 0.66) {
            setActiveStage(2);
          } else {
            setActiveStage(3);
          }
        },
      });

      // Stage 1 -> Fade out
      gsap.to(stage1Ref.current, {
        opacity: 0,
        y: -30,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=450",
          scrub: true,
        },
      });

      // Stage 2 -> Fade in then out
      gsap.fromTo(
        stage2Ref.current,
        { opacity: 0, y: 35, display: "none" },
        {
          opacity: 1,
          y: 0,
          display: "block",
          ease: "power2.out",
          scrollTrigger: {
            trigger: container,
            start: "+=450",
            end: "+=700",
            scrub: true,
          },
        }
      );
      gsap.to(stage2Ref.current, {
        opacity: 0,
        y: -30,
        ease: "power2.in",
        scrollTrigger: {
          trigger: container,
          start: "+=750",
          end: "+=1000",
          scrub: true,
        },
      });

      // Stage 3 -> Fade in
      gsap.fromTo(
        stage3Ref.current,
        { opacity: 0, y: 35, display: "none" },
        {
          opacity: 1,
          y: 0,
          display: "block",
          ease: "power2.out",
          scrollTrigger: {
            trigger: container,
            start: "+=1000",
            end: "+=1350",
            scrub: true,
          },
        }
      );

      // Refresh ScrollTrigger when metadata is ready without recreating timeline
      const handleLoadedMetadata = () => {
        ScrollTrigger.refresh();
      };
      video.addEventListener("loadedmetadata", handleLoadedMetadata);

      return () => {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      };
    }, container);

    return () => {
      ctx.revert();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobileOrReduced]);

  const handleVideoError = () => {
    setVideoError(true);
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-navy-950 text-white"
    >
      {/* Background Video with Scrubbing */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
        {!videoError ? (
          <video
            ref={videoRef}
            src={HERO_DATA.videoSrc}
            poster={HERO_DATA.posterSrc}
            playsInline
            muted
            preload="metadata"
            autoPlay={isMobileOrReduced}
            loop={isMobileOrReduced}
            onError={handleVideoError}
            className="w-full h-full object-cover brightness-[0.72] contrast-[1.08] transition-opacity duration-1000"
          />
        ) : (
          <div className="relative w-full h-full">
            <Image
              src={HERO_DATA.posterSrc}
              alt="RoofShield Waterproofing Hero Fallback"
              fill
              priority
              className="object-cover brightness-75"
            />
          </div>
        )}

        {/* Cinematic Vignette & Ambient Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,12,24,0.7)_100%)]" />
      </div>

      {/* Progress Stage Tracker (Desktop) */}
      {!isMobileOrReduced && (
        <div className="absolute top-28 right-8 z-30 hidden lg:flex flex-col gap-3 glass-panel px-4 py-3 rounded-xl border border-electric-400/20">
          <span className="text-[10px] tracking-widest text-electric-300 font-semibold uppercase">
            Cinematic Timeline
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeStage === 1
                  ? "bg-brand-orange scale-125"
                  : "bg-slate-500/50"
              }`}
            />
            <span
              className={`text-xs ${
                activeStage === 1 ? "text-white font-medium" : "text-slate-400"
              }`}
            >
              {HERO_DATA.stage1.number} {HERO_DATA.stage1.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeStage === 2
                  ? "bg-electric-400 scale-125"
                  : "bg-slate-500/50"
              }`}
            />
            <span
              className={`text-xs ${
                activeStage === 2 ? "text-white font-medium" : "text-slate-400"
              }`}
            >
              {HERO_DATA.stage2.number} {HERO_DATA.stage2.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeStage === 3
                  ? "bg-emerald-400 scale-125"
                  : "bg-slate-500/50"
              }`}
            />
            <span
              className={`text-xs ${
                activeStage === 3 ? "text-white font-medium" : "text-slate-400"
              }`}
            >
              {HERO_DATA.stage3.number} {HERO_DATA.stage3.title}
            </span>
          </div>
        </div>
      )}

      {/* Hero Content Stages Container */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        {/* STAGE 1: Main Brand & The Problem */}
        <div
          ref={stage1Ref}
          className="max-w-3xl space-y-6 pt-16 transition-opacity duration-300"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-electric-500/15 border border-electric-400/30 text-electric-300 text-xs md:text-sm font-semibold tracking-wide backdrop-blur-md">
            <FiShield className="text-brand-orange text-sm" />
            <span>{HERO_DATA.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
            {customHeadline ? (
              customHeadline
            ) : (
              <>
                {HERO_DATA.defaultHeadlinePart1}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                  {HERO_DATA.defaultHeadlinePart2}
                </span>
              </>
            )}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
            {customSubheadline || HERO_DATA.defaultSubheadline}
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-base shadow-xl shadow-brand-orange/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center"
            >
              <span>{customCta || HERO_DATA.primaryCta}</span>
              <FiArrowRight className="text-lg" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 text-slate-200 border border-slate-700/80 hover:border-electric-400/50 backdrop-blur-md font-semibold text-base transition-all duration-300 text-center"
            >
              <span>{HERO_DATA.secondaryCta}</span>
            </a>

            <a
              href={COMPANY_INFO.phoneTel}
              className="inline-flex items-center justify-center gap-2 px-4 py-4 rounded-xl text-electric-400 hover:text-white hover:bg-slate-800/40 text-sm font-medium transition-colors"
            >
              <FiPhoneCall className="text-brand-orange text-sm" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>

          <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{HERO_DATA.trustTag}</span>
          </div>
        </div>

        {/* STAGE 2: The Solution (Appears on scroll scrubbing) */}
        {!isMobileOrReduced && (
          <div
            ref={stage2Ref}
            className="hidden absolute max-w-3xl space-y-6 pt-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-electric-500/20 border border-electric-400/40 text-electric-300 text-sm font-semibold tracking-wide">
              <span>{HERO_DATA.stage2.label}</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
              {HERO_DATA.stage2.headline}
              <span className="text-gradient-electric">{HERO_DATA.stage2.headlineHighlight}</span>
            </h2>

            <p className="text-xl text-slate-200 leading-relaxed max-w-2xl">
              {HERO_DATA.stage2.description}
            </p>

            <div className="flex items-center gap-6 pt-2">
              {HERO_DATA.stage2.stats.map((stat) => (
                <div key={stat.title} className="glass-panel px-4 py-3 rounded-lg border border-slate-700">
                  <p className="text-electric-400 font-bold text-lg">{stat.title}</p>
                  <p className="text-xs text-slate-300">{stat.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STAGE 3: The Result */}
        {!isMobileOrReduced && (
          <div
            ref={stage3Ref}
            className="hidden absolute max-w-3xl space-y-6 pt-16"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-sm font-semibold tracking-wide">
              <span>{HERO_DATA.stage3.label}</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
              {HERO_DATA.stage3.headline}
              <span className="text-emerald-400">{HERO_DATA.stage3.headlineHighlight}</span>
            </h2>

            <p className="text-xl text-slate-200 leading-relaxed max-w-2xl">
              {HERO_DATA.stage3.description}
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-base shadow-xl shadow-brand-orange/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>{HERO_DATA.stage3.cta}</span>
                <FiArrowRight className="text-lg" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 pointer-events-none text-slate-300">
        <span className="text-[11px] uppercase tracking-widest font-semibold drop-shadow-sm">
          {HERO_DATA.scrollPrompt}
        </span>
        <FiChevronDown className="text-sm animate-bounce text-electric-400 drop-shadow-sm" />
      </div>

      {/* Smooth light transition to subsequent section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent z-20 pointer-events-none" />
    </section>
  );
}
