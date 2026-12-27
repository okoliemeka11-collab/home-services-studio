"use client";

import Link from "next/link";
import {
  DualArrowLink,
  ParallaxFrame,
  SplitLineReveal,
} from "@/components/motion/MotionPrimitives";

interface BentoItem {
  title: string;
  meta: string;
  href: string;
  image: string;
  alt: string;
  externalMail?: boolean;
  stackedCaption?: boolean;
}

const PRIMARY_DEMO: BentoItem = {
  title: "Red River Plumbing & Drain",
  meta: "Plumbing · Austin, TX",
  href: "/preview/demo-plumbing",
  image: "/previews/demo-plumbing-hero.jpg",
  alt: "Red River Plumbing & Drain modern kitchen and copper plumbing preview",
};

const SECONDARY_DEMOS: BentoItem[] = [
  {
    title: "Front Range Roofing & Exterior",
    meta: "Roofing · Denver, CO",
    href: "/preview/demo-roofing",
    image: "/previews/demo-roofing-hero.jpg",
    alt: "Front Range Roofing & Exterior architectural shingle home preview",
    stackedCaption: true,
  },
  {
    title: "Summit Air & Heating",
    meta: "HVAC · Phoenix, AZ",
    href: "/preview/demo-hvac",
    image: "/previews/demo-hvac-hero.jpg",
    alt: "Summit Air & Heating modern minimalist thermostat and living space preview",
    stackedCaption: true,
  },
];

const WIDE_FEATURE: BentoItem = {
  title: "Stone & Cedar Outdoor Living",
  meta: "Landscaping · Custom Preview on Request",
  href: "mailto:okoli.emeka11@gmail.com?subject=Custom%20Landscaping%20Website%20Preview",
  image: "/studio/bento-landscaping.jpg",
  alt: "Architectural cedar pergola and limestone backyard sanctuary at dusk",
  externalMail: true,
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
    <div className="flex h-full flex-col">
      <ParallaxFrame
        src={item.image}
        alt={item.alt}
        aspectClass={aspectClass}
        hoverZoom
      />
      {item.stackedCaption ? (
        <div className="mt-3 text-[13px] leading-snug">
          <p className="font-medium text-[#1B1714] group-hover:text-[#B86B35] transition-colors">
            {item.title}
          </p>
          <p className="mt-0.5 text-[#635A51] text-[12px]">{item.meta}</p>
        </div>
      ) : (
        <div className="mt-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-0.5 text-[13px] leading-snug">
          <span className="font-medium text-[#1B1714] group-hover:text-[#B86B35] transition-colors">
            {item.title}
          </span>
          <span className="text-[#635A51] text-[12px]">{item.meta}</span>
        </div>
      )}
    </div>
  );

  return item.externalMail ? (
    <a href={item.href} className={`project-card group block ${rootClass}`}>
      {inner}
    </a>
  ) : (
    <Link href={item.href} className={`project-card group block ${rootClass}`}>
      {inner}
    </Link>
  );
}

/**
 * M9 — Giant uppercase FEATURED / MAKEOVERS split-line reveal
 * M10 — Continuous GSAP ScrollTrigger parallax on EVERY card image
 * M13 — Weighted 1s hover zoom on staggered flush asymmetric mosaic
 */
export function BentoShowcase() {
  return (
    <section
      id="makeovers"
      className="scroll-mt-20 relative z-10 bg-white text-[#1B1714] pt-10 pb-20 sm:pb-28 lg:pb-32"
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
            href="mailto:okoli.emeka11@gmail.com?subject=Request%20Custom%20Website%20Preview"
            label="Request yours"
            className="text-[13px] text-[#1B1714] self-start sm:self-end"
          />
        </div>

        {/* Flush Bottom Asymmetric Bento Mosaic */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch">
          <BentoCard
            item={PRIMARY_DEMO}
            aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[580px]"
            rootClass="lg:col-span-6 flex flex-col"
          />

          <div className="lg:col-span-6 flex flex-col justify-between gap-8 lg:gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6">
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
              aspectClass="aspect-[16/10] lg:h-[310px]"
            />
          </div>
        </div>

        <p className="mt-12 text-[12px] text-[#635A51] max-w-2xl leading-relaxed">
          Every real client website is designed independently around your trade,
          verified Google reviews, and service area—never recycled templates.
        </p>
      </div>
    </section>
  );
}
