"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone } from "lucide-react";

/**
 * Q2 — Full-bleed Quilt-style editorial hero with bottom-left darkening scrim,
 *      serif headline, concise subhead, and dual rounded-full pill CTAs.
 */
export function PlumbingHero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = heroRef.current;
    const bg = bgRef.current;
    if (!hero || !bg) return;

    bg.muted = true;
    bg.play().catch(() => {});

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { yPercent: 0, scale: 1.0 },
        {
          yPercent: 14,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative w-full min-h-[700px] lg:h-[90vh] max-h-[860px] pt-[152px] sm:pt-[160px] overflow-hidden bg-[#1D1B18] flex items-end"
    >
      {/* Full-bleed architectural hero VIDEO with subtle parallax & warm editorial grading */}
      <video
        ref={bgRef}
        src="/videos/plumbing-hero.mp4"
        poster="/previews/plumbing/hero-austin.jpg"
        aria-label="Crystal-clear water flowing smoothly from a modern fixture"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="js-quilt-hero-bg js-video-slot absolute inset-0 h-full w-full object-cover object-center will-change-transform sepia-[0.12] contrast-[1.06] brightness-[0.88]"
      />

      {/* Focused bottom-left darkening gradient for effortless white serif legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(20deg, rgba(11,13,14,0.78) 0%, rgba(11,13,14,0.42) 48%, rgba(11,13,14,0.12) 100%)",
        }}
      />

      <div className="relative z-10 w-full mx-auto max-w-[1088px] px-5 sm:px-6 pb-14 sm:pb-20 lg:pb-24">
        <div className="max-w-[640px]">
          <h1 className="font-quilt font-normal text-white text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.025em]">
            The smartest way to protect your Austin home&apos;s water
          </h1>
          <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.55] text-white/90 max-w-[520px]">
            Licensed master plumbers delivering 60-minute emergency dispatch,
            tankless water heaters, and zero-dig slab leak detection—priced
            flat upfront before we turn a wrench.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-white text-[#0B0D0E] px-7 py-3.5 text-[15px] font-medium min-w-[205px] hover:bg-[#D8D8D8] transition-colors duration-300"
            >
              Book 60-Min Dispatch
            </a>
            <a
              href="tel:+15125550194"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/80 bg-white/10 backdrop-blur-xs text-white px-7 py-3.5 text-[15px] font-medium min-w-[205px] hover:bg-white/20 transition-colors duration-300"
            >
              <Phone className="h-4 w-4" />
              (512) 555-0194
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
