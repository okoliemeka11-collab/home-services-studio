"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export function FieldwardFeatureDuo() {

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Card: Squaremates Mirror (Preview-First Desktop Browser Showcase) */}
        <article className="relative flex min-h-[540px] sm:min-h-[610px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#E4E2DC] bg-[#F7F6F2] p-7 sm:p-10">
          <div className="relative z-10 max-w-[440px]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525866]">
              Preview-First Redesign
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0E1116]">
              Inspect your new site before you pay a dime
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

          {/* Geometric sans background wordmark cleanly above desktop browser preview */}
          <div className="relative mt-6 flex flex-1 flex-col items-center justify-end pt-12 sm:pt-16 pb-4">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-1 sm:top-0 left-1/2 -translate-x-1/2 whitespace-nowrap font-sans font-bold text-[68px] sm:text-[98px] lg:text-[106px] leading-none tracking-[-0.045em] text-[#2546F0]/14"
            >
              Fieldward
            </span>

            <div className="relative z-10 w-full max-w-[500px]">
              <Link
                href="/preview/demo-plumbing"
                aria-label="Preview Red River Plumbing desktop site"
                className="block w-full overflow-hidden rounded-[18px] border border-[#0E1116]/12 bg-white shadow-[0_28px_60px_rgba(14,17,22,0.16)] transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Minimal browser chrome bar */}
                <div className="flex items-center gap-2 border-b border-[#E4E2DC] bg-[#F7F6F2] px-3.5 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D9D6CE]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D9D6CE]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D9D6CE]" />
                  <span className="ml-2 inline-flex items-center rounded-md bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#525866] border border-[#E4E2DC]/80">
                    redriverplumbing.com
                  </span>
                </div>
                <img
                  src="/fieldward/demos/plumbing-desktop.jpg"
                  alt="Live desktop screenshot of the Red River Plumbing website built by Fieldward"
                  loading="eager"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </Link>

              {/* Single clean floating promise pill */}
              <div className="absolute -bottom-4 right-3 sm:right-5 inline-flex items-center gap-2.5 rounded-full border border-[#E4E2DC] bg-white px-4 py-2.5 shadow-[0_12px_28px_rgba(14,17,22,0.14)]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1116] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.06em] text-[#C8F31D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8F31D]" />
                  48 HRS
                </span>
                <span className="text-[12.5px] font-semibold text-[#0E1116] whitespace-nowrap">
                  $0 before approval
                </span>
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
