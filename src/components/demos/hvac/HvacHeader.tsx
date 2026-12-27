"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";

/**
 * S1–S3 — Top white Phoenix heat-dispatch bar + Morphing Floating Pill Navbar
 * Transparent white over #000000 hero at y=0 -> floating rounded-2xl #FFFFFF pill bar past 120px!
 */
export function HvacHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const y = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        window.__lenis?.scroll || 0
      );
      setScrolled(y > 96);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("hashchange", sync);
    const id = setInterval(() => {
      if (window.__lenis) {
        window.__lenis.on("scroll", sync);
        clearInterval(id);
      }
    }, 150);
    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("hashchange", sync);
      window.__lenis?.off("scroll", sync);
    };
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <PreviewBanner businessName="Summit Air & Heating" isDemo />

      {/* S1 — Crisp white Phoenix Dispatch Bar (collapses smoothly on scroll) */}
      <div
        className={`bg-white text-[#1F1F1F] border-b border-black/10 overflow-hidden transition-all duration-300 ${
          scrolled ? "max-h-0 opacity-0 border-b-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-10 flex items-center justify-center gap-3 text-[12px] sm:text-[13px]">
          <span className="font-mono font-bold text-[#F94F00] uppercase tracking-wider shrink-0">
            112° Ready
          </span>
          <span className="truncate">
            2-Hour Same-Day Phoenix AC Dispatch · AZ ROC #319842 · No-Commission Techs
          </span>
          <a
            href="tel:+16025550172"
            className="hidden sm:inline-flex items-center rounded-full border border-black/20 px-3 py-0.5 text-[11px] font-semibold hover:bg-black/5 shrink-0"
          >
            (602) 555-0172
          </a>
        </div>
      </div>

      {/* S2 — Morphing Floating Pill Navbar */}
      <div
        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "px-3 sm:px-6 pt-3" : "px-0 pt-0"
        }`}
      >
        <div
          data-morphed={scrolled ? "true" : "false"}
          className={`js-span-navbar mx-auto flex items-center justify-between gap-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-[1200px] h-[66px] sm:h-[70px] px-5 sm:px-7 rounded-2xl bg-white/98 backdrop-blur-md text-[#1F1F1F] shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-black/10"
              : "max-w-[1280px] h-[72px] px-5 sm:px-8 rounded-none bg-transparent text-white"
          }`}
        >
          <Link
            href="#top"
            className="font-span text-[19px] sm:text-[21px] font-bold tracking-[0.16em] uppercase shrink-0"
          >
            Summit
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[14px] font-medium"
          >
            <a href="#systems" className="hover:opacity-65 transition-opacity">
              Systems
            </a>
            <a href="#telemetry" className="hover:opacity-65 transition-opacity">
              Why Summit?
            </a>
            <a href="#compare" className="hover:opacity-65 transition-opacity">
              Compare
            </a>
            <a href="#areas" className="hover:opacity-65 transition-opacity">
              Phoenix Area
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-[#F94F00] text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-[#DF4700] hover:-translate-y-0.5 transition-all duration-200"
            >
              Book Same-Day AC
            </a>
          </div>

          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <a
              href="#quote"
              className="rounded-full bg-[#F94F00] text-white px-4 py-2 text-[12px] font-semibold"
            >
              Book AC
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                scrolled ? "border-black/20 text-[#1F1F1F]" : "border-white/30 text-white"
              }`}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mx-3 mt-2 rounded-2xl bg-white text-[#1F1F1F] border border-black/10 shadow-xl p-5 space-y-2">
          {[
            { label: "Systems", href: "#systems" },
            { label: "Why Summit?", href: "#telemetry" },
            { label: "Compare", href: "#compare" },
            { label: "Phoenix Area", href: "#areas" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-[15px] font-medium border-b border-black/5"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+16025550172"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-black text-white py-3 text-[14px] font-semibold"
          >
            <Phone className="h-4 w-4" />
            Call (602) 555-0172
          </a>
        </div>
      )}
    </header>
  );
}
