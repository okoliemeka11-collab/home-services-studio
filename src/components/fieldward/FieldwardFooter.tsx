"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { FieldwardLogo } from "./FieldwardLogo";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";
import { STUDIO_EMAIL } from "@/lib/brand";

const FOOTER_COLUMNS = [
  {
    heading: "Trades",
    links: [
      { label: "Plumbing Websites", href: "/preview/demo-plumbing" },
      { label: "HVAC Websites", href: "/preview/demo-hvac" },
      { label: "Roofing Websites", href: "/preview/demo-roofing" },
      { label: "Commercial Crews", href: "#trades" },
    ],
  },
  {
    heading: "Live Demos",
    links: [
      { label: "Red River Plumbing", href: "/preview/demo-plumbing" },
      { label: "Summit Air & Heating", href: "/preview/demo-hvac" },
      { label: "Front Range Roofing", href: "/preview/demo-roofing" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "Mobile Speed", href: "#live-demos" },
      { label: "1-Tap Call Bar", href: "#how-it-works" },
      { label: "Domain Control", href: "#how-it-works" },
    ],
  },
  {
    heading: "Pricing",
    links: [
      { label: "$0 Live Preview", href: "#pricing" },
      { label: "Essential (From $450)", href: "#pricing" },
      { label: "Growth ($995)", href: "#pricing" },
      { label: "Fleet ($2,495)", href: "#pricing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: STUDIO_EMAIL, href: `mailto:${STUDIO_EMAIL}` },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function FieldwardFooter() {
  const [inputValue, setInputValue] = useState("");

  const handleCaptureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openPreviewRequestModal({ prefill: inputValue.trim() });
  };

  return (
    <footer className="relative z-10 bg-[#0E1116] text-white">
      {/* S8 Top: Centered Inline Preview Capture Band */}
      <div className="border-t border-white/10 px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[560px] text-center">
          <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.025em] text-white">
            Get your free mobile preview
          </h2>
          <form
            onSubmit={handleCaptureSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter your email or website"
              aria-label="Enter your email or website"
              className="h-[50px] flex-1 rounded-full border border-white/20 bg-white/8 px-5 text-[14.5px] text-white placeholder:text-white/50 focus:border-[#C8F31D] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-[50px] shrink-0 items-center justify-center rounded-full bg-[#2546F0] px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#1B35C9] cursor-pointer"
            >
              Get Started
            </button>
          </form>
          <p className="mt-3 text-[12px] text-white/50">
            All handled over email. No spam, no sales calls.{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      {/* 5-Column Sitemap Footer */}
      <div className="mx-auto max-w-[1400px] border-t border-white/10 px-4 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("/") ? (
                      <Link
                        href={item.href}
                        className="text-[14px] text-white/85 hover:text-[#C8F31D] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="text-[14px] text-white/85 hover:text-[#C8F31D] transition-colors break-all"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Locale / Social / Legal Bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <FieldwardLogo variant="light" />
            <span className="inline-flex items-center gap-1.5 text-[13px] text-white/60">
              <Globe className="h-3.5 w-3.5" />
              United States (English)
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/getfieldward/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-[40px] px-3.5 items-center justify-center rounded-full border border-white/20 font-mono text-[11px] font-semibold text-white/85 hover:border-white hover:text-white transition-colors"
            >
              IG
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61598343473083"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex h-[40px] px-3.5 items-center justify-center rounded-full border border-white/20 font-mono text-[11px] font-semibold text-white/85 hover:border-white hover:text-white transition-colors"
            >
              FB
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-white/50">
          <p>© 2027 Fieldward. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <a href="#top" className="hover:text-white transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
