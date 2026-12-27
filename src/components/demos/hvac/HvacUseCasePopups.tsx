"use client";

import { useState } from "react";
import { Check, Plus, X } from "lucide-react";

interface UseCaseItem {
  id: string;
  eyebrow: string;
  title: string;
  img: string;
  metric: string;
  summary: string;
  bullets: string[];
}

const USE_CASES: UseCaseItem[] = [
  {
    id: "emergency",
    eyebrow: "2-Hour Arrival Windows",
    title: "Same-day emergency AC repair",
    img: "/previews/hvac/card-desert-home.jpg",
    metric: "90-minute average Valley dispatch.",
    summary:
      "When Phoenix hits 112°, a failed capacitor or contactor can't wait until tomorrow. Our stocked trucks get cold air running again fast—without pushing unnecessary system replacements.",
    bullets: [
      "Live text notification when your tech is 20 minutes out",
      "No-commission diagnostics—repair first, replace only when warranted",
      "Flat upfront written quote approved before work begins",
    ],
  },
  {
    id: "heatpump",
    eyebrow: "High-Efficiency SEER2",
    title: "Variable-speed heat pumps",
    img: "/previews/hvac/card-heatpump-unit.jpg",
    metric: "28% lower peak summer bills.",
    summary:
      "Modern inverter heat pumps ramp smoothly instead of blasting on and off, dropping SRP & APS summer electric bills while cutting outdoor noise dramatically.",
    bullets: [
      "Full Manual-J heat-load calculation for your exact floor plan",
      "10-year manufacturer parts warranty + 0% APR financing options",
      "SRP & APS utility rebate paperwork submitted for you",
    ],
  },
  {
    id: "minisplit",
    eyebrow: "Ductless Precision",
    title: "Casita, garage & studio mini-splits",
    img: "/previews/demo-hvac-hero.jpg",
    metric: "Installed cleanly in 1 day.",
    summary:
      "Cool detached studios, converted garages, and hot west-facing rooms independently—whisper quiet with sleek trim work and zero ductwork teardown.",
    bullets: [
      "Independent Wi-Fi zone scheduling for each room",
      "Clean dust-free exterior line-hide trim matched to stucco",
      "Ideal for EV garages, home gyms, and guest houses",
    ],
  },
];

/**
 * S6 — 3-col vertical rounded-2xl photo cards with circular white top-right '+' triggers
 * S7 — Full-screen expansion modal with sticky top-right white circular '×' close button
 */
export function HvacUseCasePopups() {
  const [modalItem, setModalItem] = useState<UseCaseItem | null>(null);

  return (
    <section className="bg-white text-[#1F1F1F] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-6">
            <h2 className="font-span font-medium text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.06] tracking-[-0.03em]">
              Get more with Summit
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[16px] sm:text-[18px] leading-[1.55] text-[#6F7070] max-w-[500px] lg:ml-auto">
              Tap any card to inspect specs, expected bill savings, and how our
              licensed AZ ROC #319842 technicians deliver spotless installs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {USE_CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setModalItem(item)}
              className="group relative aspect-[3/4.1] overflow-hidden rounded-2xl text-left cursor-pointer bg-[#141414]"
            >
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10"
              />

              {/* Top-Right Circular '+' Expansion Trigger (S6) */}
              <span
                aria-hidden="true"
                className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F1F1F] shadow-lg transition-transform duration-300 group-hover:scale-110"
              >
                <Plus className="h-5 w-5" />
              </span>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/80">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 font-span text-[26px] sm:text-[28px] leading-[1.1] font-medium tracking-[-0.02em]">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* S7: Full-Screen Expansion Modal */}
      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalItem.title}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setModalItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-[#1F1F1F] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setModalItem(null)}
              aria-label="Close modal"
              className="sticky top-4 float-right mr-4 mt-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F1F1F] shadow-md border border-black/10 hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-black">
              <img
                src={modalItem.img}
                alt={modalItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F94F00] font-semibold">
                {modalItem.eyebrow}
              </p>
              <h3 className="mt-2 font-span text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.025em]">
                {modalItem.metric}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#6F7070]">
                {modalItem.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-black/10 pt-6">
                {modalItem.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[15px] text-[#1F1F1F]">
                    <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981]/15 text-[#10B981] shrink-0">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#quote"
                  onClick={() => setModalItem(null)}
                  className="inline-flex items-center justify-center rounded-full bg-[#F94F00] text-white px-7 py-3.5 text-[14px] font-semibold hover:bg-[#DF4700] transition-colors"
                >
                  Book This Service
                </a>
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  className="inline-flex items-center justify-center rounded-full border border-black/20 px-6 py-3.5 text-[14px] font-medium hover:bg-black/5 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
