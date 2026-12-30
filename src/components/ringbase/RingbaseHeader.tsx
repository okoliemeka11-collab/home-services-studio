"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { RingbaseLogo } from "./RingbaseLogo";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

const NAV_LINKS = [
  { label: "Demos", href: "#demos" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Compare", href: "#compare" },
  { label: "Pricing", href: "#pricing" },
];

export function RingbaseHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
      <header
        className={`sticky top-0 z-40 h-16 w-full transition-[background-color,border-color,backdrop-filter] duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-[#E4E2DC]"
            : "bg-white border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Ringbase home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-md"
          >
            <RingbaseLogo variant="dark" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=okoli.emeka11%40gmail.com&su=Question%20about%20Ringbase"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
            >
              Email Us
            </a>
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#EA580C] px-4 text-sm font-semibold text-white transition-[background-color,transform,box-shadow] duration-150 hover:bg-[#C2410C] hover:-translate-y-px hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 cursor-pointer"
            >
              Get Free Preview
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => openPreviewRequestModal()}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#EA580C] px-3.5 text-xs font-semibold text-white hover:bg-[#C2410C] transition-colors cursor-pointer"
            >
              Free Preview
            </button>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E2DC] text-[#0F172A] hover:bg-[#F5F4F0] transition-colors cursor-pointer"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden bg-[#0F172A]/40 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="ml-auto flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-6 border-b border-[#E4E2DC]">
              <RingbaseLogo variant="dark" />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E2DC] text-[#0F172A] hover:bg-[#F5F4F0] cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 py-6">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[#0F172A] hover:bg-[#F5F4F0] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=okoli.emeka11%40gmail.com&su=Question%20about%20Ringbase"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#475569] hover:bg-[#F5F4F0] transition-colors"
              >
                Email Us
              </a>
            </nav>
            <div className="mt-auto pt-4 border-t border-[#E4E2DC]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openPreviewRequestModal();
                }}
                className="w-full h-11 rounded-lg bg-[#EA580C] text-sm font-semibold text-white hover:bg-[#C2410C] transition-colors cursor-pointer"
              >
                Get Free Preview
              </button>
              <p className="mt-3 text-center text-xs text-[#64748B]">
                Live mockup first. $450 flat + $49/mo.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
