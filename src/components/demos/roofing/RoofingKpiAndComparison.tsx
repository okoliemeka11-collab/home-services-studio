"use client";

import { Check, X } from "lucide-react";

const COMPARISON_ROWS = [
  "High-res 24-hour photo inspection report before quoting",
  "Honest repair-first advice when a full roof isn't needed",
  "Written flat-rate scope with zero surprise change orders",
  "On-site insurance adjuster documentation & hail mapping",
  "Triple magnetic nail sweep & full landscaping tarping",
  "10-year written workmanship warranty (GAF #RC-88241)",
];

const PROTECTIONS = [
  {
    title: "Price Lock Assurance",
    detail:
      "Your signed scope is final—no mid-tear-off surprises unless hidden rotted decking is photographed first.",
  },
  {
    title: "Insurance Claim Documentation",
    detail:
      "Every hail impact, crease, and flashing failure is photo-logged cleanly for smooth adjuster review.",
  },
  {
    title: "Magnetic Yard Sweep Guarantee",
    detail:
      "Driveways, patios, flower beds, and grass are triple-swept before our crew leaves your property.",
  },
  {
    title: "GAF Certified #RC-88241",
    detail:
      "Colorado licensed, fully insured local crews—backed by manufacturer lifetime material coverage.",
  },
];

/**
 * B10 — Dual-layer 2x2 KPI proof cards (#FFFFFF outer -> #EFEBE9 inner sub-cards, giant #E05D38 numerals)
 * B11 — Centered max-w-[720px] comparison matrix (#E05D38 checks vs #6B6B6B X)
 * B12 — Warm-stone #E9E6DD Protections split panel
 */
export function RoofingKpiAndComparison() {
  return (
    <>
      {/* B10: 2x2 Dual-Layer KPI Proof Cards */}
      <section className="bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9">
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0] px-4 sm:px-8 py-14 sm:py-20">
          <h2 className="font-span text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal mb-10 sm:mb-12">
            Trusted by hundreds of Denver homeowners
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Group 1 */}
            <div className="rounded-2xl bg-white p-6 sm:p-8">
              <h3 className="text-[22px] sm:text-[24px] leading-[1.2] text-[#0B0D0E] mb-6">
                Accurate pricing before tear-off
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#EFEBE9] px-6 pt-12 pb-8">
                  <p className="font-span text-[54px] sm:text-[60px] leading-none tracking-[-0.03em] text-[#E05D38] tabular-nums">
                    98%
                  </p>
                  <p className="mt-3 text-[16px] leading-[1.45] text-[#5D5A57]">
                    of Front Range roofs finish with zero surprise change orders
                  </p>
                </div>
                <div className="rounded-2xl bg-[#EFEBE9] px-6 pt-12 pb-8">
                  <p className="font-span text-[54px] sm:text-[60px] leading-none tracking-[-0.03em] text-[#E05D38] tabular-nums">
                    24 hr
                  </p>
                  <p className="mt-3 text-[16px] leading-[1.45] text-[#5D5A57]">
                    turnaround on full photo-documented inspection reports
                  </p>
                </div>
              </div>
            </div>

            {/* Group 2 */}
            <div className="rounded-2xl bg-white p-6 sm:p-8">
              <h3 className="text-[22px] sm:text-[24px] leading-[1.2] text-[#0B0D0E] mb-6">
                Certified crews &amp; long-term backing
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#EFEBE9] px-6 pt-12 pb-8">
                  <p className="font-span text-[54px] sm:text-[60px] leading-none tracking-[-0.03em] text-[#E05D38] tabular-nums">
                    4.9★
                  </p>
                  <p className="mt-3 text-[16px] leading-[1.45] text-[#5D5A57]">
                    average rating across 248+ verified Denver Metro reviews
                  </p>
                </div>
                <div className="rounded-2xl bg-[#EFEBE9] px-6 pt-12 pb-8">
                  <p className="font-span text-[54px] sm:text-[60px] leading-none tracking-[-0.03em] text-[#E05D38] tabular-nums">
                    10 yr
                  </p>
                  <p className="mt-3 text-[16px] leading-[1.45] text-[#5D5A57]">
                    written craftsmanship warranty on every full replacement
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B11: Comparison Matrix */}
      <section className="bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9">
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0] px-4 sm:px-8 py-16 sm:py-24">
          <h2 className="font-span text-center text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal mb-12">
            Why homeowners choose Front Range
          </h2>

          <div className="mx-auto max-w-[760px]">
            <div className="grid grid-cols-[1fr_84px_84px] sm:grid-cols-[1fr_130px_130px] items-end pb-5 text-[14px] sm:text-[18px] font-medium text-[#0B0D0E]">
              <span className="sr-only">Feature</span>
              <span className="col-start-2 text-center leading-tight">
                With Front Range
              </span>
              <span className="text-center leading-tight text-[#5D5A57]">
                Typical Chasers
              </span>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div
                key={row}
                className="grid grid-cols-[1fr_84px_84px] sm:grid-cols-[1fr_130px_130px] items-center border-t border-[#DCD5CE] py-5 sm:py-6 gap-2"
              >
                <p className="text-[15px] sm:text-[18px] leading-[1.4] text-[#0B0D0E]">
                  {row.includes("(GAF #RC-88241)") ? (
                    <>
                      {row.replace(" (GAF #RC-88241)", "")}{" "}
                      <span className="whitespace-nowrap">(GAF #RC-88241)</span>
                    </>
                  ) : (
                    row
                  )}
                </p>
                <div className="flex justify-center">
                  <Check className="h-6 w-6 text-[#E05D38] stroke-[2.5]" />
                </div>
                <div className="flex justify-center">
                  <X className="h-5 w-5 text-[#6B6B6B] stroke-[2]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B12: Warm-Stone Protections Split Panel */}
      <section
        id="protections"
        className="scroll-mt-24 bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9"
      >
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0] px-4 sm:px-6 py-6 sm:py-8">
          <div className="rounded-2xl bg-[#E9E6DD] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-7 sm:p-12 items-center">
            <div className="max-w-[520px]">
              <h2 className="font-span text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal">
                Have peace of mind with Front Range Protections
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#5D5A57]">
                From the first drone &amp; ladder inspection photo to the final
                magnetic nail sweep, every home is protected in writing.
              </p>
              <a
                href="#quote"
                className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#0B0D0E] text-white px-6 py-3.5 text-[15px] font-medium hover:bg-[#2B2E30] transition-colors duration-150"
              >
                Request Free Photo Report
              </a>
            </div>

            <div className="divide-y divide-[#CDC3B9]">
              {PROTECTIONS.map((item) => (
                <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="text-[20px] sm:text-[22px] text-[#0B0D0E] font-normal">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#5D5A57]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
