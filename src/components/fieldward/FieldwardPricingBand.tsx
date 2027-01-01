"use client";

import { Check } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  badgeAccent?: boolean;
  subtitle: string;
  strikePrice?: string;
  price: string;
  subPrice: string;
  features: string[];
  checkAccent?: boolean;
  ctaClass: string;
  modalSubject: string;
}

const TIERS: PricingTier[] = [
  {
    id: "essential",
    name: "Essential",
    badge: "First 5 Partners Only",
    subtitle:
      "For solo trucks and 1-3 crew shops replacing a slow or outdated site.",
    strikePrice: "$695",
    price: "$450",
    subPrice: "One-time setup · +$49/mo care ($1.60/day) locked for life",
    features: [
      "Flagship mobile site with 1-tap sticky call bar",
      "Local SEO + 2027 AI search schema (Google & ChatGPT)",
      "Fast cloud hosting, SSL & 2 small email edits/mo",
      "100% domain & code ownership, cancel anytime",
    ],
    ctaClass:
      "border border-white/30 bg-transparent text-white hover:bg-white hover:text-[#0E1116]",
    modalSubject: "Essential Preview (Founding Rate $450)",
  },
  {
    id: "growth",
    name: "Growth Dispatcher",
    badge: "Most Popular",
    badgeAccent: true,
    subtitle:
      "For 3-10 truck crews ready to capture more local Google & AI search calls.",
    price: "$995",
    subPrice: "One-time setup · +$129/mo care ($4.25/day) or $1,290/yr",
    features: [
      "Everything in Essential",
      "3 dedicated City & Service SEO + AI search pages",
      "Unlimited 24-hr small email edits & seasonal swaps",
      "Monthly plain-English call-click & lead summary",
    ],
    checkAccent: true,
    ctaClass: "bg-[#2546F0] text-white hover:bg-[#1B35C9]",
    modalSubject: "Growth Dispatcher Preview ($995)",
  },
  {
    id: "fleet",
    name: "Fleet & Multi-Trade",
    subtitle:
      "For multi-city or multi-trade shops wanting full local coverage.",
    price: "$2,495",
    subPrice: "One-time setup · +$199/mo optional care or $1,990/yr",
    features: [
      "Everything in Growth Dispatcher",
      "Up to 8 City or Multi-Trade SEO + AI search pages",
      "Interactive quote calculator & CRM lead routing",
      "Same-day priority email edits & full code export",
    ],
    ctaClass:
      "border border-white/20 bg-white/5 text-white/90 hover:bg-white/15",
    modalSubject: "Fleet & Multi-Trade Preview ($2,495)",
  },
];

const PROMISES = [
  {
    label: "01 · $0 Preview Promise",
    accent: true,
    body: "Inspect your exact redesigned site on your phone in 48 hours. Don't love it? Walk away and owe $0.",
  },
  {
    label: "02 · 1-Job Payback Math",
    accent: false,
    body: "One average plumbing, HVAC, or roofing job ($480-$10,000+) covers launch and the year. Agencies bill $1,500-$3,500/mo.",
  },
  {
    label: "03 · Ownership & Speed Guarantee",
    accent: false,
    body: "Your domain stays in your account, cancel hosting in 1 click, and if launch exceeds 48 hrs or scores under 90 mobile speed, 2 months are free.",
  },
];

export function FieldwardPricingBand() {
  return (
    <section
      id="pricing"
      className="bg-[#0E1116] py-16 sm:py-24 text-white scroll-mt-16"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-white/60">
            Pricing
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.032em] text-white">
            Simple plans built to pay for themselves
          </h2>
          <p className="mt-4 text-[16px] leading-[1.55] text-white/70">
            Every plan starts with a $0 live preview on your phone in 48 hours.
            No sales reps, no 12-month agency lock-ins, and 100% domain
            ownership.
          </p>
        </div>

        {/* S6: Exact Square 3-Column Dark Hairline-Ruled Pricing Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 border-t border-white/15">
          {TIERS.map((tier, idx) => {
            const borderCls =
              idx === 0
                ? "border-b border-white/15 py-9 lg:border-b-0 lg:border-r lg:pr-10"
                : idx === 1
                  ? "border-b border-white/15 py-9 lg:border-b-0 lg:border-r lg:px-10"
                  : "py-9 lg:pl-10";

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between ${borderCls}`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span
                        className={`inline-flex items-center rounded-md bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] ${
                          tier.badgeAccent ? "text-[#C8F31D]" : "text-white/85"
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 min-h-[44px] text-[14.5px] leading-[1.55] text-white/65">
                    {tier.subtitle}
                  </p>

                  <div className="my-7 h-px w-full bg-white/15" />

                  <p className="flex items-baseline text-[52px] font-semibold leading-none tracking-[-0.035em] text-white">
                    {tier.strikePrice && (
                      <span className="mr-2.5 text-[22px] font-medium line-through text-white/40 tracking-normal">
                        {tier.strikePrice}
                      </span>
                    )}
                    {tier.price}
                  </p>
                  <p className="mt-2 text-[13.5px] text-white/60">
                    {tier.subPrice}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-[13.5px] leading-[1.45]">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 ${
                          tier.checkAccent ? "text-white/85" : "text-white/75"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.checkAccent
                              ? "text-[#C8F31D]"
                              : "text-white/55"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() =>
                      openPreviewRequestModal({ subject: tier.modalSubject })
                    }
                    className={`inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-full px-7 text-[14.5px] font-semibold transition-colors cursor-pointer ${tier.ctaClass}`}
                  >
                    Get Free Preview
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Square-Native Bottom 3-Column Hairline Promise & Math Strip */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 border-t border-white/15">
          {PROMISES.map((item, idx) => {
            const padCls =
              idx === 0
                ? "border-b border-white/10 py-7 lg:border-b-0 lg:border-r lg:border-white/15 lg:pr-10"
                : idx === 1
                  ? "border-b border-white/10 py-7 lg:border-b-0 lg:border-r lg:border-white/15 lg:px-10"
                  : "py-7 lg:pl-10";

            return (
              <div key={item.label} className={padCls}>
                <p
                  className={`font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
                    item.accent ? "text-[#C8F31D]" : "text-white/65"
                  }`}
                >
                  {item.label}
                </p>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-white/70">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
