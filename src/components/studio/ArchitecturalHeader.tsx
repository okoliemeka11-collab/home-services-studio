"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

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

/**
 * M6 — Smart Fixed Header (is-light over hero -> opaque #FFFFFF past threshold;
 *      hides -translate-y-full when scrolling DOWN past 180px, reveals reliably on scroll UP or y<=180)
 * M7 — Dot-Menu Hover Tracking (active dot + sibling opacity dimming)
 */
export function ArchitecturalHeader() {
  const [pastHero, setPastHero] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastYRef = useRef(0);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const syncScroll = () => {
      const y =
        window.__lenis?.scroll ??
        window.scrollY ??
        document.documentElement.scrollTop ??
        0;
      const threshold = 420;
      setPastHero(y >= threshold);

      const delta = y - lastYRef.current;
      if (y <= 160) {
        setHidden(false);
      } else if (delta > 4) {
        setHidden(true);
        const active = document.activeElement as HTMLElement | null;
        if (active && active.closest(".js-header")) {
          active.blur();
        }
      } else if (delta < -0.5) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    const onScrollTop = () => {
      const y =
        window.__lenis?.scroll ??
        window.scrollY ??
        document.documentElement.scrollTop ??
        0;
      setHidden(false);
      if (y <= 12) {
        setPastHero(false);
        lastYRef.current = 0;
      }
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("studio:scroll-top", onScrollTop);
    const checkId = setInterval(() => {
      if (window.__lenis) {
        window.__lenis.on("scroll", syncScroll);
        clearInterval(checkId);
      }
    }, 150);

    return () => {
      clearInterval(checkId);
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("studio:scroll-top", onScrollTop);
      window.__lenis?.off("scroll", syncScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setTimeout(() => menuBtnRef.current?.focus(), 20);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [menuOpen]);

  const handleGoTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    setHidden(false);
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

  const isLightMode = pastHero || menuOpen;
  const shouldHide = hidden && !menuOpen;

  return (
    <>
      <header
        data-scrolled={shouldHide ? "true" : "false"}
        data-mode={isLightMode ? "gradient" : "light"}
        style={{
          transform: shouldHide ? "translateY(calc(-100% - 8px))" : "translateY(0%)",
        }}
        className={`js-header fixed top-0 inset-x-0 z-50 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          shouldHide ? "is-scrolled pointer-events-none" : ""
        } ${
          isLightMode
            ? "bg-white text-[#1B1714] border-b border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
            : "bg-transparent text-white border-b border-transparent"
        }`}
      >
        {/* Subtle dark top scrim ONLY while transparent over the hero */}
        {!isLightMode && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28"
            style={{
              background:
                "linear-gradient(to bottom, rgba(18,14,11,0.68) 0%, rgba(18,14,11,0.28) 62%, rgba(18,14,11,0) 100%)",
            }}
          />
        )}

        {/* Desktop: Strict 5-Column Architectural Grid with M7 dot-menu */}
        <div className="hidden lg:grid grid-cols-5 gap-6 px-6 lg:px-10 py-4 items-start text-[13px] leading-[1.4]">
          <div>
            <a
              href="#top"
              onClick={handleGoTop}
              className="font-medium hover:opacity-65 transition-opacity"
            >
              Emeka Okoli
            </a>
          </div>

          <div className="flex items-start">
            <a
              href="#top"
              onClick={handleGoTop}
              aria-label="Emeka Okoli Studio — Back to top"
              className="hover:opacity-65 transition-opacity"
            >
              <EmekaMonogram className="w-[22px] h-[22px]" />
            </a>
          </div>

          <nav
            aria-label="Primary navigation"
            className="dot-menu flex flex-col items-start gap-0.5"
          >
            <a href="#makeovers" className="dot-menu__item">
              Makeovers
            </a>
            <a href="#approach" className="dot-menu__item">
              Approach
            </a>
            <a href="#pricing" className="dot-menu__item">
              Pricing
            </a>
            <a href="#studio-note" className="dot-menu__item">
              Studio
            </a>
          </nav>

          <div className="flex flex-col items-start gap-0.5 opacity-85">
            <span>US Home Services</span>
            <span>100% Async Studio</span>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                openPreviewRequestModal({
                  subject: "Free Website Preview Request",
                })
              }
              className="arrow-button uline inline-flex items-center gap-2 font-medium cursor-pointer bg-transparent border-0 p-0"
            >
              <span className="arrow-slot arrow-in" aria-hidden="true">
                →
              </span>
              <span className="arrow-label">Request Preview</span>
              <span className="arrow-slot arrow-out" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Header */}
        <div className="flex lg:hidden items-center justify-between gap-3 px-5 py-3.5 text-[13px]">
          <a
            href="#top"
            onClick={handleGoTop}
            className="flex items-center gap-2.5 font-medium shrink-0"
          >
            <EmekaMonogram className="w-[20px] h-[20px]" />
            <span>Emeka Okoli</span>
          </a>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openPreviewRequestModal({
                  subject: "Free Website Preview Request",
                });
              }}
              className="font-medium underline underline-offset-4 whitespace-nowrap text-[12px] cursor-pointer bg-transparent border-0 p-0"
            >
              Preview →
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="font-mono text-[11px] uppercase tracking-[0.12em] border border-current/40 px-2.5 py-1 cursor-pointer bg-transparent"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Fullscreen Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="fixed inset-0 z-40 lg:hidden bg-white text-[#1B1714] pt-24 px-6 pb-10 flex flex-col justify-between"
          >
            <div className="flex flex-col border-b border-black/10">
              {[
                { label: "Makeovers", href: "#makeovers", num: "01" },
                { label: "Approach", href: "#approach", num: "02" },
                { label: "Pricing", href: "#pricing", num: "03" },
                { label: "Studio", href: "#studio-note", num: "04" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-t border-black/10 py-5 flex items-baseline justify-between font-serif text-[34px] font-light uppercase tracking-[-0.01em]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[12px] text-[#B86B35]">
                    {item.num}
                  </span>
                </a>
              ))}
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openPreviewRequestModal({
                    subject: "Free Website Preview Request",
                  });
                }}
                className="flex items-center justify-center gap-2 w-full bg-[#1B1714] text-white py-4 text-[13px] font-medium uppercase tracking-[0.08em] cursor-pointer"
              >
                <span>Request Your Free Preview</span>
                <span aria-hidden="true">→</span>
              </button>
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
