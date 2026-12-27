"use client";

import {
  DualArrowLink,
  ParallaxVideoFrame,
  SplitLineReveal,
} from "@/components/motion/MotionPrimitives";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Free Live Preview First",
    detail:
      "Send your business name or current URL. We audit mobile drop-off points and build a clickable preview tailored to your trade—at zero cost upfront.",
  },
  {
    num: "02",
    title: "Zero Calls — 100% Over Email",
    detail:
      "No 45-minute discovery calls or sales scripts. Reply from the truck or sofa with any wording edits, services, or project photos you want swapped.",
  },
  {
    num: "03",
    title: "Live on Your Domain in 48 Hours",
    detail:
      "Approve the final build, paste two simple DNS records with our plain-English guide, and hand hosting, SSL, and future edits over to us.",
  },
];

/**
 * M9 — SplitLineReveal statement
 * M10 + M12 — Floating inset 3:2 media frame with continuous GSAP parallax above horizontal divider
 * M8 — DualArrowLink
 */
export function EditorialApproach() {
  return (
    <section
      id="approach"
      className="scroll-mt-28 relative z-10 bg-white text-[#1B1714] pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="px-5 sm:px-6 lg:px-10">
        {/* Top Row: Large Editorial Statement + Floating Inset 3:2 Parallax Frame (M12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">
          <div className="lg:col-span-8">
            <SplitLineReveal
              as="h2"
              lines={[
                "Craftsmanship shapes",
                "everything we build,",
                "from the first tap",
                "to the booked call.",
              ]}
              className="font-serif font-light text-[clamp(2.2rem,4.7vw,4.5rem)] leading-[0.98] tracking-[-0.018em] text-[#1B1714]"
            />
          </div>

          <div className="lg:col-span-4 lg:pt-12">
            <ParallaxVideoFrame
              src="/videos/studio-inset.mp4"
              poster="/studio/hero-architectural-2.jpg"
              ariaLabel="Sunlit modern kitchen interior with natural skylight shadows"
              aspectClass="aspect-[3/2]"
              videoClassName="contrast-[1.04] saturate-[0.95]"
            />
            <div className="mt-2.5 flex items-baseline justify-between text-[11px] font-mono uppercase tracking-[0.08em] text-[#635A51]">
              <span>Detail &amp; Atmosphere</span>
              <span className="tabular-nums">01</span>
            </div>
          </div>
        </div>

        {/* Full-Width 1px Hairline Divider */}
        <div className="my-12 lg:my-16 border-b border-black/10" />

        {/* Bottom 5-Column Studio Row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 items-start">
          <div className="text-[12px] uppercase tracking-[0.12em] text-[#635A51]">
            Web design for
            <br />
            US home services
          </div>

          <div className="hidden lg:block" aria-hidden="true" />

          <div className="lg:col-span-2 space-y-10">
            <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#1B1714] max-w-xl">
              Most homeowners judge your crew within three seconds on a phone.
              We combine boutique editorial authority with instant click-to-call,
              verified Google reviews, and crisp quote capture—so high-ticket
              jobs call you first.
            </p>

            <div className="border-b border-black/10">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="border-t border-black/10 py-5 grid grid-cols-[34px_1fr] gap-4 items-start"
                >
                  <span className="font-mono text-[11px] tabular-nums text-[#B86B35] pt-0.5">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-[14px] font-medium text-[#1B1714]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.58] text-[#635A51]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex lg:justify-end">
            <DualArrowLink
              href="#pricing"
              label="See pricing"
              className="text-[13px] text-[#1B1714]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
