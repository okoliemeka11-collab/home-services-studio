"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone } from "lucide-react";

/**
 * Q11 — Zero-gap 50/50 Rich Split Box (GSAP parallax photo left + looping copper kinetic typography right)
 * Q12 — Centered overline + serif H2 + dual pill CTA band
 * Q13–Q16 — Zero-gap 3x2 Checkerboard Benefits Bento over #FAF6F0 cream 1280px backdrop
 */
export function PlumbingRichSplitAndBento() {
  const splitRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrap = splitRef.current;
    const img = photoRef.current;
    if (!wrap || !img) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white">
      {/* Q11 — Zero-Gap 50/50 Edge-to-Edge Rich Split Box */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-4">
        <div
          ref={splitRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-3xl"
        >
          <div className="relative aspect-[4/3] md:aspect-square overflow-hidden bg-[#EAE5DD]">
            <img
              ref={photoRef}
              src="/previews/plumbing/craft-manifold.jpg"
              alt="Freshly sweated copper plumbing manifold and pressure gauge"
              className="js-quilt-parallax absolute -top-[8%] left-0 h-[116%] w-full object-cover will-change-transform"
            />
          </div>

          <div className="min-h-[280px] md:min-h-0 md:aspect-square bg-[#C94828] text-white flex flex-col justify-between p-8 sm:p-12 overflow-hidden">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/95 font-semibold">
              The Red River Standard
            </p>

            <div className="my-8 md:my-0 h-[1.28em] overflow-hidden font-quilt text-[clamp(1.75rem,3.6vw,3.65rem)] leading-[1.28] tracking-[-0.025em]">
              <div className="kinetic-word-track">
                <div className="h-[1.28em] flex items-center whitespace-nowrap">
                  60-min dispatch.
                </div>
                <div className="h-[1.28em] flex items-center whitespace-nowrap">
                  Upfront flat rate.
                </div>
                <div className="h-[1.28em] flex items-center whitespace-nowrap">
                  Zero mess left.
                </div>
                <div className="h-[1.28em] flex items-center whitespace-nowrap">
                  Master licensed.
                </div>
                <div
                  aria-hidden="true"
                  className="h-[1.28em] flex items-center whitespace-nowrap"
                >
                  60-min dispatch.
                </div>
              </div>
            </div>

            <p className="text-[14px] sm:text-[15px] text-white/95 max-w-[34ch]">
              Background-checked Austin employees—never mystery subcontractors
              or surprise hourly overtime billing.
            </p>
          </div>
        </div>
      </section>

      {/* Q12 — Centered Overline + Dual Pill Section */}
      <section className="mx-auto max-w-[1088px] px-5 sm:px-6 py-20 sm:py-28 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#0B0D0E]/65">
          Dispatch &amp; Care
        </p>
        <h2 className="mt-4 font-quilt font-normal text-[#0B0D0E] text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.12] tracking-[-0.02em] max-w-[660px] mx-auto">
          Same-day service without the stress or guesswork
        </h2>
        <p className="mt-4 text-[16px] leading-[1.6] text-[#5A5F62] max-w-[540px] mx-auto">
          You approve the exact written flat price before any work starts, and
          we wear boot covers with fresh drop cloths on every single call.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-full bg-[#0B0D0E] text-white px-7 py-3.5 text-[14px] font-medium min-w-[200px] hover:bg-[#2B2E30] transition-colors"
          >
            Book Online Now
          </a>
          <a
            href="tel:+15125550194"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B0D0E] text-[#0B0D0E] px-7 py-3.5 text-[14px] font-medium min-w-[200px] hover:bg-black/5 transition-colors"
          >
            <Phone className="h-4 w-4" />
            (512) 555-0194
          </a>
        </div>
      </section>

      {/* Q13–Q16 — Strict Alternating 3x2 Checkerboard Benefits Bento (#guarantee) */}
      <section
        id="guarantee"
        className="scroll-mt-28 mx-auto max-w-[1280px] px-4 sm:px-6 pb-8"
      >
        <div className="bg-[#FAF6F0] rounded-3xl py-12 sm:py-16 px-4 sm:px-8">
          <div className="mx-auto max-w-[1088px] mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#144F54]">
                Why Red River
              </p>
              <h3 className="mt-2 font-quilt text-[clamp(1.85rem,2.8vw,2.6rem)] leading-[1.1] tracking-[-0.02em] text-[#0B0D0E]">
                One crew, total peace of mind.
              </h3>
            </div>
            <p className="text-[14px] sm:text-[15px] text-[#5A5F62] max-w-[34ch]">
              Written flat-rate pricing, licensed Austin master plumbers, and
              spotless floors backed by our 2-year guarantee.
            </p>
          </div>

          {/* Strict Checkerboard: Solid <-> Photo both horizontally, vertically, and stacked on mobile */}
          <div className="mx-auto max-w-[1088px] grid grid-cols-1 md:grid-cols-3 gap-0 overflow-hidden rounded-2xl">
            {/* Tile 1: Solid Cyan #8CE7F5 */}
            <div className="min-h-[210px] md:min-h-0 md:aspect-square bg-[#8CE7F5] text-[#0B0D0E] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#0B0D0E]/75">
                  Emergency Ready
                </p>
                <p className="mt-2 font-quilt text-[clamp(2.2rem,3vw,2.9rem)] leading-[1.02] tracking-[-0.02em]">
                  Under 60 Min
                </p>
              </div>
              <p className="mt-6 md:mt-0 font-quilt text-[18px] sm:text-[21px] leading-[1.25]">
                Fast Austin arrival windows with live text updates on the way.
              </p>
            </div>

            {/* Tile 2: 1:1 Photo */}
            <div className="aspect-[4/3] md:aspect-square overflow-hidden bg-[#EAE5DD]">
              <img
                src="/previews/plumbing/craft-manifold.jpg"
                alt="Copper manifold craftsmanship"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Tile 3: Solid Terracotta #E05A3A */}
            <div className="min-h-[210px] md:min-h-0 md:aspect-square bg-[#E05A3A] text-[#0B0D0E] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#0B0D0E]/80">
                  Industry-Leading
                </p>
                <p className="mt-2 font-quilt text-[clamp(2.2rem,3vw,2.9rem)] leading-[1.02] tracking-[-0.02em]">
                  2-Year Warranty
                </p>
              </div>
              <p className="mt-6 md:mt-0 font-quilt text-[18px] sm:text-[21px] leading-[1.25]">
                Written parts &amp; labor guarantee on every repair and install.
              </p>
            </div>

            {/* Tile 4: 1:1 Photo */}
            <div className="aspect-[4/3] md:aspect-square overflow-hidden bg-[#EAE5DD]">
              <img
                src="/previews/plumbing/tab-tankless.jpg"
                alt="Wall-hung tankless water heater system"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Tile 5: Solid Black #0B0D0E Contrast Stat Tile (Q15 center bottom) */}
            <div className="min-h-[210px] md:min-h-0 md:aspect-square bg-[#0B0D0E] text-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#FF7B5E]">
                  Google Rating
                </p>
                <p className="mt-2 font-quilt text-[clamp(3.2rem,4.6vw,4.6rem)] leading-none tracking-[-0.03em] tabular-nums">
                  4.9★
                </p>
              </div>
              <p className="mt-6 md:mt-0 font-quilt text-[18px] sm:text-[21px] leading-[1.25] text-white/95">
                312+ verified five-star reviews from Austin homeowners.
              </p>
            </div>

            {/* Tile 6: 1:1 Photo */}
            <div className="aspect-[4/3] md:aspect-square overflow-hidden bg-[#EAE5DD]">
              <img
                src="/previews/plumbing/tab-drain-bath.jpg"
                alt="Modern luxury soaking tub plumbing"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
