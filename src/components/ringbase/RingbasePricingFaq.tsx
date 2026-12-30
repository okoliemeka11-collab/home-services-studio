"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ExternalLink } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";
import { buildStripePaymentUrl } from "@/lib/stripe-links";

const FAQS = [
  {
    q: "Why is setup only $450? What is the catch?",
    a: "There is no catch. We run lean with no office rent or commissioned sales team, and earn our steady income from the $49/month hosting and care plan once your site is live and bringing in calls.",
  },
  {
    q: "Do I have to pay before seeing my new website?",
    a: "No. First you inspect a working mobile preview link built for your trade and business name. If you do not love it, you simply close the tab and owe nothing.",
  },
  {
    q: "Do I keep full ownership of my domain name?",
    a: "Yes. Your domain stays inside your own GoDaddy, Namecheap, or Cloudflare account the entire time. When you are ready to launch, we email you two exact DNS records to point it live.",
  },
  {
    q: "Can we hop on a quick phone or Zoom call?",
    a: "We handle everything over email instead of phone calls. That keeps projects moving around your job schedule and is a big reason setup stays at $450 flat instead of agency rates.",
  },
  {
    q: "What if I want to cancel the $49/month hosting later?",
    a: "There are no contracts or lock-ins. You can manage receipts, update cards, or cancel hosting anytime in one click inside the Stripe customer portal.",
  },
];

export function RingbasePricingFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const setupUrl = buildStripePaymentUrl("setup", { slug: "ringbase-direct" });

  return (
    <section
      id="pricing"
      className="border-t border-[#E4E2DC] bg-[#F5F4F0] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
            Transparent Pricing
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
            Simple pricing printed right on the page.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Preview first for free, or lock in your setup directly if you are
            ready to launch.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Flat Setup */}
          <div className="flex flex-col rounded-2xl border-2 border-[#0F172A] bg-white p-7 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
                One-Time Setup
              </span>
              <span className="rounded-full bg-[#0F172A] px-3 py-1 text-[11px] font-semibold text-white">
                Preview First
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-bold tracking-tight text-[#0F172A]">
                $450
              </span>
              <span className="text-sm font-medium text-[#64748B]">
                flat once you approve
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Everything needed to turn an outdated site into a fast,
              call-focused mobile website connected to your own domain.
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#E4E2DC] pt-6 text-sm text-[#0F172A]">
              {[
                "Custom mobile-first build for your trade & city",
                "Sticky 1-tap Call bar & spam-free quote form",
                "Reviews, service areas & license details up front",
                "Exact 3-step DNS launch guide for your registrar",
                "Quote requests routed straight to your inbox",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openPreviewRequestModal()}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
              >
                <span>Get Free Preview First</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={setupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A] transition-colors"
              >
                <span>Ready? Pay $450</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Hosting & Care */}
          <div className="flex flex-col rounded-2xl border border-[#E4E2DC] bg-white p-7 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Ongoing Care
              </span>
              <span className="rounded-full bg-[#F5F4F0] px-3 py-1 text-[11px] font-semibold text-[#0F172A]">
                Starts Once Live
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-bold tracking-tight text-[#0F172A]">
                $49
              </span>
              <span className="text-sm font-medium text-[#64748B]">
                / month · cancel anytime
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Fast cloud hosting, automatic security, and small updates over
              email so your site never goes stale or breaks after launch.
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#E4E2DC] pt-6 text-sm text-[#0F172A]">
              {[
                "Global CDN hosting tuned for fast mobile loads",
                "Automatic SSL certificate & uptime monitoring",
                "Small text, hours, phone & photo edits by email",
                "No long-term contract or cancellation fee",
                "1-click receipt & billing portal via Stripe",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <p className="rounded-xl border border-[#E4E2DC] bg-[#F5F4F0] px-4 py-3 text-xs leading-relaxed text-[#475569]">
                Billing for the $49/month plan only begins after your new site
                is live on your own domain and you have confirmed everything
                looks right.
              </p>
            </div>
          </div>
        </div>

        {/* Hairline FAQ Accordion */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="text-2xl font-bold tracking-[-0.025em] text-[#0F172A]">
              Common questions
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Straight answers before you spend a single minute with us.
            </p>
          </div>
          <div className="divide-y divide-[#E4E2DC] border-y border-[#E4E2DC] lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-sm"
                  >
                    <span className="text-base font-semibold text-[#0F172A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0F172A]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-[#475569]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
