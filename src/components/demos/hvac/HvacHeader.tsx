"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";

/**
 * S1–S3 — Static white Phoenix heat-dispatch bar + Morphing Floating Pill Navbar
 * Transparent white over #000000 hero at y=0 -> standalone floating rounded-2xl #FFFFFF pill bar past 96px.
 */
export function HvacHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const y =
        window.__lenis?.scroll ??
        window.scrollY ??
        document.documentElement.scrollTop ??
        0;
      if (y <= 12) {
        setScrolled(false);
      } else if (y > 96) {
        setScrolled(true);
      }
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

  const navContent = (isMorphed: boolean) => (
    <div
      data-morphed={isMorphed ? "true" : "false"}
      className={`js-span-navbar mx-auto flex items-center justify-between gap-4 ${
        isMorphed
          ? "max-w-[1200px] h-[64px] sm:h-[68px] px-5 sm:px-7 rounded-2xl bg-white text-[#1F1F1F] shadow-[0_12px_40px_rgba(0,0,0,0.14)] border border-black/10"
          : "max-w-[1280px] h-[72px] px-5 sm:px-8 bg-transparent text-white"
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
        className="hidden lg:flex items-center gap-7 text-[14px] font-medium whitespace-nowrap"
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

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <a
          href="#quote"
          className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#F94F00] text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-[#DF4700] hover:-translate-y-0.5 transition-all duration-200"
        >
          Book Same-Day AC
        </a>
        <a
          href="#quote"
          className="inline-flex sm:hidden rounded-full bg-[#F94F00] text-white px-4 py-2 text-[12px] font-semibold"
        >
          Book AC
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={`flex lg:hidden h-9 w-9 items-center justify-center rounded-full border cursor-pointer ${
            isMorphed
              ? "border-black/20 text-[#1F1F1F]"
              : "border-white/35 text-white"
          }`}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* S1 — Static crisp white Phoenix Dispatch Bar (scrolls cleanly out of view) */}
      <div className="bg-white text-[#1F1F1F] border-b border-black/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-10 flex items-center justify-center gap-2.5 sm:gap-3 text-[12px] sm:text-[13px]">
          <span className="font-mono font-bold text-[#F94F00] uppercase tracking-wider shrink-0">
            112° Ready
          </span>
          <span className="lg:hidden whitespace-nowrap">
            2-Hr Phoenix AC Dispatch · ROC #319842
          </span>
          <span className="hidden lg:inline whitespace-nowrap">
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

      {/* S2 — Navbar: transparent over hero at y=0, standalone solid white floating pill when scrolled */}
      <header
        className={
          scrolled
            ? "fixed top-3 inset-x-3 sm:inset-x-6 z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "relative z-50 -mb-[72px] transition-none"
        }
      >
        {navContent(scrolled)}

        {menuOpen && (
          <div className="lg:hidden mx-auto max-w-[1200px] mt-2 rounded-2xl bg-white text-[#1F1F1F] border border-black/10 shadow-2xl p-5 space-y-2 relative z-50">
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

      {/* Dimmed click-to-close backdrop behind mobile menu */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs lg:hidden"
        />
      )}
    </>
  );
}
