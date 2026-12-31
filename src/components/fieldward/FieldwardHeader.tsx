"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { FieldwardLogo } from "./FieldwardLogo";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";
import { buildStripePaymentUrl } from "@/lib/stripe-links";

const NAV_LINKS = [
  { label: "Trades", href: "#trades" },
  { label: "Live Demos", href: "#live-demos" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export function FieldwardHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const setupUrl = buildStripePaymentUrl("setup", { slug: "fieldward-direct" });

  useEffect(() => {
    setMounted(true);
    const updateScroll = () => {
      setScrolled(window.scrollY >= 520);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    const interval = window.setInterval(updateScroll, 250);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    setTimeout(() => closeBtnRef.current?.focus(), 20);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      triggerBtnRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] ${
          scrolled
            ? "bg-white border-b border-[#E4E2DC] shadow-[0_6px_24px_rgba(14,17,22,0.06)]"
            : "bg-gradient-to-b from-[#0E1116]/70 via-[#0E1116]/30 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
          {/* Left: Brand Mark + (Hero state: 5 nav links) */}
          <div className="flex items-center gap-8">
            <Link
              href="#top"
              aria-label="Fieldward home"
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2546F0] rounded-sm"
            >
              <FieldwardLogo variant={scrolled ? "dark" : "light"} />
            </Link>

            {!scrolled && (
              <nav
                aria-label="Primary navigation"
                className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-white/95"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="whitespace-nowrap transition-opacity hover:opacity-75"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => openPreviewRequestModal()}
                  className="whitespace-nowrap transition-opacity hover:opacity-75 cursor-pointer"
                >
                  Why Fieldward
                </button>
              </nav>
            )}
          </div>

          {/* Right: Morphs from subtle utility links -> Dual Pill CTAs (M1 Square pattern) */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {!scrolled ? (
              <>
                <a
                  href="mailto:okoli.emeka11@gmail.com"
                  className="hidden md:inline-flex items-center whitespace-nowrap text-[14px] font-medium text-white/90 hover:text-white transition-colors min-h-[44px] px-1"
                >
                  Email Us
                </a>
                <button
                  type="button"
                  onClick={() => openPreviewRequestModal()}
                  className="hidden md:inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-5 h-[42px] text-[13.5px] font-semibold text-[#0E1116] transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  Get Preview
                </button>
              </>
            ) : (
              <>
                <a
                  href={setupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#2546F0] bg-white px-4 h-[44px] text-[13.5px] font-semibold text-[#2546F0] transition-colors hover:bg-[#F2F5FF]"
                >
                  Ready? Pay $450
                </a>
                <button
                  type="button"
                  onClick={() => openPreviewRequestModal()}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#2546F0] px-4 sm:px-5 h-[44px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1B35C9] cursor-pointer"
                >
                  <span className="hidden sm:inline">Get Free Preview</span>
                  <span className="sm:hidden">Free Preview</span>
                </button>
              </>
            )}

            <button
              ref={triggerBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex lg:hidden h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? "border border-[#E4E2DC] bg-white text-[#0E1116] hover:bg-[#F7F6F2]"
                  : "border border-white/30 bg-[#0E1116]/30 text-white hover:bg-[#0E1116]/55"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Drawer rendered in a document.body portal to avoid compositing/clip issues over video */}
      {mounted && menuOpen
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Fieldward mobile navigation"
              className="fixed inset-0 z-[200] flex justify-end bg-[#0E1116]/80 lg:hidden"
              onClick={() => setMenuOpen(false)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex h-full w-full max-w-[340px] flex-col justify-between bg-[#0E1116] p-6 text-white shadow-2xl border-l border-white/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <FieldwardLogo variant="light" />
                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={() => setMenuOpen(false)}
                      aria-label="Close navigation menu"
                      className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <nav aria-label="Mobile links" className="mt-8 flex flex-col">
                    {NAV_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="border-b border-white/10 py-4 text-[18px] font-semibold text-white/95 hover:text-[#C8F31D] transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                    <a
                      href="mailto:okoli.emeka11@gmail.com"
                      onClick={() => setMenuOpen(false)}
                      className="border-b border-white/10 py-4 text-[16px] font-medium text-white/75 hover:text-white transition-colors"
                    >
                      okoli.emeka11@gmail.com
                    </a>
                  </nav>
                </div>

                <div className="space-y-3 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      openPreviewRequestModal();
                    }}
                    className="flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#2546F0] px-6 text-[15px] font-semibold text-white hover:bg-[#1B35C9] transition-colors cursor-pointer"
                  >
                    Get Free Preview
                  </button>
                  <a
                    href={setupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[50px] w-full items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 text-[15px] font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    Ready? Pay $450
                  </a>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
