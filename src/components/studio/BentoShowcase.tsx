"use client";

import Link from "next/link";
import { motion } from "framer-motion";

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
  imgWrapClass,
  rootClass = "",
}: {
  item: BentoItem;
  imgWrapClass: string;
  rootClass?: string;
}) {
  const content = (
    <div className="flex h-full flex-col">
      <div className={`relative w-full overflow-hidden bg-[#ECE7DF] ${imgWrapClass}`}>
        <img
          src={item.image}
          alt={item.alt}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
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

  return (
    <motion.div
      initial={{ opacity: 0.94, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={rootClass}
    >
      {item.externalMail ? (
        <a href={item.href} className="group block h-full">
          {content}
        </a>
      ) : (
        <Link href={item.href} className="group block h-full">
          {content}
        </Link>
      )}
    </motion.div>
  );
}

export function BentoShowcase() {
  return (
    <section
      id="makeovers"
      className="scroll-mt-20 bg-white text-[#1B1714] border-t border-[#E5E0D8] pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="px-5 sm:px-6 lg:px-10">
        {/* 5-Column Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-baseline pb-10 sm:pb-14 border-b border-[#E5E0D8]">
          <div className="text-[12px] uppercase tracking-[0.14em] text-[#635A51]">
            Featured Makeovers
          </div>

          <div className="hidden lg:block" aria-hidden="true" />

          <div className="lg:col-span-2">
            <h2 className="font-serif font-light text-[clamp(1.85rem,3.1vw,2.8rem)] leading-[1.06] tracking-[-0.015em] text-[#1B1714] text-balance">
              Tailored digital flagships built for trust and speed.
            </h2>
          </div>

          <div className="flex lg:justify-end">
            <a
              href="mailto:okoli.emeka11@gmail.com?subject=Request%20Custom%20Website%20Preview"
              className="arch-link text-[13px] font-medium text-[#1B1714]"
            >
              <span>Request yours</span>
              <span className="arch-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Exact Bottom-Flush Asymmetric Bento Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch">
          {/* Dominant Left Tall Card: stretches exact pixel height to flush-align with right column */}
          <BentoCard
            item={PRIMARY_DEMO}
            imgWrapClass="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[580px]"
            rootClass="lg:col-span-6 flex flex-col"
          />

          {/* Right Stacked Asymmetric Grid */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 lg:gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6">
              {SECONDARY_DEMOS.map((demo) => (
                <BentoCard
                  key={demo.title}
                  item={demo}
                  imgWrapClass="aspect-[4/3.6]"
                />
              ))}
            </div>

            <BentoCard
              item={WIDE_FEATURE}
              imgWrapClass="aspect-[16/10] lg:h-[310px]"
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
