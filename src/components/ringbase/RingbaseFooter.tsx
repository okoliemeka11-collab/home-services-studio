"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, Clock, ShieldCheck } from "lucide-react";
import { RingbaseLogo } from "./RingbaseLogo";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export function RingbaseFooter() {
  const [prefill, setPrefill] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    openPreviewRequestModal({ prefill: prefill.trim() });
  };

  return (
    <div className="relative z-20">
      {/* S8 Dual-Door Pre-Footer */}
      <section className="border-t border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
                Ready to see your site rebuilt for mobile calls?
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Drop your website URL or email below and we will send over a
                working preview before you pay anything.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-6 flex max-w-lg flex-col gap-2.5 rounded-2xl border border-[#E4E2DC] bg-white p-2 shadow-xs sm:flex-row sm:items-center sm:rounded-full"
              >
                <label htmlFor="footer-intake" className="sr-only">
                  Your website URL or work email
                </label>
                <input
                  id="footer-intake"
                  type="text"
                  value={prefill}
                  onChange={(e) => setPrefill(e.target.value)}
                  placeholder="Your website URL or work email"
                  className="h-11 flex-1 bg-transparent px-4 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 text-sm font-semibold text-white hover:bg-[#C2410C] transition-colors sm:rounded-full cursor-pointer"
                >
                  <span>Get Free Preview</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-2xl border border-[#E4E2DC] bg-[#F5F4F0] p-5">
                <ShieldCheck className="h-5 w-5 text-[#059669]" />
                <h3 className="mt-3 text-sm font-bold text-[#0F172A]">
                  Transparent Pricing
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  $450 flat setup after preview approval, plus $49/mo hosting
                  and small email edits.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E4E2DC] bg-[#F5F4F0] p-5">
                <Clock className="h-5 w-5 text-[#EA580C]" />
                <h3 className="mt-3 text-sm font-bold text-[#0F172A]">
                  Live in 48 Hours
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  Handled completely over email with zero sales calls and full
                  domain ownership.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Dark Footer */}
      <footer className="bg-[#0F172A] py-14 text-slate-300">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 border-b border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <RingbaseLogo variant="light" />
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
                Mobile-first websites built for US plumbing, roofing, and HVAC
                operators. Replies within 24 hours over email.
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                Live Demos
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/preview/demo-plumbing" className="hover:text-white transition-colors">
                    Red River Plumbing
                  </Link>
                </li>
                <li>
                  <Link href="/preview/demo-hvac" className="hover:text-white transition-colors">
                    Summit Air &amp; Heating
                  </Link>
                </li>
                <li>
                  <Link href="/preview/demo-roofing" className="hover:text-white transition-colors">
                    Front Range Roofing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                Navigate
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#compare" className="hover:text-white transition-colors">
                    Compare
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing &amp; FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                Contact &amp; Legal
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=okoli.emeka11%40gmail.com&su=Ringbase%20Website%20Inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors break-all"
                  >
                    okoli.emeka11@gmail.com
                  </a>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Ringbase. All rights reserved.</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
