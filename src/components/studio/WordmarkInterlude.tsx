"use client";

import {
  DualArrowLink,
  ParallaxFrame,
  SplitLineReveal,
} from "@/components/motion/MotionPrimitives";
import { EmekaMonogram } from "@/components/studio/ArchitecturalHeader";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

/**
 * M15 — Monumental edge-to-edge "EMEKA · EO · OKOLI" serif wordmark interlude
 * M16 — B&W portrait craft split with continuous GSAP parallax + balanced partnership column
 */
export function WordmarkInterlude() {
  return (
    <section
      id="studio-note"
      className="scroll-mt-28 relative z-10 bg-white text-[#1B1714] pt-20 sm:pt-28 pb-16 sm:pb-24 lg:pb-24"
    >
      <div className="px-5 sm:px-6 lg:px-10">
        {/* M15 — Monumental Wordmark Banner with centered architectural anchor */}
        <div className="flex items-center justify-between gap-4 pb-8 sm:pb-10">
          <SplitLineReveal
            as="div"
            lines={["Emeka"]}
            className="font-serif font-light uppercase leading-[0.82] tracking-[-0.025em] text-[clamp(2.8rem,11.8vw,11.2rem)] text-[#1B1714]"
          />
          <div className="hidden lg:flex flex-col items-center gap-2.5 text-[#635A51] shrink-0 px-2">
            <EmekaMonogram className="w-7 h-7 text-[#1B1714]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] whitespace-nowrap">
              Async Studio · US Trades
            </span>
          </div>
          <SplitLineReveal
            as="div"
            lines={["Okoli"]}
            delay={0.08}
            className="font-serif font-light uppercase leading-[0.82] tracking-[-0.025em] text-[clamp(2.8rem,11.8vw,11.2rem)] text-[#1B1714]"
          />
        </div>

        {/* Full-Width 1px Rule */}
        <div className="border-b border-black/10 mb-14 lg:mb-16" />

        {/* M16 — B&W Portrait + Balanced Studio Partnership Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-stretch">
          <div className="lg:col-span-4">
            <ParallaxFrame
              src="/studio/editorial-craft-detail.jpg"
              alt="Architectural stone and brass craftsmanship detail in black and white"
              aspectClass="aspect-[3/4]"
              imgClassName="grayscale contrast-[1.06]"
              priority
            />
          </div>

          <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

          <div className="lg:col-span-6 lg:pt-2 flex flex-col justify-between gap-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#635A51]">
                Studio
              </p>
              <p className="mt-5 text-[18px] sm:text-[22px] leading-[1.45] font-normal text-[#1B1714] max-w-2xl">
                Working with us is a direct, fast creative partnership. You never
                get handed off to a junior account manager—every design, photo,
                and mobile optimization is built specifically to help your crew
                win higher-value local jobs.
              </p>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#635A51] max-w-xl">
                Whether you run two trucks or twenty, we keep the process simple:
                see your live preview first, approve tweaks over email, and launch
                on your own domain in 48 hours.
              </p>

              <div className="mt-10">
                <DualArrowLink
                  onClick={() =>
                    openPreviewRequestModal({
                      subject: "Start My Website Preview",
                    })
                  }
                  label="Request your free preview"
                  className="font-serif text-[26px] sm:text-[32px] font-light text-[#1B1714]"
                />
              </div>
            </div>

            {/* Grounding bottom architectural specs strip aligned with B&W frame */}
            <div className="border-t border-black/15 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13px]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B86B35]">
                  Direct Principal
                </p>
                <p className="mt-1 text-[#1B1714] font-medium">
                  Zero junior handoffs or sales calls
                </p>
                <p className="mt-0.5 text-[#635A51] text-[12px]">
                  Every build reviewed directly by Emeka Okoli
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B86B35]">
                  48-Hour Launch
                </p>
                <p className="mt-1 text-[#1B1714] font-medium">
                  Live on your domain in days
                </p>
                <p className="mt-0.5 text-[#635A51] text-[12px]">
                  Two simple DNS records — 100% yours forever
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
