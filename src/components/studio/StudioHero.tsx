"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const HERO_SLIDES = [
  {
    src: "/studio/hero-architectural-1.jpg",
    alt: "Modern American luxury residence exterior at golden hour with cedar soffits and bronze steel glazing",
    caption: "Architectural Exterior & Craftsmanship",
  },
  {
    src: "/studio/hero-architectural-2.jpg",
    alt: "Bespoke modern kitchen and stone living space with brushed brass fixtures and warm window shadows",
    caption: "Bespoke Interior & Mechanical Precision",
  },
];

const SLIDE_DURATION_MS = 6500;

export function StudioHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#1D1814] text-white flex flex-col justify-between"
    >
      {/* Full-Bleed Immediately Visible Hero Layers (zero blank flash on load) */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === active;
          return (
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1.0 : 1.05,
              }}
              transition={{
                opacity: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 7.0, ease: "easeOut" },
              }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          );
        })}

        {/* Controlled Tonal Scrims: dark top, readable mid band, rich deep bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,12,9,0.68) 0%, rgba(16,12,9,0.44) 36%, rgba(16,12,9,0.52) 60%, rgba(16,12,9,0.82) 100%)",
          }}
        />
      </div>

      {/* Header spacer */}
      <div className="h-24 lg:h-28 shrink-0" aria-hidden="true" />

      {/* Mid-Hero 5-Column Editorial Positioning Row */}
      <div className="relative z-10 px-5 sm:px-6 lg:px-10 my-auto py-10 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <div className="text-[13px] leading-[1.45] text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
            <p className="font-medium">Web design for US</p>
            <p className="text-white/85">home service leaders</p>
          </div>

          <div className="hidden lg:block" aria-hidden="true" />

          <div className="lg:col-span-2">
            <p className="text-[18px] sm:text-[21px] lg:text-[23px] leading-[1.36] font-normal tracking-[-0.01em] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.5)]">
              <span className="inline-block align-baseline font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8C5A8] mr-5 sm:mr-8">
                About
              </span>
              We turn outdated plumber, roofer, and HVAC websites into
              high-trust digital flagships that win the phone call—delivered
              100% over email in days.
            </p>
          </div>

          <div className="flex lg:justify-end">
            <a
              href="#approach"
              className="arch-link text-[13px] font-medium text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]"
            >
              <span>Approach</span>
              <span className="arch-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom-Anchored Monumental Full-Width Display Serif Headline */}
      <div className="relative z-10 px-5 sm:px-6 lg:px-10 pb-6 sm:pb-8 lg:pb-10 pt-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 className="font-serif font-light uppercase text-white tracking-[-0.02em] leading-[0.87] text-[clamp(2.9rem,9.6vw,8.8rem)] select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
            <span className="block">Built to Win</span>
            <span className="block mt-1 lg:pl-[14%]">
              The <em className="italic font-light">Call</em>
            </span>
          </h1>

          {/* Minimal 01 / 02 Slide Progress Bar (outside H1 for clean semantics) */}
          <div className="flex items-center gap-3.5 pb-1 lg:pb-3 shrink-0 font-sans">
            <span className="font-mono text-[11px] tabular-nums tracking-[0.12em] text-white/90">
              0{active + 1} / 0{HERO_SLIDES.length}
            </span>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                  className="relative h-[14px] w-10 flex items-center cursor-pointer group"
                >
                  <span className="block h-[1px] w-full bg-white/35 group-hover:bg-white/70 transition-colors" />
                  {active === idx && (
                    <motion.span
                      key={`bar-${active}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: SLIDE_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="absolute left-0 h-[2px] w-full bg-white"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
