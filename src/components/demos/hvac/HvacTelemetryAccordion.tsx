"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const ACCORDION_ITEMS = [
  {
    id: 0,
    title: "All-in-one comfort telemetry",
    body: "Track indoor humidity, supply vs. return temperature delta, and compressor load at a glance so small issues get flagged before a heatwave breakdown.",
  },
  {
    id: 1,
    title: "SRP & APS bill savings tracking",
    body: "Compare peak-hour cooling load before and after upgrading to variable-speed SEER2—average Scottsdale installs drop July electric bills by up to 28%.",
  },
  {
    id: 2,
    title: "Room-by-room zone control",
    body: "Balance stubborn west-facing bedrooms and casitas independently from your phone without overcooling empty living spaces.",
  },
  {
    id: 3,
    title: "Zero-commission diagnostics",
    body: "Our NATE-certified technicians aren't paid sales commissions. We show you real capacitor, coil, and static-pressure readings so you decide honestly.",
  },
];

/**
 * S8 — 4-step accordion with rotating '+' -> '×' circular SVG icon
 * S9 — Synced dark-mode iPhone telemetry mockup switching 4 custom screens live
 */
export function HvacTelemetryAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [screenIdx, setScreenIdx] = useState<number>(0);

  return (
    <section
      id="telemetry"
      className="scroll-mt-28 bg-white text-[#1F1F1F] pt-20 pb-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Heading + 4-step '+'->'×' Accordion */}
        <div className="lg:col-span-6">
          <h2 className="font-span font-medium text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.06] tracking-[-0.03em] mb-10">
            Controlled from anywhere
          </h2>

          <div className="border-b border-black/10">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openIdx === item.id;
              return (
                <div key={item.id} className="border-t border-black/10">
                  <button
                    type="button"
                    onClick={() => {
                      if (isOpen) {
                        setOpenIdx(null);
                      } else {
                        setOpenIdx(item.id);
                        setScreenIdx(item.id);
                      }
                    }}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-span text-[19px] sm:text-[21px] font-medium text-[#1F1F1F]">
                      {item.title}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-[#1F1F1F] text-white"
                          : "bg-[#EDEDED] text-[#1F1F1F]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-[15px] leading-[1.6] text-[#6F7070] pr-6 sm:pr-10">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href="#quote"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-[#1F1F1F] text-[#1F1F1F] px-6 py-2.5 text-[14px] font-medium hover:bg-[#1F1F1F] hover:text-white hover:-translate-y-0.5 transition-all"
          >
            Schedule Smart Tune-Up
          </a>
        </div>

        {/* Right: Synced Dark-Mode iPhone Home-Comfort Mockup (S9) */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[340px] rounded-[42px] bg-[#0B0C0E] p-3 shadow-[0_30px_70px_rgba(0,0,0,0.28)] border-[6px] border-[#26282B]">
            <div className="rounded-[32px] bg-[#121417] text-white p-6 min-h-[540px] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/60">
                <span>SUMMIT OS</span>
                <span className="text-[#10B981]">● LIVE</span>
              </div>

              {/* Screen 0: Radial Comfort Ring */}
              {screenIdx === 0 && (
                <div className="my-auto text-center">
                  <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border-[10px] border-[#10B981]/25 relative">
                    <div className="absolute inset-[-10px] rounded-full border-[10px] border-transparent border-t-[#10B981] border-r-[#10B981] rotate-45" />
                    <div>
                      <p className="font-span text-[46px] leading-none font-semibold tabular-nums">
                        72°
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#10B981]">
                        OUTSIDE 112°F
                      </p>
                    </div>
                  </div>
                  <p className="mt-7 font-span text-[18px]">System Balanced</p>
                  <p className="text-[12px] text-white/55 mt-1 font-mono">
                    Delta-T: 19.4°F · Humidity 38%
                  </p>
                </div>
              )}

              {/* Screen 1: SRP/APS July Savings Bar Chart */}
              {screenIdx === 1 && (
                <div className="my-auto">
                  <p className="font-mono text-[11px] text-white/55 uppercase">
                    July APS Comparison
                  </p>
                  <p className="mt-1 font-span text-[38px] font-semibold text-[#10B981] tabular-nums">
                    -$114/mo
                  </p>
                  <div className="mt-6 space-y-4">
                    {[
                      { label: "Peak Cooling", pct: "34%", w: "34%", color: "#F94F00" },
                      { label: "Off-Peak Hold", pct: "22%", w: "22%", color: "#10B981" },
                      { label: "Casita Mini-Split", pct: "12%", w: "12%", color: "#F59E0B" },
                      { label: "Old AC Baseline", pct: "100%", w: "100%", color: "#3A3D42" },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-[12px] mb-1">
                          <span className="text-white/80">{bar.label}</span>
                          <span className="font-mono text-white/60">{bar.pct}</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: bar.w, backgroundColor: bar.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Screen 2: Live Zone Toggle + 24h Curve */}
              {screenIdx === 2 && (
                <div className="my-auto">
                  <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4 border border-white/10">
                    <div>
                      <p className="text-[11px] font-mono text-white/55">
                        MASTER SUITE
                      </p>
                      <p className="font-span text-[22px] font-semibold tabular-nums">
                        1.8 kW · On
                      </p>
                    </div>
                    <span className="rounded-full bg-[#10B981] px-3 py-1 text-[11px] font-bold text-black">
                      ACTIVE
                    </span>
                  </div>

                  <div className="mt-6 rounded-2xl bg-white/5 p-4 border border-white/10">
                    <p className="text-[11px] font-mono text-white/55 mb-3">
                      24H INVERTER LOAD
                    </p>
                    <svg viewBox="0 0 260 110" className="w-full h-24">
                      <path
                        d="M0 85 Q45 78 75 58 T150 34 T220 48 L260 30 L260 110 L0 110 Z"
                        fill="rgba(16,185,129,0.22)"
                      />
                      <path
                        d="M0 85 Q45 78 75 58 T150 34 T220 48 L260 30"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              )}

              {/* Screen 3: No-Commission Insight Card */}
              {screenIdx === 3 && (
                <div className="my-auto rounded-2xl bg-white/5 border border-white/10 p-5">
                  <p className="font-mono text-[11px] uppercase text-[#10B981]">
                    Diagnostic Verified
                  </p>
                  <h3 className="mt-2 font-span text-[22px] leading-snug">
                    Capacitor reading low — $245 repair vs. $12k upsell.
                  </h3>
                  <p className="mt-3 text-[13px] text-white/65 leading-relaxed">
                    Your compressor and coils passed full amp-draw checks. We
                    recommend a quick flat-rate part swap, not a new unit.
                  </p>
                  <span className="mt-5 inline-flex rounded-full bg-[#10B981] text-black px-4 py-2 text-[12px] font-bold">
                    Honest Report Saved
                  </span>
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/50">
                <span>Phoenix Valley</span>
                <span>AZ ROC #319842</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
