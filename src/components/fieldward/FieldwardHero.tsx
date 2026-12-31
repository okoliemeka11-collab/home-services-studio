"use client";

import { useEffect, useRef } from "react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

const MARQUEE_ITEMS = [
  "RED RIVER PLUMBING",
  "SUMMIT AIR & HEATING",
  "FRONT RANGE ROOFING",
  "48-HOUR LAUNCH",
  "1-TAP CALL BAR",
  "FOUNDING RATE FROM $450",
  "100% DOMAIN CONTROL",
];

export function FieldwardHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] h-[780px] sm:h-[880px] lg:h-[900px] w-full flex-col justify-between overflow-hidden bg-[#0E1116]"
    >
      {/* VIDEO_SLOT_1: Full-bleed edge-to-edge drone flyover over US homes */}
      <video
        ref={videoRef}
        src="/videos/roofing-hero.mp4"
        poster="/previews/demo-roofing-hero.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Rich layered scrim matching Square's legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0E1116]/65 via-[#0E1116]/45 to-[#0E1116]/80"
      />

      {/* Top spacer for fixed 72px header */}
      <div className="h-[72px] shrink-0" aria-hidden="true" />

      {/* Centered Display H1 + Dual Pill CTAs (100% Square hero geometry) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center px-5 text-center sm:px-8">
        <h1 className="text-[40px] sm:text-[62px] lg:text-[78px] font-semibold leading-[1.03] tracking-[-0.038em] text-white drop-shadow-[0_4px_24px_rgba(14,17,22,0.45)]">
          Local crew to market leader.
          <br />
          Make it big on your block.
        </h1>

        <p className="mt-5 max-w-[620px] text-[16px] sm:text-[19px] font-medium leading-[1.45] text-white/90 drop-shadow-[0_2px_12px_rgba(14,17,22,0.45)]">
          Fast mobile websites for US plumbers, roofers, and HVAC crews.
          Preview yours free in 48 hours.
        </p>

        <div className="mt-7 flex w-full max-w-[440px] flex-col items-center justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-3.5">
          <button
            type="button"
            onClick={() => openPreviewRequestModal()}
            className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center rounded-full bg-white px-8 text-[15px] font-semibold text-[#2546F0] shadow-[0_8px_24px_rgba(14,17,22,0.22)] transition-transform hover:scale-[1.02] hover:bg-[#F7F6F2] cursor-pointer"
          >
            Get Free Preview
          </button>
          <a
            href="#live-demos"
            className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center rounded-full bg-[#2546F0] px-8 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(37,70,240,0.35)] transition-all hover:scale-[1.02] hover:bg-[#1B35C9]"
          >
            See Live Demos
          </a>
        </div>
      </div>

      {/* M2: Continuous bottom monochrome trust marquee */}
      <div className="relative z-10 w-full overflow-hidden border-t border-white/15 bg-[#0E1116]/30 py-5 backdrop-blur-[2px]">
        <div className="span-marquee-track items-center gap-12 pr-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="whitespace-nowrap font-mono text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] text-white/85"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
