"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * B4–B7 — Block Renovation Hero:
 * Full-bleed Denver Craftsman roof photo, continuous 1px #E8C0B0 outer vertical rails
 * intersecting a top horizontal inset rule, GSAP scrub parallax, giant uppercase display H1.
 */
export function RoofingHero() {
  const heroRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = heroRef.current;
    const img = imgRef.current;
    if (!hero || !img) return;

    img.muted = true;
    img.play().catch(() => {});

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: 0, scale: 1.0 },
        {
          yPercent: 14,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden bg-[#1D1B1A] border-b border-[#E8C0B0] px-4 sm:px-9"
    >
      {/* Full-Bleed Golden-Hour Aerial Drone Roof VIDEO with GSAP Scrub Parallax */}
      <video
        ref={imgRef}
        src="/videos/roofing-hero.mp4"
        poster="/previews/roofing/hero-denver-home.jpg"
        aria-label="Smooth aerial drone view gliding over pitched residential suburban rooftops at golden hour"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="js-block-hero-bg js-video-slot absolute inset-0 h-full w-full object-cover object-center will-change-transform contrast-[1.08] brightness-[0.92]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(16,14,12,0.82) 0%, rgba(16,14,12,0.58) 56%, rgba(16,14,12,0.28) 100%)",
        }}
      />

      {/* B5 — Continuous Vertical Rail Frame + Top Inset Horizontal Rule */}
      <div className="relative z-10 mx-auto max-w-[1360px] border-x border-[#E8C0B0] min-h-[600px] lg:min-h-[720px] flex flex-col justify-between">
        {/* Top horizontal inset hairline rule */}
        <div className="pt-7 sm:pt-9">
          <div className="w-full border-t border-[#E8C0B0]" />
        </div>

        <div className="px-4 sm:px-8 lg:px-12 py-20 lg:py-28 max-w-[780px]">
          <h1 className="font-span font-normal uppercase text-white text-[clamp(2.8rem,6.8vw,6.25rem)] leading-[1.03] tracking-[-0.04em]">
            Roofs built for Colorado
          </h1>
          <p className="mt-6 font-quilt font-light text-white/95 text-[clamp(1.2rem,1.9vw,1.55rem)] leading-[1.35] max-w-[640px]">
            Photo-documented 24-hour storm inspections, honest repair-first
            advice, and Class-4 hail roofs installed by GAF Certified Denver
            crews.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-lg bg-[#E05D38] text-white px-7 py-4 text-[16px] font-medium hover:bg-[#C84B28] transition-colors duration-150"
            >
              Schedule Free Inspection
            </a>
            <a
              href="tel:+13035550148"
              className="inline-flex items-center justify-center rounded-lg bg-black/35 backdrop-blur-xs border border-white/75 text-white px-6 py-4 text-[15px] font-medium hover:bg-black/50 transition-colors duration-150"
            >
              Call (303) 555-0148
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
