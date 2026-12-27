"use client";

import {
  DualArrowLink,
  ParallaxFrame,
  SplitLineReveal,
} from "@/components/motion/MotionPrimitives";

/**
 * M15 — Monumental edge-to-edge "EMEKA / OKOLI" serif wordmark interlude
 * M16 — B&W portrait craft split with continuous GSAP parallax + partnership copy
 */
export function WordmarkInterlude() {
  return (
    <section
      id="studio-note"
      className="relative z-10 bg-white text-[#1B1714] pt-20 sm:pt-28 pb-24 sm:pb-32 lg:pb-40"
    >
      <div className="px-5 sm:px-6 lg:px-10">
        {/* M15 — Monumental Wordmark Banner */}
        <div className="flex items-baseline justify-between gap-4 pb-8 sm:pb-10">
          <SplitLineReveal
            as="div"
            lines={["Emeka"]}
            className="font-serif font-light uppercase leading-[0.82] tracking-[-0.025em] text-[clamp(2.8rem,12.5vw,12rem)] text-[#1B1714]"
          />
          <SplitLineReveal
            as="div"
            lines={["Okoli"]}
            delay={0.08}
            className="font-serif font-light uppercase leading-[0.82] tracking-[-0.025em] text-[clamp(2.8rem,12.5vw,12rem)] text-[#1B1714]"
          />
        </div>

        {/* Full-Width 1px Rule */}
        <div className="border-b border-black/10 mb-14 lg:mb-20" />

        {/* M16 — B&W Portrait + Studio Partnership Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          <div className="lg:col-span-4">
            <ParallaxFrame
              src="/studio/editorial-craft-detail.jpg"
              alt="Architectural stone and brass craftsmanship detail in black and white"
              aspectClass="aspect-[3/4]"
              imgClassName="grayscale contrast-[1.06]"
            />
          </div>

          <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

          <div className="lg:col-span-6 lg:pt-2">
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
                href="mailto:okoli.emeka11@gmail.com?subject=Start%20My%20Website%20Preview"
                label="Request your free preview"
                className="font-serif text-[26px] sm:text-[32px] font-light text-[#1B1714]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
