"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";

export function RoofingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E8C0B0]">
      <PreviewBanner businessName="Front Range Roofing & Exterior" isDemo />

      <div className="px-4 sm:px-9">
        <div className="mx-auto max-w-[1464px] border-x border-[#E8C0B0] px-4 sm:px-6 h-[78px] sm:h-[86px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-9 min-w-0">
            <Link
              href="#top"
              className="font-span text-[18px] sm:text-[21px] font-bold tracking-[-0.04em] uppercase text-[#0B0D0E] whitespace-nowrap shrink-0"
            >
              Front Range
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 text-[15px] text-[#0B0D0E]"
            >
              {[
                { label: "How It Works", href: "#how-it-works" },
                { label: "Systems", href: "#systems" },
                { label: "Protections", href: "#protections" },
                { label: "Denver Map", href: "#denver-map" },
                { label: "FAQ", href: "#faq" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 hover:bg-[#EFEBE9] hover:text-[#C84B28] transition-colors duration-150"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href="tel:+13035550148"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0B0D0E] hover:text-[#C84B28] transition-colors"
            >
              <Phone className="h-4 w-4" />
              (303) 555-0148
            </a>
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-lg bg-[#E05D38] text-white px-6 py-3.5 text-[15px] font-medium hover:bg-[#C84B28] transition-colors duration-150"
            >
              Free Inspection
            </a>
          </div>

          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <a
              href="#quote"
              className="rounded-lg bg-[#E05D38] text-white px-3.5 py-2 text-[12px] font-medium"
            >
              Inspect
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8C0B0] text-[#0B0D0E]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[#E8C0B0] bg-white px-5 py-5 space-y-2">
          {[
            { label: "How It Works", href: "#how-it-works" },
            { label: "Systems", href: "#systems" },
            { label: "Protections", href: "#protections" },
            { label: "Denver Map", href: "#denver-map" },
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#0B0D0E] hover:bg-[#EFEBE9]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+13035550148"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B0D0E] text-white py-3 text-[14px] font-medium"
          >
            <Phone className="h-4 w-4" />
            Call (303) 555-0148
          </a>
        </div>
      )}
    </header>
  );
}
