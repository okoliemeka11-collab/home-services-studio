"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselSlide {
  id: string;
  shortLabel: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  footnote: string;
  videoSrc: string | null;
  poster: string;
}

const SLIDES: CarouselSlide[] = [
  {
    id: "speed",
    shortLabel: "Mobile speed",
    title: "Turn Google Maps taps into calls",
    description:
      "Fast mobile pages stop panicked callers from bouncing back to Google and dialing your competitor.",
    stat: "+8.4%",
    statLabel: "in conversion lift per 0.1s faster mobile load",
    footnote:
      "*Measured in Deloitte & Google's Milliseconds Make Millions mobile benchmark study.",
    videoSrc: "/videos/plumbing-hero.mp4",
    poster: "/previews/demo-plumbing-hero.jpg",
  },
  {
    id: "bounce",
    shortLabel: "Stop bounce",
    title: "Beat the 3-second mobile drop-off",
    description:
      "No bloated popups, cookie walls, or preloader curtains blocking your phone number when an AC dies.",
    stat: "53%",
    statLabel: "of mobile visitors leave pages slower than 3 seconds",
    footnote:
      "*Reported in Google mobile page-speed research across local consumer traffic.",
    videoSrc: null,
    poster: "/ringbase/card-residential-trades.jpg",
  },
  {
    id: "launch",
    shortLabel: "48-hr launch",
    title: "Inspect first, launch in 48 hours",
    description:
      "Open a live preview link on your own phone, send any tweaks over email, and go live without waiting months.",
    stat: "48 hrs",
    statLabel: "from approved preview to live custom domain",
    footnote:
      "*Exact DNS steps sent for GoDaddy, Namecheap, or Cloudflare once approved.",
    videoSrc: "/videos/roofing-hero.mp4",
    poster: "/previews/demo-roofing-hero.jpg",
  },
  {
    id: "pricing",
    shortLabel: "Flat pricing",
    title: "Predictable cost, zero retainer bloat",
    description:
      "Skip $5,000 agency upfront bills. One or two saved jobs pays back your entire first year.",
    stat: "$450",
    statLabel: "flat setup plus $49/mo hosting & email edits",
    footnote:
      "*Monthly hosting only begins after your new site is live and verified on your domain.",
    videoSrc: null,
    poster: "/ringbase/card-commercial-trades.jpg",
  },
  {
    id: "ownership",
    shortLabel: "Domain control",
    title: "Keep 100% control of your domain",
    description:
      "Your domain stays inside your own registrar account permanently. Zero lock-in and cancel hosting anytime.",
    stat: "100%",
    statLabel: "ownership retained inside your own account",
    footnote:
      "*We never ask for your registrar password or transfer your domain away from you.",
    videoSrc: null,
    poster: "/ringbase/hero-tech-van.jpg",
  },
];

export function RingbaseVideoCarousel() {
  const [active, setActive] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.play().catch(() => {});
      }
    });
  }, [active]);

  const prevIdx = (active - 1 + SLIDES.length) % SLIDES.length;
  const nextIdx = (active + 1) % SLIDES.length;

  return (
    <section className="bg-white py-16 sm:py-22 overflow-x-clip">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <h2 className="text-center text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[36px]">
          Partner with a website built to deliver
        </h2>
      </div>

      {/* Exact ServiceTitan active slide + peeking next slide track */}
      <div className="relative mx-auto mt-12 max-w-[1400px] overflow-hidden px-4 sm:px-6">
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translate3d(calc(-${active} * 100%), 0, 0)`,
          }}
        >
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className="w-full shrink-0 pr-0 lg:pr-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 rounded-[10px] border border-[#ECEEF0] bg-white p-5 shadow-[0_10px_36px_rgba(17,19,21,0.06)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
                {/* Left 50% Video Frame (VIDEO_SLOT_2..6) */}
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-[#111315] shadow-[0_8px_24px_rgba(17,19,21,0.12)] aspect-[16/10]">
                    {slide.videoSrc ? (
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={slide.videoSrc}
                        poster={slide.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={slide.poster}
                        alt={slide.title}
                        loading="eager"
                        className="h-full w-full object-cover object-center"
                      />
                    )}
                  </div>
                </div>

                {/* Right 50% Copy + Large #1E56D9 Stat */}
                <div className="lg:col-span-6">
                  <h3 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[30px]">
                    {slide.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.55] text-[#3A3F45] max-w-lg">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-baseline gap-3">
                    <span className="text-[36px] font-bold leading-none tracking-[-0.025em] text-[#1E56D9] sm:text-[42px]">
                      {slide.stat}
                    </span>
                    <span className="text-[15px] font-medium text-[#111315]">
                      {slide.statLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-[12px] leading-relaxed text-[#6B7280] max-w-md">
                    {slide.footnote}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Exact ServiceTitan Bottom Controls: Prev | 5 Dots | Next */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 px-1">
          <button
            type="button"
            onClick={() => setActive(prevIdx)}
            aria-label={`Previous slide: ${SLIDES[prevIdx].shortLabel}`}
            className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#111315] hover:text-[#1E56D9] transition-colors cursor-pointer min-h-[44px]"
          >
            <span className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#D8DCE0] bg-white shadow-xs">
              <ChevronLeft className="h-4.5 w-4.5" />
            </span>
            <span className="hidden sm:inline">{SLIDES[prevIdx].shortLabel}</span>
          </button>

          <div
            role="tablist"
            aria-label="Showcase slides"
            className="flex items-center gap-2.5"
          >
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Slide ${i + 1}: ${s.shortLabel}`}
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  i === active
                    ? "w-6 bg-[#1E56D9]"
                    : "w-2.5 bg-[#D1D5DB] hover:bg-[#9CA3AF]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActive(nextIdx)}
            aria-label={`Next slide: ${SLIDES[nextIdx].shortLabel}`}
            className="inline-flex items-center gap-3 text-[14px] font-semibold text-[#111315] hover:text-[#1E56D9] transition-colors cursor-pointer min-h-[44px]"
          >
            <span className="hidden sm:inline">{SLIDES[nextIdx].shortLabel}</span>
            <span className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#D8DCE0] bg-white shadow-xs">
              <ChevronRight className="h-4.5 w-4.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
