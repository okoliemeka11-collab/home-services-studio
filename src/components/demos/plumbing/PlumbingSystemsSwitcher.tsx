"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SYSTEMS = [
  {
    id: "emergency",
    label: "Emergency Dispatch",
    src: "/previews/demo-plumbing-hero.jpg",
    thumb: "/previews/demo-plumbing-hero.jpg",
    caption:
      "60-minute dispatch across Greater Austin. Fully stocked trucks for burst pipes, shutoff valves, and urgent leaks—with upfront flat-rate pricing before work begins.",
  },
  {
    id: "tankless",
    label: "Tankless Heaters",
    src: "/previews/plumbing/tab-tankless.jpg",
    thumb: "/previews/plumbing/tab-tankless.jpg",
    caption:
      "Endless hot water engineered neatly on your wall. Authorized Rinnai, Navien, and Rheem installs featuring clean copper manifolds and brass isolation valves.",
  },
  {
    id: "drains",
    label: "Hydro-Jet Drains",
    src: "/previews/plumbing/tab-drain-bath.jpg",
    thumb: "/previews/plumbing/tab-drain-bath.jpg",
    caption:
      "Crystal-clear flow restored without chemical damage. Fiber-optic camera inspections and hydro-jetting clear root intrusions cleanly on the first visit.",
  },
  {
    id: "slab",
    label: "Slab Leak Care",
    src: "/previews/plumbing/tab-slab-home.jpg",
    thumb: "/previews/plumbing/tab-slab-home.jpg",
    caption:
      "Non-invasive acoustic and thermal diagnostics built for Central Texas clay soils—pinpointing sub-slab leaks precisely without tearing up your floors.",
  },
];

/**
 * Q3 — GSAP scroll-parallax 16:9 breakout showcase frame
 * Q4 — 4-part bottom-center overlaid 56x56 thumbnail switcher with synced caption
 */
export function PlumbingSystemsSwitcher() {
  const [activeIdx, setActiveIdx] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const frame = frameRef.current;
    const parallax = parallaxRef.current;
    if (!frame || !parallax) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallax,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, frame);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onSelectSystem = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      if (typeof detail === "number" && detail >= 0 && detail < SYSTEMS.length) {
        setActiveIdx(detail);
      }
    };
    window.addEventListener("plumbing:select-system", onSelectSystem);
    return () => window.removeEventListener("plumbing:select-system", onSelectSystem);
  }, []);

  const current = SYSTEMS[activeIdx];

  return (
    <section id="systems" className="scroll-mt-24 bg-white py-20 sm:py-28">
      {/* Centered Intro Band */}
      <div className="mx-auto max-w-[1088px] px-5 sm:px-6 text-center mb-12 sm:mb-14">
        <h2 className="font-quilt font-normal text-[#0B0D0E] text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.12] tracking-[-0.02em] max-w-[680px] mx-auto">
          Whole-home plumbing care that keeps Austin running smoothly
        </h2>
        <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.55] text-[#5A5F62] max-w-[600px] mx-auto">
          Explore the four core systems our licensed master technicians service,
          upgrade, and warranty every single day.
        </p>
      </div>

      {/* 1280px Breakout 16:9 Carousel with 4 Overlaid Thumbnails */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div
          ref={frameRef}
          className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#EAE5DD]"
        >
          <div
            ref={parallaxRef}
            className="js-quilt-parallax absolute -inset-[6%] h-[112%] w-[112%] will-change-transform"
          >
            {SYSTEMS.map((sys, idx) => (
              <img
                key={sys.id}
                src={sys.src}
                alt={sys.label}
                loading="eager"
                decoding="sync"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                  idx === activeIdx ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
                }`}
              />
            ))}
          </div>

          {/* Subtle bottom fade behind thumbnail pills */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent"
          />

          {/* 4 Overlaid 56x56 Thumbnail Tab Buttons */}
          <div
            role="tablist"
            aria-label="Core plumbing systems"
            className="absolute bottom-4 sm:bottom-6 inset-x-0 flex items-center justify-center gap-2 sm:gap-2.5 px-4"
          >
            {SYSTEMS.map((sys, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={sys.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-label={sys.label}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-lg transition-all duration-300 cursor-pointer shrink-0 ${
                    isSelected
                      ? "ring-2 ring-white scale-105 opacity-100 shadow-lg"
                      : "opacity-65 hover:opacity-100 ring-1 ring-white/30"
                  }`}
                >
                  <img
                    src={sys.thumb}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Synced Caption */}
        <div className="mt-6 text-center max-w-[62ch] mx-auto min-h-[72px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#144F54] mb-1.5 font-semibold">
            {current.label}
          </p>
          <p
            key={current.id}
            className="text-[14px] sm:text-[15px] leading-[1.55] text-[#5A5F62] transition-opacity duration-300"
          >
            {current.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
