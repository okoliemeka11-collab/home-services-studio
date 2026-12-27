"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EmekaMonogram } from "@/components/studio/ArchitecturalHeader";
import { DualArrowLink } from "@/components/motion/MotionPrimitives";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

/**
 * M17 — Footer Curtain Parallax Reveal (sits beneath z-10 content sheet, scrubbing y: -50 -> 0)
 * M18 — Back to top Lenis weighted smooth return synced with header visibility
 */
export function StudioFooter() {
  const [timeStr, setTimeStr] = useState("");
  const footerWrapRef = useRef<HTMLDivElement>(null);
  const footerInnerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "America/Chicago",
        })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrap = footerWrapRef.current;
    const inner = footerInnerRef.current;
    if (!wrap || !inner) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: 24, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top 95%",
            end: "top 65%",
            scrub: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  const handleBackToTop = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(0, {
        duration: 0.9,
        force: true,
        onComplete: () => window.dispatchEvent(new Event("studio:scroll-top")),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.dispatchEvent(new Event("studio:scroll-top"));
    }
  };

  return (
    <div
      ref={footerWrapRef}
      className="relative z-20 overflow-hidden bg-[#2B2520]"
    >
      <footer
        ref={footerInnerRef}
        className="js-footer bg-[#2B2520] text-[#DFD7CE] pt-16 sm:pt-20 pb-10 sm:pb-12 will-change-transform"
      >
        <div className="px-5 sm:px-6 lg:px-10">
          {/* Top Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-start pb-14 border-b border-white/15">
            <div>
              <a
                href="#top"
                onClick={handleBackToTop}
                className="font-medium text-[#FAF9F6] hover:opacity-75 transition-opacity text-[15px]"
              >
                Emeka Okoli
              </a>
              <p className="text-[12px] text-[#C8BEB3] mt-1">
                Websites for US Home Services
              </p>
            </div>

            <div className="hidden lg:flex items-start text-[#FAF9F6]">
              <EmekaMonogram className="w-[24px] h-[24px]" />
            </div>

            <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

            <div className="sm:text-right relative z-10">
              <p className="text-[12px] text-[#C8BEB3] mb-1">Work together?</p>
              <DualArrowLink
                onClick={() =>
                  openPreviewRequestModal({
                    subject: "Start My Website Makeover",
                  })
                }
                label="Contact"
                className="relative z-10 text-[14px] text-[#FAF9F6]"
              />
            </div>
          </div>

          {/* Middle 4-Column Info Row */}
          <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[13px] leading-[1.7]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158] mb-3">
                Contact
              </p>
              <a
                href="mailto:okoli.emeka11@gmail.com"
                className="block text-[#FAF9F6] hover:text-[#E2BC9D] transition-colors"
              >
                okoli.emeka11@gmail.com
              </a>
              <span className="font-mono text-[11px] tabular-nums text-[#C8BEB3]">
                US Central · {timeStr || "—"}
              </span>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158] mb-3">
                Sitemap
              </p>
              <nav className="flex flex-col items-start gap-0.5">
                <a href="#top" className="hover:text-[#FAF9F6] transition-colors">
                  Home
                </a>
                <a href="#approach" className="hover:text-[#FAF9F6] transition-colors">
                  Approach
                </a>
                <a href="#makeovers" className="hover:text-[#FAF9F6] transition-colors">
                  Makeovers
                </a>
                <a href="#pricing" className="hover:text-[#FAF9F6] transition-colors">
                  Pricing
                </a>
              </nav>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158] mb-3">
                Live Demos
              </p>
              <nav className="flex flex-col items-start gap-0.5">
                <Link href="/preview/demo-plumbing" className="hover:text-[#FAF9F6] transition-colors">
                  Red River Plumbing
                </Link>
                <Link href="/preview/demo-roofing" className="hover:text-[#FAF9F6] transition-colors">
                  Front Range Roofing
                </Link>
                <Link href="/preview/demo-hvac" className="hover:text-[#FAF9F6] transition-colors">
                  Summit Air &amp; Heating
                </Link>
              </nav>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158] mb-3">
                Terms
              </p>
              <p className="text-[12px] text-[#DFD7CE] leading-relaxed">
                $450 flat setup · $49/month hosting &amp; edits. 100% domain
                ownership stays in your own registrar account. Cancel anytime.
              </p>
            </div>
          </div>

          {/* Bottom Bar + M18 Back to Top */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#C8BEB3]">
            <span>© {new Date().getFullYear()} Emeka Okoli</span>
            <span>100% Async · US Home Services</span>
            <button
              type="button"
              onClick={() => handleBackToTop()}
              className="text-[#FAF9F6] hover:text-[#E2BC9D] transition-colors cursor-pointer font-medium"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
