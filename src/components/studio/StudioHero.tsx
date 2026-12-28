"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  DualArrowLink,
  SplitLineReveal,
} from "@/components/motion/MotionPrimitives";

const HERO_SLIDES = [
  {
    src: "/videos/studio-hero.mp4",
    poster: "/studio/hero-architectural-1.jpg",
    alt: "Modern architectural living space with warm timber and sunlit glass",
    caption: "Architectural Living & Daylight",
  },
  {
    src: "/videos/studio-hero-2.mp4",
    poster: "/studio/hero-architectural-2.jpg",
    alt: "Warm sunlit architectural home interior gliding gently across timber and stone",
    caption: "Bespoke Interior & Materiality",
  },
];

const SLIDE_DURATION_MS = 6500;

/**
 * M2 — Preload 1px hairline draw (origin-left scaleX 0 -> 1)
 * M3 — Staggered split-line reveals post-curtain
 * M4 — Crossfading full-bleed architectural reel with distinct MP4 sources
 * M5 — Continuous GSAP ScrollTrigger hero parallax & receding scale (yPercent: 0->22%, scale: 1.0->1.1)
 */
export function StudioHero() {
  const [active, setActive] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  // Reset full 6.5s slide timer whenever active changes (including manual clicks)
  useEffect(() => {
    const id = setTimeout(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearTimeout(id);
  }, [active]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = heroRef.current;
    const inner = innerRef.current;
    const media = mediaRef.current;
    const line = lineRef.current;
    if (!hero || !inner || !media) return;

    const ctx = gsap.context(() => {
      // M2 — Mid-hero hairline draw right as curtain clears
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            delay: 0.45,
            ease: "power3.out",
          }
        );
      }

      // M5 — Receding parallax hero container + zooming media
      gsap.fromTo(
        inner,
        { yPercent: 0 },
        {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        media,
        { yPercent: 0, scale: 1.0 },
        {
          yPercent: 22,
          scale: 1.1,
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
      className="js-hero relative z-0 min-h-[100svh] w-full overflow-hidden bg-[#1D1814] text-white"
    >
      {/* M4 + M5 — Full-bleed receding background VIDEO REEL */}
      <div
        ref={mediaRef}
        className="js-hero-media absolute inset-0 will-change-transform origin-center"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === active;
          return (
            <motion.video
              key={slide.src}
              src={slide.src}
              poster={slide.poster}
              aria-label={slide.alt}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              ref={(el) => {
                if (el) {
                  el.muted = true;
                  el.play().catch(() => {});
                }
              }}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1.0 : 1.04,
              }}
              transition={{
                opacity: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 7.0, ease: "easeOut" },
              }}
              className="js-video-slot absolute inset-0 h-full w-full object-cover object-center contrast-[1.04] brightness-[0.88]"
            />
          );
        })}

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,12,9,0.68) 0%, rgba(16,12,9,0.52) 40%, rgba(16,12,9,0.6) 66%, rgba(16,12,9,0.86) 100%)",
          }}
        />
      </div>

      {/* M5 — Inner hero foreground translating slower as Section 1 glides over */}
      <div
        ref={innerRef}
        className="js-hero-inner relative z-10 min-h-[100svh] flex flex-col justify-between will-change-transform"
      >
        {/* Top architectural spacer matching Studio DADO */}
        <div className="h-[24vh] min-h-[7rem] max-h-[18rem] shrink-0" aria-hidden="true" />

        {/* M2 — Mid-hero hairline + 5-column positioning row */}
        <div className="px-5 sm:px-6 lg:px-10 my-auto py-8 lg:py-0">
          <div
            ref={lineRef}
            aria-hidden="true"
            className="js-preload-line w-full h-[1px] bg-white/25 origin-left mb-5"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            <div className="text-[13px] leading-[1.45] text-white/95">
              <p className="font-medium">Websites for US</p>
              <p className="text-white/80">home service shops</p>
            </div>

            <div className="hidden lg:block" aria-hidden="true" />

            <div className="lg:col-span-2">
              <p className="text-[18px] sm:text-[21px] lg:text-[23px] leading-[1.36] font-normal tracking-[-0.01em] text-white">
                <span className="inline-block align-baseline font-mono text-[11px] uppercase tracking-[0.14em] text-[#E8C5A8] mr-5 sm:mr-8">
                  About
                </span>
                I rebuild dated plumber, roofer, and HVAC sites so homeowners
                on a phone can actually read them and call you right away.
                Everything happens over email, usually in a couple of days.
              </p>
            </div>

            <div className="flex lg:justify-end">
              <DualArrowLink
                href="#approach"
                label="Approach"
                className="text-[13px] text-white"
              />
            </div>
          </div>
        </div>

        {/* M3 — Bottom-Anchored Monumental Split-Line Headline + Clean Sibling Controls */}
        <div className="px-5 sm:px-6 lg:px-10 pb-8 sm:pb-10 lg:pb-10 pt-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <SplitLineReveal
              as="h1"
              immediate
              delay={0.5}
              lines={["Built to Win", "The Call"]}
              className="font-serif font-light uppercase text-white tracking-[-0.02em] leading-[0.87] text-[clamp(2.9rem,9.6vw,8.8rem)] select-none"
            />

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
      </div>
    </section>
  );
}
