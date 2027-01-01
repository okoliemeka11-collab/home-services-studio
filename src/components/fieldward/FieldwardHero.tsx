"use client";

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
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] h-[780px] sm:h-[860px] lg:h-[900px] w-full flex-col justify-between overflow-hidden bg-[#0E1116]"
    >
      {/* Full-bleed luminous real editorial architectural hero photo */}
      <img
        src="/fieldward/fw-hero-editorial.jpg"
        alt="Modern American home exterior glowing at golden hour"
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Refined optical radial + edge scrim: keeps warm sky & craft vibrant while preserving crisp white legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,17,22,0.52)_0%,rgba(14,17,22,0.24)_56%,rgba(14,17,22,0.62)_100%)]"
      />

      {/* Top spacer for fixed 72px header */}
      <div className="h-[72px] shrink-0" aria-hidden="true" />

      {/* Optically centered headline, instant clarity subline, and single-primary CTA hierarchy */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-8 text-center sm:px-8">
        <div className="mx-auto flex w-full max-w-[980px] flex-col items-center">
          <h1 className="max-w-[920px] text-[42px] sm:text-[64px] lg:text-[82px] font-semibold leading-[1.03] tracking-[-0.035em] text-white drop-shadow-[0_4px_24px_rgba(14,17,22,0.38)]">
            Websites that win
            <br />
            more local calls.
          </h1>

          <p className="mt-5 max-w-[620px] text-[16px] sm:text-[19px] font-medium leading-[1.5] text-white/95 drop-shadow-[0_2px_12px_rgba(14,17,22,0.38)]">
            Built for US plumbers, HVAC, and roofers.
            <span className="block sm:inline">
              {" "}
              Free live preview in 48 hours · Plans from $450 · Zero calls.
            </span>
          </p>

          <div className="mt-8 flex w-full max-w-[300px] flex-col items-center justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-3.5">
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center rounded-full bg-[#2546F0] px-8 text-[15px] font-semibold text-white shadow-[0_10px_28px_rgba(37,70,240,0.42)] transition-all hover:scale-[1.02] hover:bg-[#1B35C9] cursor-pointer"
            >
              Get Free Preview
            </button>
            <a
              href="#live-demos"
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center rounded-full border border-white/45 bg-white/10 px-8 text-[15px] font-semibold text-white backdrop-blur-md transition-all hover:border-white/75 hover:bg-white/20"
            >
              See Live Demos
            </a>
          </div>
        </div>
      </div>

      {/* Continuous bottom monochrome trust marquee */}
      <div className="relative z-10 w-full overflow-hidden border-t border-white/15 bg-[#0E1116]/35 py-5 backdrop-blur-[3px]">
        <div className="span-marquee-track items-center gap-12 pr-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="whitespace-nowrap font-mono text-[12px] sm:text-[13px] font-semibold tracking-[0.14em] text-white/90"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
