"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

type ZoneId = "main" | "tankless" | "slab";

const ZONES: Record<
  ZoneId,
  { label: string; badge: string; detail: string }
> = {
  main: {
    label: "Cold Main",
    badge: "58 PSI",
    detail:
      "Whole-home pressure regulator keeps incoming Austin city water safely between 50–65 PSI to protect appliances and valves.",
  },
  tankless: {
    label: "Tankless Loop",
    badge: "125°F",
    detail:
      "Wall-hung condensing recirculation loop delivers instant hot water to kitchen and primary bath fixtures on demand.",
  },
  slab: {
    label: "Sub-Slab Check",
    badge: "ALERT",
    detail:
      "Acoustic sensors + FLIR thermal imaging isolate pinhole copper slab leaks accurately—fixing them with minimal disruption.",
  },
};

/**
 * Q5 — Architectural 1:1 Isometric 3-Zone Austin Home Pipe Cutaway SVG inside #FAF6F0 breakout
 * Q6 — Teal underlined inline highlight + black outline pill CTA with right-arrow icon
 */
export function PlumbingIsometricSplit() {
  const [activeZone, setActiveZone] = useState<ZoneId>("slab");

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="bg-[#FAF6F0] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-center">
          {/* Left Editorial Column */}
          <div className="p-8 sm:p-12 lg:p-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#0B0D0E]/70">
              How It Works
            </p>
            <h2 className="mt-4 font-quilt font-normal text-[#0B0D0E] text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] tracking-[-0.02em]">
              Acoustic diagnostics that catch hidden leaks before damage spreads
            </h2>
            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#454A4E]">
              Central Texas clay soil shifts underneath concrete foundations.
              Our{" "}
              <a
                href="#quote"
                className="text-[#1C7C85] underline underline-offset-4 font-medium hover:text-[#144F54]"
              >
                Zero-Dig Detection
              </a>{" "}
              maps pressure, temperature, and flow across every branch line so
              you get an exact repair plan before anyone touches a jackhammer.
            </p>

            {/* Interactive Zone Pills synced to SVG diagram */}
            <div className="mt-7 flex flex-wrap gap-2">
              {(["main", "tankless", "slab"] as ZoneId[]).map((z) => {
                const isSelected = z === activeZone;
                return (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setActiveZone(z)}
                    className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-[#0B0D0E] text-white border-[#0B0D0E]"
                        : "bg-white text-[#0B0D0E] border-black/15 hover:border-black/40"
                    }`}
                  >
                    {ZONES[z].label} · {ZONES[z].badge}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-[13px] leading-[1.55] text-[#5A5F62] min-h-[44px]">
              {ZONES[activeZone].detail}
            </p>

            <div className="mt-7">
              <a
                href="#quote"
                className="inline-flex items-center gap-3 rounded-full border border-[#0B0D0E] px-6 py-3 text-[14px] font-medium text-[#0B0D0E] hover:bg-black/5 transition-colors duration-300"
              >
                <span>Schedule slab &amp; pressure check</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 1:1 Isometric Austin Pipe Cutaway Diagram (Q5 exact Quilt style) */}
          <div className="p-6 sm:p-10 lg:p-12 flex items-center justify-center">
            <svg
              viewBox="0 0 560 520"
              className="w-full max-w-[490px] h-auto select-none"
              role="img"
              aria-label="Isometric Austin home plumbing zone cutaway showing Cold Main 58 PSI, Tankless Loop 125 degrees, and Sub-Slab alert line"
            >
              {/* Solid Black Extruded Lower Floor Slab */}
              <polygon
                points="60,305 280,432 500,305 500,334 280,462 60,334"
                fill="#0B0D0E"
              />

              {/* Outer Base Floor Border */}
              <polygon
                points="60,305 280,178 500,305 280,432"
                fill="#FFFFFF"
                stroke="#0B0D0E"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Zone 1: Cold Main (Ice Cyan #D4F3FA) */}
              <polygon
                points="60,305 206,221 352,305 206,389"
                fill={activeZone === "main" ? "#8CE7F5" : "#D4F3FA"}
                stroke="#0B0D0E"
                strokeWidth="1.8"
                role="button"
                tabIndex={0}
                aria-label="Inspect Cold Main zone (58 PSI)"
                onClick={() => setActiveZone("main")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveZone("main");
                  }
                }}
                className="cursor-pointer transition-colors duration-300 focus:outline-none"
              />

              {/* Zone 2: Tankless Hot Loop (Blush Peach #FAD4CC) */}
              <polygon
                points="206,221 280,178 426,262 352,305"
                fill={activeZone === "tankless" ? "#F7B5A5" : "#FAD4CC"}
                stroke="#0B0D0E"
                strokeWidth="1.8"
                role="button"
                tabIndex={0}
                aria-label="Inspect Tankless Hot Loop zone (125 degrees)"
                onClick={() => setActiveZone("tankless")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveZone("tankless");
                  }
                }}
                className="cursor-pointer transition-colors duration-300 focus:outline-none"
              />

              {/* Zone 3: Sub-Slab Hot Line Hotspot (Coral #FF7B5E) */}
              <polygon
                points="206,389 352,305 426,262 500,305 280,432"
                fill={activeZone === "slab" ? "#E05A3A" : "#FF7B5E"}
                stroke="#0B0D0E"
                strokeWidth="1.8"
                role="button"
                tabIndex={0}
                aria-label="Inspect Sub-Slab Check zone"
                onClick={() => setActiveZone("slab")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveZone("slab");
                  }
                }}
                className="cursor-pointer transition-colors duration-300 focus:outline-none"
              />

              {/* Isometric Back Walls */}
              <polyline
                points="60,305 60,188 280,62 500,188 500,305"
                fill="none"
                stroke="#0B0D0E"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <line
                x1="280"
                y1="62"
                x2="280"
                y2="178"
                stroke="#0B0D0E"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                opacity="0.4"
              />

              {/* Architectural Window & Wall-Hung Tankless Detail */}
              <polygon
                points="98,215 162,178 162,232 98,269"
                fill="#FFFFFF"
                stroke="#0B0D0E"
                strokeWidth="1.5"
              />
              <polygon
                points="324,116 356,134 356,184 324,166"
                fill="#FFFFFF"
                stroke="#0B0D0E"
                strokeWidth="1.8"
              />

              {/* Isometric Pipe Routing Lines */}
              <polyline
                points="116,320 206,268 338,192 338,166"
                fill="none"
                stroke="#144F54"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
              <polyline
                points="346,178 346,246 410,284 316,340 282,360"
                fill="none"
                stroke="#0B0D0E"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="6 5"
              />

              {/* Floating Circular Black Numeric Badges (Q5 signature) */}
              <g
                transform="translate(186, 304)"
                role="button"
                tabIndex={0}
                aria-label="Cold Main badge 58 PSI"
                onClick={() => setActiveZone("main")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveZone("main");
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  r={activeZone === "main" ? 31 : 27}
                  fill="#0B0D0E"
                  className="transition-all duration-300"
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  58 PSI
                </text>
              </g>

              <g
                transform="translate(316, 238)"
                role="button"
                tabIndex={0}
                aria-label="Tankless Loop badge 125 degrees"
                onClick={() => setActiveZone("tankless")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveZone("tankless");
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  r={activeZone === "tankless" ? 31 : 27}
                  fill="#0B0D0E"
                  className="transition-all duration-300"
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  125°F
                </text>
              </g>

              <g
                transform="translate(360, 344)"
                role="button"
                tabIndex={0}
                aria-label="Sub-Slab Check alert badge"
                onClick={() => setActiveZone("slab")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveZone("slab");
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  r={activeZone === "slab" ? 32 : 27}
                  fill="#0B0D0E"
                  className="transition-all duration-300"
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  fill="#FF9E87"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  CHECK
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
