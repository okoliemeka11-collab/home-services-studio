"use client";

import Link from "next/link";
import {
  DualArrowLink,
  ParallaxFrame,
  SplitLineReveal,
} from "@/components/motion/MotionPrimitives";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

interface BentoItem {
  title: string;
  meta: string;
  href?: string;
  ctaLabel: string;
  image: string;
  alt: string;
  requestTrade?: string;
}

const PRIMARY_DEMO: BentoItem = {
  title: "Red River Plumbing & Drain",
  meta: "Plumbing · Austin, TX",
  href: "/preview/demo-plumbing",
  ctaLabel: "Live Preview →",
  image: "/previews/demo-plumbing-hero.jpg",
  alt: "Red River Plumbing & Drain modern kitchen and copper plumbing preview",
};

const SECONDARY_DEMOS: BentoItem[] = [
  {
    title: "Front Range Roofing & Exterior",
    meta: "Roofing · Denver, CO",
    href: "/preview/demo-roofing",
    ctaLabel: "Live Preview →",
    image: "/previews/demo-roofing-hero.jpg",
    alt: "Front Range Roofing & Exterior architectural shingle home preview",
  },
  {
    title: "Summit Air & Heating",
    meta: "HVAC · Phoenix, AZ",
    href: "/preview/demo-hvac",
    ctaLabel: "Live Preview →",
    image: "/previews/demo-hvac-hero.jpg",
    alt: "Summit Air & Heating modern minimalist thermostat and living space preview",
  },
];

const WIDE_FEATURE: BentoItem = {
  title: "Stone & Cedar Outdoor Living",
  meta: "Landscaping · Bespoke Build on Request",
  ctaLabel: "Request Custom Preview →",
  image: "/studio/bento-landscaping.jpg",
  alt: "Architectural cedar pergola and limestone backyard sanctuary at dusk",
  requestTrade: "Landscaping",
};

function BentoCard({
  item,
  aspectClass,
  rootClass = "",
}: {
  item: BentoItem;
  aspectClass: string;
  rootClass?: string;
}) {
  const inner = (
    <div className="relative h-full w-full overflow-hidden">
      <ParallaxFrame
        src={item.image}
        alt={item.alt}
        aspectClass={aspectClass}
        hoverZoom
        priority
      />
      {/* Editorial bottom gradient scrim with crisp white metadata inside the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#16120F]/92 via-[#16120F]/45 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-2 text-white">
        <div className="min-w-0">
          <p className="font-serif font-light text-[22px] sm:text-[26px] leading-[1.08] tracking-[-0.01em] text-white group-hover:text-[#F0C8A8] transition-colors">
            {item.title}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.09em] text-white/80">
            {item.meta}
          </p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#F0C8A8] shrink-0 group-hover:translate-x-1 transition-transform">
          {item.ctaLabel}
        </span>
      </div>
    </div>
  );

  if (item.requestTrade) {
    return (
      <button
        type="button"
        onClick={() =>
          openPreviewRequestModal({
            trade: item.requestTrade,
            subject: `Custom ${item.requestTrade} Website Preview`,
          })
        }
        className={`project-card group block w-full text-left cursor-pointer border-0 p-0 bg-transparent ${rootClass}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link
      href={item.href ?? "/"}
      className={`project-card group block ${rootClass}`}
    >
      {inner}
    </Link>
  );
}

/**
 * M9 — Giant uppercase FEATURED / MAKEOVERS split-line reveal
 * M10 — Continuous GSAP ScrollTrigger parallax on EVERY card image (eager loaded)
 * M13 — Flush bottom asymmetric mosaic with interior editorial scrim captions
 */
export function BentoShowcase() {
  return (
    <section
      id="makeovers"
      className="scroll-mt-28 relative z-10 bg-white text-[#1B1714] pt-10 pb-20 sm:pb-28 lg:pb-32"
    >
      <div className="px-5 sm:px-6 lg:px-10">
        {/* Giant Uppercase Header Row matching Studio DADO */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-black/15">
          <SplitLineReveal
            as="h2"
            lines={["Featured", "Makeovers"]}
            className="font-serif font-light uppercase text-[clamp(2.6rem,5.4vw,5.2rem)] leading-[0.9] tracking-[-0.02em] text-[#1B1714]"
          />

          <DualArrowLink
            onClick={() =>
              openPreviewRequestModal({
                subject: "Request Custom Website Preview",
              })
            }
            label="Request yours"
            className="text-[13px] text-[#1B1714] self-start sm:self-end"
          />
        </div>

        {/* Flush Bottom Asymmetric Bento Mosaic */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <BentoCard
            item={PRIMARY_DEMO}
            aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[620px]"
            rootClass="lg:col-span-6"
          />

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SECONDARY_DEMOS.map((demo) => (
                <BentoCard
                  key={demo.title}
                  item={demo}
                  aspectClass="aspect-[4/3.6]"
                />
              ))}
            </div>

            <BentoCard
              item={WIDE_FEATURE}
              aspectClass="aspect-[16/10] lg:flex-1 lg:min-h-[296px]"
              rootClass="lg:flex-1"
            />
          </div>
        </div>

        <p className="mt-10 text-[12px] text-[#635A51] max-w-2xl leading-relaxed">
          Every real client website is designed independently around your trade,
          verified Google reviews, and service area—never recycled templates.
        </p>
      </div>
    </section>
  );
}
