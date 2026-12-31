"use client";

import { useState } from "react";
import Link from "next/link";

interface TradePanel {
  id: string;
  label: string;
  stat: string;
  caption: string;
  imageSrc: string;
  href: string;
  linkLabel: string;
}

const PANELS: TradePanel[] = [
  {
    id: "plumbing",
    label: "Plumbing",
    stat: "+8.4%",
    caption: "conversion lift per 0.1s faster mobile load on emergency leaks",
    imageSrc: "/fieldward/fw-clean-plumbing-editorial.jpg",
    href: "/preview/demo-plumbing",
    linkLabel: "Open plumbing demo",
  },
  {
    id: "hvac",
    label: "HVAC",
    stat: "53%",
    caption: "of mobile visitors leave slow pages before calling for AC repair",
    imageSrc: "/fieldward/real-hvac-tech.jpg",
    href: "/preview/demo-hvac",
    linkLabel: "Open HVAC demo",
  },
  {
    id: "roofing",
    label: "Roofing",
    stat: "48 hrs",
    caption: "from approved storm-roof preview to live custom domain",
    imageSrc: "/fieldward/real-roofer-work.jpg",
    href: "/preview/demo-roofing",
    linkLabel: "Open roofing demo",
  },
  {
    id: "commercial",
    label: "Commercial",
    stat: "100%",
    caption: "domain ownership stays permanently inside your own account",
    imageSrc: "/fieldward/fw-clean-van-craftsman.jpg",
    href: "#pricing",
    linkLabel: "See flat pricing",
  },
];

export function FieldwardTradesExpander() {
  const [activeId, setActiveId] = useState<string>("plumbing");

  return (
    <section
      id="trades"
      className="bg-[#0E1116] pt-20 sm:pt-28 pb-16 sm:pb-24 text-white scroll-mt-16"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#C8F31D]">
            Built For Every Trade
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.032em] text-white">
            Keep your trucks booked{" "}
            <span className="whitespace-nowrap">year-round</span>
          </h2>
        </div>

        {/* M6: 4-Panel Expanding Vertical Slice Strip (Square Industries mirror) */}
        <div
          role="tablist"
          aria-label="Home service trades"
          className="mt-12 flex flex-col gap-4 lg:h-[520px] lg:flex-row"
        >
          {PANELS.map((panel) => {
            const isActive = panel.id === activeId;
            return (
              <div
                key={panel.id}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onClick={() => setActiveId(panel.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(panel.id);
                  }
                }}
                className={`group relative overflow-hidden rounded-[20px] border border-white/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  isActive
                    ? "min-h-[340px] lg:min-h-0 lg:flex-[3.4]"
                    : "min-h-[110px] lg:min-h-0 lg:flex-[1]"
                }`}
              >
                <img
                  src={panel.imageSrc}
                  alt={`${panel.label} contractors at work`}
                  loading="eager"
                  className={`h-full w-full object-cover ${
                    panel.id === "commercial" ? "object-[58%_60%]" : "object-center"
                  } transition-transform duration-700 ${
                    isActive
                      ? "scale-[1.01]"
                      : "scale-[1.05] brightness-[0.55] group-hover:brightness-[0.7]"
                  }`}
                />

                {/* Scrim */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-[#0E1116]/90 via-[#0E1116]/25 to-[#0E1116]/15"
                      : "bg-[#0E1116]/45"
                  }`}
                />

                {isActive ? (
                  <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 sm:p-8">
                    <span className="inline-flex w-fit items-center rounded-full bg-[#C8F31D] px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#0E1116]">
                      {panel.label}
                    </span>
                    <div className="mt-4 flex flex-col gap-4 border-t border-white/25 pt-4 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="text-[44px] sm:text-[56px] font-semibold leading-none tracking-[-0.035em] text-white">
                          {panel.stat}
                        </p>
                        <p className="mt-2 max-w-[340px] text-[14px] text-white/80">
                          {panel.caption}
                        </p>
                      </div>
                      <Link
                        href={panel.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex w-fit shrink-0 items-center text-[14.5px] font-semibold text-white underline underline-offset-4 hover:text-[#C8F31D] transition-colors min-h-[44px]"
                      >
                        {panel.linkLabel}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <span className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-white/90 transition-transform duration-300 group-hover:scale-105">
                      {panel.label}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
