"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EmekaMonogram } from "@/components/studio/ArchitecturalHeader";

/**
 * M1 — Studio DADO-style Espresso Curtain Preloader (~0.85s crisp wipe)
 * Fires once per visit, exits upward via clip-path: inset(0 0 100% 0).
 */
export function CurtainPreloader() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const curtain = curtainRef.current;
    const mark = markRef.current;
    if (!curtain || !mark) return;

    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.fromTo(
      mark,
      { opacity: 0, scale: 0.9, z: -80 },
      { opacity: 1, scale: 1, z: 0, duration: 0.32, ease: "power3.out" }
    )
      .to(
        mark,
        { opacity: 0, y: -16, duration: 0.2, ease: "power2.in" },
        "+=0.05"
      )
      .to(
        curtain,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.55,
          ease: "expo.inOut",
        },
        "-=0.14"
      );

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="js-t-preloader fixed inset-0 z-[9999] bg-[#2B2520] flex items-center justify-center pointer-events-none"
      style={{
        clipPath: "inset(0% 0% 0% 0%)",
        perspective: "800px",
      }}
    >
      <div
        ref={markRef}
        className="flex flex-col items-center gap-3 text-[#FAF9F6]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <EmekaMonogram className="w-12 h-12" />
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#DFD7CE]">
          Emeka Okoli
        </span>
      </div>
    </div>
  );
}

/**
 * M10 — Continuous ScrollTrigger Media Parallax (.js-parallax)
 * Outer overflow-hidden aspect wrapper + inner h-[120%] -top-[10%] scrubbing yPercent: -10 -> +10.
 */
interface ParallaxFrameProps {
  src: string;
  alt: string;
  aspectClass: string;
  imgClassName?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}

export function ParallaxFrame({
  src,
  alt,
  aspectClass,
  imgClassName = "",
  hoverZoom = false,
  priority = false,
}: ParallaxFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -10 },
        {
          yPercent: 10,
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
    <div
      ref={wrapRef}
      className={`relative w-full overflow-hidden bg-[#EAE5DD] ${aspectClass}`}
    >
      <div
        className={`h-full w-full ${
          hoverZoom
            ? "transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03]"
            : ""
        }`}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={`js-parallax absolute left-0 -top-[10%] h-[120%] w-full object-cover will-change-transform ${imgClassName}`}
        />
      </div>
    </div>
  );
}

/**
 * M10 / M12 — Continuous ScrollTrigger Video Parallax Frame (VIDEO_SLOT)
 * Real autoplaying muted looping HD MP4 with AI poster fallback & explicit .play() call.
 */
interface ParallaxVideoFrameProps {
  src: string;
  poster: string;
  aspectClass: string;
  videoClassName?: string;
  ariaLabel: string;
}

export function ParallaxVideoFrame({
  src,
  poster,
  aspectClass,
  videoClassName = "",
  ariaLabel,
}: ParallaxVideoFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrap = wrapRef.current;
    const vid = videoRef.current;
    if (!wrap || !vid) return;

    // React muted attribute quirk safeguard: enforce muted + trigger autoplay
    vid.muted = true;
    vid.play().catch(() => {});

    const ctx = gsap.context(() => {
      gsap.fromTo(
        vid,
        { yPercent: -10 },
        {
          yPercent: 10,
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
    <div
      ref={wrapRef}
      className={`relative w-full overflow-hidden bg-[#1D1814] ${aspectClass}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={ariaLabel}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className={`js-parallax js-video-slot absolute left-0 -top-[10%] h-[120%] w-full object-cover will-change-transform ${videoClassName}`}
      />
    </div>
  );
}

/**
 * M3 / M9 — SplitText Masked Line Reveal (.line-mask -> .line)
 * Triggered once via GSAP ScrollTrigger with fastScrollEnd so lines NEVER stay stuck hidden.
 */
interface SplitLineRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}

export function SplitLineReveal({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  immediate = false,
  as = "h2",
}: SplitLineRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = rootRef.current;
    if (!el) return;

    const innerLines = el.querySelectorAll<HTMLElement>(".split-line-inner");

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          innerLines,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.95,
            delay,
            stagger: 0.085,
            ease: "power4.out",
          }
        );
      } else {
        gsap.fromTo(
          innerLines,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.78,
            delay,
            stagger: 0.07,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 96%",
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, immediate]);

  const Tag = as;

  return (
    <Tag ref={rootRef as never} className={className}>
      {lines.map((line, i) => (
        <span
          key={`${line}-${i}`}
          className="block overflow-clip leading-[inherit] py-[0.08em] -my-[0.08em]"
        >
          <span
            className={`split-line-inner block will-change-transform ${lineClassName}`}
          >
            {line}
            {i < lines.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * M8 — Studio DADO Dual-Arrow Swap + Directional Underline (.arrow-button.uline)
 */
interface DualArrowLinkProps {
  href?: string;
  label: string;
  className?: string;
  onClick?: () => void;
}

export function DualArrowLink({
  href,
  label,
  className = "",
  onClick,
}: DualArrowLinkProps) {
  const inner = (
    <>
      <span className="arrow-slot arrow-in" aria-hidden="true">
        →
      </span>
      <span className="arrow-label">{label}</span>
      <span className="arrow-slot arrow-out" aria-hidden="true">
        →
      </span>
    </>
  );

  if (!href) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`arrow-button uline inline-flex items-center gap-2 font-medium cursor-pointer bg-transparent border-0 p-0 text-left ${className}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={`arrow-button uline inline-flex items-center gap-2 font-medium cursor-pointer ${className}`}
    >
      {inner}
    </a>
  );
}
