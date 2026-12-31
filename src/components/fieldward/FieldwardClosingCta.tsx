"use client";

import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";
import { buildStripePaymentUrl } from "@/lib/stripe-links";

export function FieldwardClosingCta() {
  const setupUrl = buildStripePaymentUrl("setup", { slug: "fieldward-direct" });

  return (
    <section className="bg-[#0E1116] py-16 sm:py-24 px-4 sm:px-8">
      {/* S7: Centered dark-scrimmed portrait trade closer card (Square mechanic mirror) */}
      <div className="relative mx-auto flex min-h-[460px] sm:min-h-[540px] max-w-[580px] flex-col items-center justify-center overflow-hidden rounded-[24px] border border-white/10 bg-[#0E1116] p-8 text-center shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
        <img
          src="/fieldward/s7-trade-closer.jpg"
          alt="Master US plumbing and HVAC technician working on copper hardware"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/85 via-[#0E1116]/55 to-[#0E1116]/55"
        />

        <div className="relative z-10 flex w-full flex-col items-center">
          <h2 className="text-[40px] sm:text-[54px] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
            Make your
            <br />
            next move
          </h2>

          <div className="mt-8 flex w-full max-w-[360px] flex-col items-center justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-[#2546F0] transition-transform hover:scale-[1.02] hover:bg-[#F7F6F2] cursor-pointer"
            >
              Get Free Preview
            </button>
            <a
              href={setupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center rounded-full bg-[#2546F0] px-7 text-[15px] font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[#1B35C9]"
            >
              Ready? Pay $450
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
