"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";

export function PlumbingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const y =
        window.__lenis?.scroll ??
        window.scrollY ??
        document.documentElement.scrollTop ??
        0;
      setScrolled(y > 60);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    const id = setInterval(() => {
      if (window.__lenis) {
        window.__lenis.on("scroll", sync);
        clearInterval(id);
      }
    }, 150);
    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", sync);
      window.__lenis?.off("scroll", sync);
    };
  }, []);

  return (
    <header
      data-collapsed={scrolled ? "true" : "false"}
      className="fixed top-0 inset-x-0 z-50"
    >
      {/* Auto-strippable Studio Preview Banner */}
      <PreviewBanner businessName="Red River Plumbing & Drain" isDemo />

      {/* Q1 — Deep River Slate Dispatch Bar (collapses smoothly past 60px scroll) */}
      <div
        className={`bg-[#144F54] text-white overflow-hidden transition-all duration-300 ease-out ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-10 sm:h-11 flex items-center justify-center text-center text-[12px] sm:text-[13px] tracking-[0.01em]">
          <p className="truncate">
            &ldquo;Best plumbing crew in Austin — on-time, spotless, and flat-rate.&rdquo;
            <span className="hidden sm:inline text-white/80 ml-2">
              — 4.9★ across 312+ homes · TX License #M-41892
            </span>
          </p>
        </div>
      </div>

      {/* Q1 — White Sticky Nav Bar */}
      <div
        className={`bg-white/98 backdrop-blur-md text-[#0B0D0E] border-b transition-colors duration-300 ${
          scrolled ? "border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]" : "border-black/5"
        }`}
      >
        <div className="mx-auto max-w-[1088px] px-4 sm:px-6 h-[72px] sm:h-[78px] flex items-center justify-between gap-4">
          <Link
            href="#top"
            className="font-quilt text-[22px] sm:text-[25px] font-medium tracking-[-0.03em] text-[#0B0D0E] shrink-0"
          >
            Red River
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[14px] text-[#0B0D0E]/85"
          >
            <a href="#systems" className="hover:text-[#0B0D0E] transition-colors">
              Systems
            </a>
            <a href="#how-it-works" className="hover:text-[#0B0D0E] transition-colors">
              How It Works
            </a>
            <a href="#reviews" className="hover:text-[#0B0D0E] transition-colors">
              Reviews
            </a>
            <a href="#guarantee" className="hover:text-[#0B0D0E] transition-colors">
              Guarantee
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href="tel:+15125550194"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0B0D0E] hover:opacity-65 transition-opacity px-2"
            >
              <Phone className="h-3.5 w-3.5" />
              (512) 555-0194
            </a>
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-[#0B0D0E] text-white px-6 py-2.5 text-[14px] font-medium hover:bg-[#2B2E30] transition-colors duration-300"
            >
              Book Dispatch
            </a>
          </div>

          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-[#0B0D0E] text-white px-4 py-2 text-[12px] font-medium"
            >
              Book
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#0B0D0E]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {menuOpen && (
          <div className="sm:hidden border-t border-black/10 bg-white px-5 py-5 space-y-3">
            {[
              { label: "Systems", href: "#systems" },
              { label: "How It Works", href: "#how-it-works" },
              { label: "Reviews", href: "#reviews" },
              { label: "Guarantee", href: "#guarantee" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-[16px] font-medium text-[#0B0D0E] border-b border-black/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+15125550194"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#144F54] text-white py-3 text-[14px] font-medium"
            >
              <Phone className="h-4 w-4" />
              Call (512) 555-0194
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
