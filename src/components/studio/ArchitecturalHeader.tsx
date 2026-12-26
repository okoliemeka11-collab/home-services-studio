"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

/** Original minimal geometric EO monogram (Emeka Okoli) */
export function EmekaMonogram({ className = "" }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10.25" stroke="currentColor" strokeWidth="1.2" />
      <line x1="7.5" y1="8.25" x2="12" y2="8.25" stroke="currentColor" strokeWidth="1.2" />
      <line x1="7.5" y1="12" x2="11.2" y2="12" stroke="currentColor" strokeWidth="1.2" />
      <line x1="7.5" y1="15.75" x2="12" y2="15.75" stroke="currentColor" strokeWidth="1.2" />
      <line x1="7.5" y1="8.25" x2="7.5" y2="15.75" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="15.5" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ArchitecturalHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 48);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const isLightBar = scrolled || menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 ${
          isLightBar
            ? "bg-[#FAF9F6] text-[#1B1714] border-b border-[#E5E0D8] py-3.5"
            : "bg-transparent text-white py-5 lg:py-6"
        }`}
      >
        {!isLightBar && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-28"
            style={{
              background:
                "linear-gradient(to bottom, rgba(18,14,11,0.68) 0%, rgba(18,14,11,0.32) 60%, rgba(18,14,11,0) 100%)",
            }}
          />
        )}

        {/* Desktop: Strict 5-Column Architectural Grid */}
        <div className="hidden lg:grid grid-cols-5 gap-6 px-6 lg:px-10 items-start text-[13px] leading-[1.38] tracking-[0.005em]">
          <div>
            <Link
              href="/"
              className="font-medium hover:opacity-70 transition-opacity"
            >
              Emeka Okoli
            </Link>
          </div>

          <div className="flex items-start">
            <Link
              href="/"
              aria-label="Emeka Okoli Studio"
              className="hover:opacity-70 transition-opacity"
            >
              <EmekaMonogram className="w-[22px] h-[22px]" />
            </Link>
          </div>

          <nav className="flex flex-col items-start gap-0.5">
            <a href="#makeovers" className="hover:opacity-65 transition-opacity">
              Makeovers
            </a>
            <a href="#approach" className="hover:opacity-65 transition-opacity">
              Approach
            </a>
            <a href="#pricing" className="hover:opacity-65 transition-opacity">
              Pricing
            </a>
          </nav>

          <div className="flex flex-col items-start gap-0.5 opacity-90">
            <span>US Home Services</span>
            <span>100% Async Studio</span>
          </div>

          <div className="flex justify-end">
            <a
              href="mailto:okoli.emeka11@gmail.com?subject=Free%20Website%20Preview%20Request"
              className="arch-link font-medium"
            >
              <span>Request Preview</span>
              <span className="arch-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Mobile & Tablet Bar with real navigation toggle */}
        <div className="flex lg:hidden items-center justify-between gap-3 px-5 text-[13px]">
          <Link href="/" className="flex items-center gap-2.5 font-medium shrink-0">
            <EmekaMonogram className="w-[20px] h-[20px]" />
            <span>Emeka Okoli</span>
          </Link>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href="mailto:okoli.emeka11@gmail.com?subject=Free%20Website%20Preview%20Request"
              className="font-medium underline underline-offset-4 whitespace-nowrap text-[12px]"
            >
              Preview →
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="font-mono text-[11px] uppercase tracking-[0.12em] border border-current/40 px-2.5 py-1 cursor-pointer"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="fixed inset-0 z-40 lg:hidden bg-[#FAF9F6] text-[#1B1714] pt-24 px-6 pb-10 flex flex-col justify-between"
          >
            <div className="flex flex-col border-b border-[#E5E0D8]">
              {[
                { label: "Makeovers", href: "#makeovers", num: "01" },
                { label: "Approach", href: "#approach", num: "02" },
                { label: "Pricing", href: "#pricing", num: "03" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-t border-[#E5E0D8] py-5 flex items-baseline justify-between font-serif text-[36px] font-light uppercase tracking-[-0.01em]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[12px] text-[#B86B35]">
                    {item.num}
                  </span>
                </a>
              ))}
            </div>

            <div className="space-y-4">
              <a
                href="mailto:okoli.emeka11@gmail.com?subject=Free%20Website%20Preview%20Request"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-[#1B1714] text-[#FAF9F6] py-4 text-[13px] font-medium uppercase tracking-[0.08em]"
              >
                <span>Request Your Free Preview</span>
                <span aria-hidden="true">→</span>
              </a>
              <p className="text-[12px] text-[#635A51] text-center">
                okoli.emeka11@gmail.com · 100% Async
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
