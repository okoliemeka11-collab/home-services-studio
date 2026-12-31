"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

interface ShowcaseCard {
  id: string;
  title: string;
  subtitle: string;
  videoSrc?: string;
  imageSrc: string;
  href?: string;
  prefillTrade?: string;
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: "plumbing",
    title: "Red River Plumbing",
    subtitle: "Emergency leak calls & 1-tap mobile bar",
    videoSrc: "/videos/plumbing-hero.mp4",
    imageSrc: "/previews/demo-plumbing-hero.jpg",
    href: "/preview/demo-plumbing",
  },
  {
    id: "hvac",
    title: "Summit Air & Heating",
    subtitle: "Same-day AC repair with zero popups",
    imageSrc: "/ringbase/card-residential-trades.jpg",
    href: "/preview/demo-hvac",
  },
  {
    id: "roofing",
    title: "Front Range Roofing",
    subtitle: "Aerial roof hero & fast quote intake",
    videoSrc: "/videos/roofing-hero.mp4",
    imageSrc: "/previews/demo-roofing-hero.jpg",
    href: "/preview/demo-roofing",
  },
  {
    id: "commercial",
    title: "Commercial Mechanical",
    subtitle: "Facility maintenance & bid requests",
    imageSrc: "/ringbase/card-commercial-trades.jpg",
    prefillTrade: "Commercial Mechanical",
  },
  {
    id: "dispatch",
    title: "24/7 Emergency Dispatch",
    subtitle: "Thumb-zone call buttons built for vans",
    imageSrc: "/ringbase/hero-tech-van.jpg",
    prefillTrade: "Emergency Dispatch",
  },
  {
    id: "storm",
    title: "Storm Roof Inspections",
    subtitle: "Insurance-ready photo proof galleries",
    imageSrc: "/fieldward/s5-roofing-crew.jpg",
    href: "/preview/demo-roofing",
  },
];

export function FieldwardShowcaseCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.min(el.clientWidth * 0.78, 440),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="live-demos"
      className="bg-white py-16 sm:py-24 scroll-mt-20 overflow-x-clip"
    >
      {/* Centered Square Header Block */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#525866]">
            Live Trade Builds
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.032em] text-[#0E1116]">
            Smooth mobile conversion, every time
          </h2>
          <p className="mt-4 text-[16px] leading-[1.55] text-[#525866]">
            Built for plumbers, roofers, and HVAC shops that want fast loading,
            clean project proof, and more booked phone calls.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="underline underline-offset-4 text-[15px] font-semibold text-[#0E1116] hover:text-[#2546F0] transition-colors cursor-pointer min-h-[44px] inline-flex items-center"
            >
              Request your free preview
            </button>
          </div>
        </div>

        {/* Right-Aligned Square Arrow Controls */}
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll trade builds left"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#E4E2DC] bg-white text-[#0E1116] transition-colors hover:border-[#0E1116] hover:bg-[#F7F6F2] cursor-pointer"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Scroll trade builds right"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#E4E2DC] bg-white text-[#0E1116] transition-colors hover:border-[#0E1116] hover:bg-[#F7F6F2] cursor-pointer"
          >
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {/* M4: Overflowing Horizontal Card Strip (3 visible + 4th peeking right) */}
      <div
        ref={trackRef}
        className="mt-6 flex gap-5 overflow-x-auto px-4 sm:px-8 pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:pl-[max(2rem,calc((100vw-1400px)/2+2rem))]"
      >
        {SHOWCASE_CARDS.map((card) => {
          const media = card.videoSrc ? (
            <video
              src={card.videoSrc}
              poster={card.imageSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <img
              src={card.imageSrc}
              alt={card.title}
              loading="eager"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          );

          const inner = (
            <div className="group flex h-full w-[300px] sm:w-[375px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[22px] border border-[#E4E2DC] bg-[#F7F6F2] p-5 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(14,17,22,0.08)]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#0E1116]">
                {media}
              </div>
              <div className="mt-6">
                <p className="text-[18px] font-semibold leading-snug text-[#0E1116] underline decoration-[#0E1116]/35 underline-offset-4 group-hover:text-[#2546F0] group-hover:decoration-[#2546F0] transition-colors">
                  {card.title}
                </p>
                <p className="mt-1.5 text-[14px] text-[#525866]">
                  {card.subtitle}
                </p>
              </div>
            </div>
          );

          return card.href ? (
            <Link key={card.id} href={card.href} className="shrink-0">
              {inner}
            </Link>
          ) : (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                openPreviewRequestModal({ trade: card.prefillTrade })
              }
              className="shrink-0 text-left cursor-pointer"
            >
              {inner}
            </button>
          );
        })}
      </div>
    </section>
  );
}
