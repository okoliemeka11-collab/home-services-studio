"use client";

import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export function FieldwardClosingCta() {
  return (
    <section className="bg-[#0E1116] py-16 sm:py-24 px-4 sm:px-8">
      {/* S7: Centered dark-scrimmed real workshop closer card (Square mechanic mirror) */}
      <div className="relative mx-auto flex min-h-[460px] sm:min-h-[540px] max-w-[580px] flex-col items-center justify-center overflow-hidden rounded-[24px] border border-white/10 bg-[#0E1116] p-8 text-center shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
        <img
          src="/fieldward/fw-clean-closer-twilight.jpg"
          alt="Modern American home exterior glowing at twilight"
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

          <div className="mt-8 flex w-full max-w-[300px] flex-col items-center justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center rounded-full bg-[#2546F0] px-7 text-[15px] font-semibold text-white shadow-[0_10px_28px_rgba(37,70,240,0.42)] transition-all hover:scale-[1.02] hover:bg-[#1B35C9] cursor-pointer"
            >
              Get Free Preview
            </button>
            <a
              href="#live-demos"
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 text-[15px] font-semibold text-white backdrop-blur-md transition-all hover:border-white/75 hover:bg-white/20"
            >
              See Live Demos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
