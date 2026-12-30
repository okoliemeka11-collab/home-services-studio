"use client";

import { FormEvent, useState } from "react";
import { ShieldCheck, Star } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

const MARQUEE_ITEMS = [
  "RED RIVER PLUMBING",
  "SUMMIT AIR & HEATING",
  "FRONT RANGE ROOFING",
  "1-TAP CALL BAR",
  "48-HOUR LAUNCH",
  "MOBILE-FIRST BUILDS",
  "DOMAIN STAYS YOURS",
];

export function RingbaseHero() {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    openPreviewRequestModal({ prefill: value.trim() });
  };

  return (
    <section className="bg-white px-3 pt-2 pb-12 sm:px-5 sm:pb-16">
      {/* S2: Exact ServiceTitan Dark Rounded Hero Card */}
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[18px] bg-[#1A1D21] min-h-[580px] sm:min-h-[640px] lg:min-h-[730px] flex flex-col justify-between">
        {/* Right-aligned full-bleed trades technician photo with smooth left blend */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <img
            src="/ringbase/hero-tech-van.jpg"
            alt=""
            loading="eager"
            className="h-full w-full object-cover object-[72%_center] sm:object-[78%_center] lg:object-right opacity-50 sm:opacity-75 lg:opacity-100"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #1A1D21 0%, #1A1D21 36%, rgba(26,29,33,0.90) 48%, rgba(26,29,33,0.28) 64%, rgba(26,29,33,0.06) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1A1D21] via-[#1A1D21]/85 to-transparent" />
        </div>

        {/* Left Hero Copy + Inline Form + Proof Badges */}
        <div className="relative z-10 flex flex-1 items-center px-6 pt-16 pb-10 sm:px-12 lg:px-20 lg:pt-20">
          <div className="max-w-[660px]">
            <h1 className="text-[36px] font-bold leading-[1.09] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[52px]">
              Mobile websites for
              <br />
              plumbing, roofing &amp; HVAC
            </h1>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <label htmlFor="rb-hero-input" className="sr-only">
                Enter your email or website URL
              </label>
              <input
                id="rb-hero-input"
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Enter your email or website"
                className="h-[58px] w-full rounded-[6px] bg-white px-4 text-[16px] text-[#111315] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#D94E28] sm:w-[316px]"
              />
              <button
                type="submit"
                className="inline-flex h-[58px] w-full shrink-0 items-center justify-center rounded-[6px] bg-[#D94E28] px-7 text-[16px] font-semibold text-white transition-colors hover:bg-[#BF401E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1D21] sm:w-[186px] cursor-pointer"
              >
                Get Started
              </button>
            </form>

            {/* Exact 2-badge trust row matching ServiceTitan */}
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 text-white/90 shrink-0" />
                <div>
                  <p className="text-[13px] font-semibold leading-tight">
                    Preview First
                  </p>
                  <p className="text-[12px] text-white/75 leading-tight mt-0.5">
                    $0 before you approve
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-0.5 text-white shrink-0">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-white text-white" />
                  ))}
                </div>
                <div>
                  <p className="text-[13px] font-semibold leading-tight">
                    $450 Flat + $49/mo
                  </p>
                  <p className="text-[12px] text-white/75 leading-tight mt-0.5">
                    Live in 48 hours · No calls
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Infinite Monochrome White Marquee (M2) */}
        <div
          aria-hidden="true"
          className="relative z-10 overflow-hidden pb-7 pt-4 sm:pb-9"
        >
          <div className="span-marquee-track flex items-center gap-12 sm:gap-16">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="whitespace-nowrap text-[14px] font-bold tracking-[0.14em] text-white/80 sm:text-[15px]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
