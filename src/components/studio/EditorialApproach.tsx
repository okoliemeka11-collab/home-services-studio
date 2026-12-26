"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Free Live Preview First",
    detail:
      "Send your business name or current URL. We audit your mobile drop-off points and deliver a live, clickable preview built for your trade—at zero cost upfront.",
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

export function EditorialApproach() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      id="approach"
      className="scroll-mt-20 bg-[#FAF9F6] text-[#1B1714] border-t border-[#E5E0D8] pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      <div className="px-5 sm:px-6 lg:px-10">
        {/* Top 5-Column Manifesto Row (ALWAYS visible — gentle subtle settle on scroll) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <div className="text-[12px] uppercase tracking-[0.14em] text-[#635A51] pt-2">
            Approach
          </div>

          <div className="hidden lg:block" aria-hidden="true" />

          <div className="lg:col-span-3">
            <motion.h2
              initial={{ opacity: 0.92, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-light uppercase text-[clamp(2.15rem,4.6vw,4.35rem)] leading-[0.98] tracking-[-0.015em] text-[#1B1714] text-balance"
            >
              Craftsmanship deserves a website that matches the work you deliver.
            </motion.h2>
          </div>
        </div>

        {/* Lower Asymmetric 5-Column Editorial Spread */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-6 items-start">
          {/* Cols 1–2: Portrait Materiality Photography with Scroll Parallax */}
          <div className="lg:col-span-2">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE5DD]"
            >
              <motion.img
                style={{ y: imageY, scale: 1.1 }}
                src="/studio/editorial-craft-detail.jpg"
                alt="Architectural travertine stone, brushed brass plumbing fixture, and white oak cabinetry in sunlight"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4 text-[12px] text-[#635A51]">
              <span>Detail &amp; materiality</span>
              <span className="font-mono tabular-nums">01 — Standard</span>
            </div>
          </div>

          {/* Col 3: Deliberate Architectural Breathing Room */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Cols 4–5: Async Positioning + Hairline Process Ledger */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#1B1714] max-w-xl">
              Most homeowners judge your crew within three seconds on a phone.
              We pair boutique editorial authority with instant click-to-call,
              verified Google reviews, and crisp quote capture—so high-ticket
              jobs call you first.
            </p>

            <div className="mt-12 border-b border-[#E5E0D8]">
              {PROCESS_STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0.9, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-t border-[#E5E0D8] py-6 grid grid-cols-[36px_1fr] gap-4 items-start"
                >
                  <span className="font-mono text-[11px] tabular-nums text-[#B86B35] pt-1">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-medium text-[#1B1714]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#635A51]">
                      {step.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#pricing"
                className="arch-link text-[13px] font-medium text-[#1B1714]"
              >
                <span>See transparent pricing</span>
                <span className="arch-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
