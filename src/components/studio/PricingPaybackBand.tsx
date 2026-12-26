"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function PricingPaybackBand() {
  const [avgJob, setAvgJob] = useState(850);
  const [extraJobs, setExtraJobs] = useState(3);

  const monthlyUpside = avgJob * extraJobs;
  const annualUpside = monthlyUpside * 12;
  const breakEvenJobs = Math.max(1, Math.ceil(450 / avgJob));

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-[#2B2520] text-[#FAF9F6] pt-24 pb-20 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32"
    >
      <div className="px-5 sm:px-6 lg:px-10">
        {/* 5-Column Monumental Section Header (ALWAYS visible) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start pb-10 lg:pb-16">
          <div className="text-[12px] uppercase tracking-[0.14em] text-[#DFD7CE] pt-2">
            Transparent Pricing
          </div>

          <div className="hidden lg:block" aria-hidden="true" />

          <div className="lg:col-span-3">
            <motion.h2
              initial={{ opacity: 0.92, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-light uppercase text-[clamp(2.2rem,4.6vw,4.35rem)] leading-[0.98] tracking-[-0.015em] text-[#FAF9F6]"
            >
              <span className="block">One flat price.</span>
              <span className="block text-[#E2BC9D]">Zero agency retainers.</span>
            </motion.h2>
          </div>
        </div>

        {/* 5-Column Split: Pricing Ledger + Interactive Payback Estimator */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-6 items-start border-t border-white/15 pt-10 lg:pt-14">
          {/* Cols 1–2: Two-Tier Hairline Ledger */}
          <div className="lg:col-span-2">
            <div className="pb-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158]">
                  01 / Launch
                </p>
                <h3 className="mt-1.5 text-[18px] font-medium text-[#FAF9F6]">
                  Complete Website Makeover
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#DFD7CE] max-w-sm">
                  Bespoke mobile-first design, click-to-call, Google review
                  showcase, working quote form, and custom domain launch.
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="font-serif text-[48px] leading-none font-light tabular-nums text-[#FAF9F6]">
                  $450
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#DFD7CE]">
                  one-time setup
                </p>
              </div>
            </div>

            <div className="border-t border-white/15 py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158]">
                  02 / Care
                </p>
                <h3 className="mt-1.5 text-[18px] font-medium text-[#FAF9F6]">
                  Hosting &amp; Care Plan
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#DFD7CE] max-w-sm">
                  Fast global cloud hosting, automatic SSL, uptime monitoring,
                  and unlimited small text or photo edits over email.
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="font-serif text-[48px] leading-none font-light tabular-nums text-[#FAF9F6]">
                  $49
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#DFD7CE]">
                  per month
                </p>
              </div>
            </div>

            <p className="border-t border-white/15 pt-5 text-[12px] text-[#DFD7CE] leading-relaxed">
              100% domain ownership stays in your GoDaddy, Namecheap, or
              Cloudflare account. Cancel the care plan anytime.
            </p>
          </div>

          <div className="hidden lg:block" aria-hidden="true" />

          {/* Cols 4–5: Editorial Payback Estimator */}
          <div className="lg:col-span-2 border-t border-white/15 lg:border-t-0 pt-8 lg:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158]">
                Payback Estimator
              </p>
              <p className="font-mono text-[12px] tabular-nums text-[#E2BC9D]">
                Breaks even in {breakEvenJobs}{" "}
                {breakEvenJobs === 1 ? "job" : "jobs"}
              </p>
            </div>

            <div className="mt-7">
              <p className="text-[12px] uppercase tracking-[0.1em] text-[#DFD7CE]">
                Projected annual upside
              </p>
              <p className="mt-2 font-serif font-light text-[clamp(3.2rem,5.5vw,5rem)] leading-none tabular-nums tracking-[-0.02em] text-[#FAF9F6]">
                ${annualUpside.toLocaleString()}
              </p>
              <p className="mt-2 font-mono text-[13px] tabular-nums text-[#DFD7CE]">
                +${monthlyUpside.toLocaleString()} / month from extra booked work
              </p>
            </div>

            <div className="mt-9 space-y-5">
              <div>
                <div className="flex items-baseline justify-between text-[13px] mb-1">
                  <label htmlFor="studio-avg-job" className="text-[#E8E1D9]">
                    Average job ticket
                  </label>
                  <span className="font-mono text-[14px] tabular-nums text-[#FAF9F6]">
                    ${avgJob.toLocaleString()}
                  </span>
                </div>
                <input
                  id="studio-avg-job"
                  type="range"
                  aria-label="Average job ticket"
                  min={200}
                  max={8000}
                  step={50}
                  value={avgJob}
                  onChange={(e) => setAvgJob(Number(e.target.value))}
                  className="copper-slider"
                />
                <div className="flex justify-between font-mono text-[11px] text-[#C8BEB3]">
                  <span>$200</span>
                  <span>$8,000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between text-[13px] mb-1">
                  <label htmlFor="studio-extra-jobs" className="text-[#E8E1D9]">
                    Extra booked jobs / month
                  </label>
                  <span className="font-mono text-[14px] tabular-nums text-[#FAF9F6]">
                    {extraJobs} {extraJobs === 1 ? "job" : "jobs"}
                  </span>
                </div>
                <input
                  id="studio-extra-jobs"
                  type="range"
                  aria-label="Extra booked jobs per month"
                  min={1}
                  max={10}
                  step={1}
                  value={extraJobs}
                  onChange={(e) => setExtraJobs(Number(e.target.value))}
                  className="copper-slider"
                />
                <div className="flex justify-between font-mono text-[11px] text-[#C8BEB3]">
                  <span>1 job</span>
                  <span>10 jobs</span>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-7 border-t border-white/15 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="mailto:okoli.emeka11@gmail.com?subject=Request%20My%20Free%20Website%20Preview"
                className="inline-flex items-center justify-center gap-3 bg-[#FAF9F6] text-[#1B1714] px-7 py-4 text-[13px] font-medium tracking-[0.02em] hover:bg-[#C8743A] hover:text-white transition-colors duration-300"
              >
                <span>Request Your Free Preview</span>
                <span aria-hidden="true">→</span>
              </a>
              <span className="text-[12px] text-[#DFD7CE]">
                Reply under 24 hrs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
