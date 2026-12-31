"use client";

import Link from "next/link";
import { Play, Star } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export function FieldwardFeatureDuo() {

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Card: Squaremates Mirror (Preview-First Redesign + Oversized Cobalt Wordmark) */}
        <article className="relative flex min-h-[540px] sm:min-h-[610px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#E4E2DC] bg-[#F7F6F2] p-7 sm:p-10">
          <div className="relative z-10 max-w-[440px]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525866]">
              Preview-First Redesign
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0E1116]">
              Websites built only for the calls you want
            </h2>
            <div className="mt-5 flex flex-wrap items-center gap-6 text-[14.5px] font-semibold">
              <button
                type="button"
                onClick={() => openPreviewRequestModal()}
                className="underline underline-offset-4 text-[#0E1116] hover:text-[#2546F0] transition-colors cursor-pointer min-h-[44px] inline-flex items-center"
              >
                Get Free Preview
              </button>
              <a
                href="#how-it-works"
                className="underline underline-offset-4 text-[#525866] hover:text-[#0E1116] transition-colors min-h-[44px] inline-flex items-center"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Giant sweeping Cobalt wordmark layered behind collage cards */}
          <div className="relative mt-10 flex min-h-[260px] items-end justify-center pt-6">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif italic font-semibold text-[96px] sm:text-[138px] leading-none tracking-[-0.05em] text-[#2546F0]/90"
            >
              Fieldward
            </span>

            <div className="relative z-10 flex w-full max-w-[520px] items-end justify-center gap-3 sm:gap-4">
              {/* Floating Stat Card Left */}
              <div className="hidden sm:block w-[158px] -translate-y-6 rounded-[16px] border border-[#E4E2DC] bg-white p-4 shadow-[0_18px_40px_rgba(14,17,22,0.12)]">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#525866]">
                  Mobile Load Lift
                </p>
                <p className="mt-1.5 text-[28px] font-bold tracking-[-0.03em] text-[#2546F0]">
                  +8.4%
                </p>
                <p className="mt-1 text-[11px] leading-[1.4] text-[#525866]">
                  per 0.1s faster load on phone traffic
                </p>
              </div>

              {/* Center Live Mobile Demo Screenshot Frame */}
              <Link
                href="/preview/demo-plumbing"
                aria-label="Preview Red River Plumbing mobile site"
                className="block w-[152px] sm:w-[166px] shrink-0 overflow-hidden rounded-[26px] border-[5px] border-[#0E1116] bg-[#0E1116] p-1 shadow-[0_24px_48px_rgba(14,17,22,0.24)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="overflow-hidden rounded-[20px] bg-white">
                  <img
                    src="/fieldward/demos/plumbing-mobile.jpg"
                    alt="Live mobile screenshot of the Red River Plumbing website built by Fieldward"
                    loading="eager"
                    className="h-[268px] sm:h-[296px] w-full object-cover object-top"
                  />
                </div>
              </Link>

              {/* Right Live Preview Badge Card */}
              <div className="w-[162px] sm:w-[172px] -translate-y-3 rounded-[16px] border border-[#E4E2DC] bg-white p-4 shadow-[0_18px_40px_rgba(14,17,22,0.12)]">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1116] px-2.5 py-1 text-[10px] font-mono font-bold text-[#C8F31D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8F31D]" />
                  PREVIEW LIVE
                </div>
                <p className="mt-3 text-[13px] font-bold text-[#0E1116]">
                  $0 before you approve
                </p>
                <div className="mt-2 flex items-center gap-1 text-[#2546F0]">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                </div>
                <p className="mt-2 text-[11px] text-[#525866]">
                  Test on your own phone first.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Right Card: Square Kiosk Mirror (48-Hour Launch + Device Frame + M3 Live Demo Pill) */}
        <article className="relative flex min-h-[540px] sm:min-h-[610px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#E4E2DC] bg-[#F7F6F2] p-7 sm:p-10">
          <div className="relative z-10 max-w-[440px]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525866]">
              48-Hour Launch
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0E1116]">
              Faster sites built for urgent homeowner calls
            </h2>
            <div className="mt-5 flex flex-wrap items-center gap-6 text-[14.5px] font-semibold">
              <a
                href="#live-demos"
                className="underline underline-offset-4 text-[#0E1116] hover:text-[#2546F0] transition-colors min-h-[44px] inline-flex items-center"
              >
                See live demos
              </a>
              <a
                href="#pricing"
                className="underline underline-offset-4 text-[#525866] hover:text-[#0E1116] transition-colors min-h-[44px] inline-flex items-center"
              >
                See pricing
              </a>
            </div>
          </div>

          {/* Centered Mobile Device Frame Showcase */}
          <div className="relative mt-8 flex justify-center">
            <div className="relative w-[228px] sm:w-[248px] rounded-[36px] border-[7px] border-[#0E1116] bg-[#0E1116] p-1.5 shadow-[0_32px_64px_rgba(14,17,22,0.24)]">
              <div className="overflow-hidden rounded-[28px] bg-white">
                <img
                  src="/fieldward/demos/hvac-mobile.jpg"
                  alt="Live mobile screenshot of the Summit Air & Heating website built by Fieldward"
                  loading="eager"
                  className="h-[350px] sm:h-[388px] w-full object-cover object-top"
                />
              </div>

              {/* M3 Floating Pill Trigger mirroring "Watch the film" */}
              <Link
                href="/preview/demo-hvac"
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[13px] font-semibold text-[#0E1116] shadow-[0_12px_30px_rgba(14,17,22,0.18)] border border-[#E4E2DC] transition-transform hover:scale-[1.03] hover:text-[#2546F0]"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2546F0] text-white">
                  <Play className="h-3 w-3 fill-current ml-0.5" />
                </span>
                Inspect live demo
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
