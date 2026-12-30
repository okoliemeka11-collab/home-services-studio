"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { RingbaseLogo } from "./RingbaseLogo";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export function RingbaseBrandVideoBand() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="how-it-works" className="bg-white py-14 sm:py-20 scroll-mt-20">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <h2 className="mx-auto max-w-4xl text-center text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[36px]">
          Build your online reputation on a strong foundation. Build it with
          Ringbase.
        </h2>

        {/* Exact ServiceTitan 65 / 35 shadowed split card */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[8px] border border-[#ECEEF0] bg-white shadow-[0_12px_40px_rgba(17,19,21,0.08)] lg:grid-cols-12">
          {/* VIDEO_SLOT_1: Left 65% */}
          <div className="relative lg:col-span-8 bg-[#0C0E10] aspect-[16/10] lg:aspect-auto lg:min-h-[430px] overflow-hidden">
            <video
              ref={videoRef}
              src="/videos/studio-hero.mp4"
              poster="/studio/hero-architectural-1.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover opacity-70"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#0C0E10]/45" />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <RingbaseLogo variant="light" className="scale-110 sm:scale-125" />
              <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.2em] text-blue-300">
                Built for US Home Services
              </p>
            </div>

            {/* Signature ServiceTitan circular #1E56D9 play trigger at bottom-left */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause showcase video" : "Play showcase video"}
              className="absolute bottom-6 left-6 inline-flex h-[76px] w-[76px] sm:h-[88px] sm:w-[88px] items-center justify-center rounded-full bg-[#1E56D9] text-white shadow-[0_10px_28px_rgba(30,86,217,0.45)] transition-transform duration-150 hover:scale-105 hover:bg-[#1746B5] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {playing ? (
                <Pause className="h-7 w-7 fill-white" />
              ) : (
                <Play className="h-7 w-7 fill-white ml-1" />
              )}
            </button>
          </div>

          {/* Right 35% Copy Column */}
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-4 lg:p-12">
            <p className="text-[17px] leading-[1.6] text-[#2C3137]">
              From turning emergency Google Maps taps into booked calls to
              keeping your domain 100% under your own account, Ringbase gives
              plumbers, roofers, and HVAC shops a fast mobile website you can
              inspect before paying a dime.
            </p>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#5A626A]">
              No agency retainers, no forced Zoom meetings, and no long-term
              hosting contracts. Everything runs cleanly over email.
            </p>
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="mt-7 w-fit text-[15px] font-semibold text-[#1E56D9] underline underline-offset-4 hover:text-[#D94E28] transition-colors cursor-pointer"
            >
              Request your free preview
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
