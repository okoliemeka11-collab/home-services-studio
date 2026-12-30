"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { RingbaseLogo } from "./RingbaseLogo";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

const COLUMNS = [
  {
    heading: "Trades",
    links: [
      { label: "Plumbing Websites", href: "/preview/demo-plumbing" },
      { label: "HVAC Websites", href: "/preview/demo-hvac" },
      { label: "Roofing Websites", href: "/preview/demo-roofing" },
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
      { label: "Mobile-First Speed", href: "#how-it-works" },
      { label: "1-Tap Call Bar", href: "#demos" },
      { label: "Domain Control", href: "#pricing" },
    ],
  },
  {
    heading: "Pricing",
    links: [
      { label: "$450 Flat Setup", href: "#pricing" },
      { label: "$49/mo Hosting & Edits", href: "#pricing" },
      { label: "Cancel Anytime", href: "/terms" },
    ],
  },
  {
    heading: "Company",
    links: [
      {
        label: "okoli.emeka11@gmail.com",
        href: "https://mail.google.com/mail/?view=cm&fs=1&to=okoli.emeka11%40gmail.com&su=Ringbase%20Website%20Inquiry",
        external: true,
      },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function RingbaseFooter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    openPreviewRequestModal({ prefill: email.trim() });
  };

  return (
    <footer className="relative z-20 bg-[#111315] text-[#C8CDD3]">
      <div className="mx-auto max-w-[1260px] px-4 py-16 sm:px-6 sm:py-20">
        <RingbaseLogo variant="light" />

        {/* Exact ServiceTitan 5-column sitemap */}
        <div className="mt-12 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[14px] font-bold text-white">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-3 text-[14px]">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors break-all"
                      >
                        {item.label}
                      </a>
                    ) : item.href.startsWith("#") ? (
                      <a
                        href={item.href}
                        className="hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Utility Row: Socials Left | Inline Form + #1E56D9 Button Right */}
        <div className="mt-16 flex flex-col gap-8 border-t border-white/10 pt-10 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-4 text-white">
            <a
              href="https://www.instagram.com/emekaokolistudio/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ringbase on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/15 hover:bg-white/10 transition-colors text-xs font-bold"
            >
              IG
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61598343473083"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ringbase on Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/15 hover:bg-white/10 transition-colors text-xs font-bold"
            >
              FB
            </a>
          </div>

          <div className="w-full max-w-md">
            <p className="text-[13px] font-medium text-white mb-2.5">
              Request a free mobile preview
            </p>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="rb-footer-input" className="sr-only">
                Enter your email or website
              </label>
              <input
                id="rb-footer-input"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or website"
                className="h-[48px] flex-1 rounded-[6px] bg-white px-4 text-[14px] text-[#111315] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E56D9]"
              />
              <button
                type="submit"
                className="inline-flex h-[48px] shrink-0 items-center justify-center rounded-[6px] bg-[#1E56D9] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#1746B5] cursor-pointer"
              >
                Get Started
              </button>
            </form>
          </div>
        </div>

        {/* Centered Legal Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-8 text-[12px] text-[#9CA3AF]">
          <span>Copyright &copy;2026 Ringbase</span>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
