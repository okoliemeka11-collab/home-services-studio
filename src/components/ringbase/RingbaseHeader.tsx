"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { RingbaseLogo } from "./RingbaseLogo";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

const NAV_LINKS = [
  { label: "Plumbing", href: "/preview/demo-plumbing" },
  { label: "HVAC", href: "/preview/demo-hvac" },
  { label: "Roofing", href: "/preview/demo-roofing" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export function RingbaseHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      {/* S1 Tier 1: Utility Bar (44px, scrolls out of view naturally) */}
      <div className="hidden md:block bg-white border-b border-[#ECEEF0]">
        <div className="mx-auto flex h-[44px] max-w-[1400px] items-center justify-between px-6 text-[13px] text-[#3A3F45]">
          <a
            href="#demos"
            className="hover:text-[#111315] transition-colors truncate"
          >
            <strong className="font-semibold text-[#111315]">
              Live in 48 Hours:
            </strong>{" "}
            <span className="hidden lg:inline">
              Inspect 3 working mobile trade websites today
            </span>
            <span className="lg:hidden">3 live trade demos</span>
          </a>
          <div className="flex items-center gap-4 shrink-0">
            <span className="font-semibold text-[#111315]">
              $450 Flat + $49/mo
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              |
            </span>
            <span>All Over Email</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              |
            </span>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=okoli.emeka11%40gmail.com&su=Ringbase%20Website%20Question"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#111315] hover:text-[#D94E28] transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>

      {/* S1 Tier 2: Sticky 70px Primary Nav */}
      <header
        className={`sticky top-0 z-40 h-[70px] w-full bg-white transition-shadow duration-200 ${
          scrolled ? "shadow-[0_4px_20px_rgba(17,19,21,0.07)] border-b border-[#ECEEF0]" : ""
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link
              href="/"
              aria-label="Ringbase home"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28] rounded-md shrink-0"
            >
              <RingbaseLogo variant="dark" />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((item) =>
                item.href.startsWith("#") ? (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-[15px] font-medium text-[#111315] hover:text-[#D94E28] transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[15px] font-medium text-[#111315] hover:text-[#D94E28] transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="inline-flex h-[42px] items-center justify-center rounded-[6px] bg-[#D94E28] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#BF401E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28] focus-visible:ring-offset-2 cursor-pointer"
            >
              Get Free Preview
            </button>
          </div>

          {/* Mobile + Tablet continuous controls (>=44px tap targets) */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="inline-flex h-[44px] items-center justify-center rounded-[6px] bg-[#D94E28] px-4 text-[13px] font-semibold text-white hover:bg-[#BF401E] transition-colors cursor-pointer"
            >
              Get Preview
            </button>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[6px] border border-[#D8DCE0] text-[#111315] hover:bg-[#F5F6F7] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden bg-[#111315]/50 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="ml-auto flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5 border-b border-[#ECEEF0]">
              <RingbaseLogo variant="dark" />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[6px] border border-[#D8DCE0] text-[#111315] hover:bg-[#F5F6F7] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 py-6">
              {NAV_LINKS.map((item) =>
                item.href.startsWith("#") ? (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[6px] px-3 py-3 text-[16px] font-medium text-[#111315] hover:bg-[#F5F6F7]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-[6px] px-3 py-3 text-[16px] font-medium text-[#111315] hover:bg-[#F5F6F7]"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=okoli.emeka11%40gmail.com&su=Ringbase%20Website%20Question"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="rounded-[6px] px-3 py-3 text-[16px] font-medium text-[#4A5058] hover:bg-[#F5F6F7]"
              >
                Email Us
              </a>
            </nav>
            <div className="mt-auto pt-4 border-t border-[#ECEEF0]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openPreviewRequestModal();
                }}
                className="w-full h-[48px] rounded-[6px] bg-[#D94E28] text-[15px] font-semibold text-white hover:bg-[#BF401E] transition-colors cursor-pointer"
              >
                Get Free Preview
              </button>
              <p className="mt-3 text-center text-[12px] text-[#5A626A]">
                Preview first. $450 flat + $49/mo.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
