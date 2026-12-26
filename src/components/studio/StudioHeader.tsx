"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function StudioHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#E6E1D8]"
          : "bg-[#F9F8F6]"
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4">
        <Link href="/" className="leading-[1.3] min-w-0">
          <span className="block text-[13px] sm:text-[14px] font-medium tracking-[0.005em] text-[#141C18]">
            <span className="sm:hidden">Emeka Okoli</span>
            <span className="hidden sm:inline">The web studio of Emeka Okoli</span>
          </span>
          <span className="block text-[11px] sm:text-[13px] font-normal text-[#5C6560]">
            <span className="sm:hidden">Home service websites</span>
            <span className="hidden sm:inline">Websites for US home service pros</span>
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <nav className="hidden md:flex items-center gap-6 text-[14px] text-[#141C18]">
            <a
              href="#makeovers"
              className="hover:opacity-55 transition-opacity"
            >
              Makeovers
            </a>
            <a href="#offer" className="hover:opacity-55 transition-opacity">
              Process
            </a>
            <a href="#pricing" className="hover:opacity-55 transition-opacity">
              Pricing
            </a>
          </nav>

          <a
            href="mailto:okoli.emeka11@gmail.com?subject=Free%20Website%20Preview%20Request"
            className="studio-pill-cta h-8 px-3.5 sm:px-4 text-[12px] sm:text-[13px] whitespace-nowrap"
          >
            <span className="cta-inner">
              <span aria-hidden="true" className="cta-arrow-in">
                →
              </span>
              <span className="cta-copy">Request preview</span>
              <span aria-hidden="true" className="cta-arrow-out">
                →
              </span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
