"use client";

import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";
import { buildStripePaymentUrl } from "@/lib/stripe-links";

export function FieldwardPricingBand() {
  const setupUrl = buildStripePaymentUrl("setup", { slug: "fieldward-direct" });

  return (
    <section
      id="pricing"
      className="bg-[#0E1116] py-16 sm:py-24 text-white scroll-mt-16"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white/60">
            Pricing
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.032em] text-white">
            Run your online presence on one simple plan
          </h2>
          <p className="mt-4 text-[16px] text-white/70">
            No hidden agency fees or locked-in contracts. Cancel hosting anytime.
          </p>
        </div>

        {/* S6: Exact Square 3-Column Dark Hairline-Ruled Pricing Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 border-t border-white/15">
          {/* Column 1: Free Preview */}
          <div className="flex flex-col justify-between border-b border-white/15 py-9 lg:border-b-0 lg:border-r lg:pr-10">
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                Free Preview
              </h3>
              <p className="mt-2 min-h-[44px] text-[14.5px] leading-[1.55] text-white/65">
                Inspect a live mobile redesign of your business before spending a dime.
              </p>
              <div className="my-7 h-px w-full bg-white/15" />
              <p className="text-[52px] font-semibold leading-none tracking-[-0.035em] text-white">
                $0
              </p>
              <p className="mt-2 text-[13.5px] text-white/55">
                No credit card · Delivered in 48 hrs
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => openPreviewRequestModal()}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full border border-white/30 bg-transparent px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-white hover:text-[#0E1116] cursor-pointer"
              >
                Get Free Preview
              </button>
            </div>
          </div>

          {/* Column 2: Full Launch ($450 Flat) */}
          <div className="flex flex-col justify-between border-b border-white/15 py-9 lg:border-b-0 lg:border-r lg:px-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                  Full Launch
                </h3>
                <span className="inline-flex items-center rounded-md bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#C8F31D]">
                  Most Popular
                </span>
              </div>
              <p className="mt-2 min-h-[44px] text-[14.5px] leading-[1.55] text-white/65">
                Your approved mobile site wired to your inbox and launched on your domain.
              </p>
              <div className="my-7 h-px w-full bg-white/15" />
              <p className="text-[52px] font-semibold leading-none tracking-[-0.035em] text-white">
                $450
              </p>
              <p className="mt-2 text-[13.5px] text-white/55">
                Flat one-time setup · Pay only when approved
              </p>
            </div>
            <div className="mt-8">
              <a
                href={setupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full bg-[#2546F0] px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1B35C9]"
              >
                Ready? Pay $450
              </a>
            </div>
          </div>

          {/* Column 3: Hosting & Email Edits */}
          <div className="flex flex-col justify-between py-9 lg:pl-10">
            <div>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                Hosting &amp; Edits
              </h3>
              <p className="mt-2 min-h-[44px] text-[14.5px] leading-[1.55] text-white/65">
                Fast cloud hosting, SSL security, uptime checks, and small edits by email.
              </p>
              <div className="my-7 h-px w-full bg-white/15" />
              <p className="text-[52px] font-semibold leading-none tracking-[-0.035em] text-white">
                $49<span className="text-[28px] font-medium text-white/75">/mo.</span>
              </p>
              <p className="mt-2 text-[13.5px] text-white/55">
                Starts after launch · Cancel in 1 click
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => openPreviewRequestModal({ subject: "Hosting & Edits Question" })}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 text-[14.5px] font-semibold text-white/90 transition-colors hover:bg-white/15 cursor-pointer"
              >
                Ask a Question
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
