"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Globe, Mail, Smartphone, Shield } from "lucide-react";

const STEPS = [
  {
    id: "mockup",
    num: "01",
    title: "Inspect a live mobile mockup first",
    body: "Share your current URL or business name. We build a working phone-ready preview link so you can tap every button before paying anything.",
    icon: Smartphone,
    cardTag: "Step 01 · Preview First",
    cardHeading: "Tap through your site before spending $1",
    cardPoints: [
      "Real working preview link hosted on fast cloud servers",
      "1-tap Call button and simple quote form checked on mobile",
      "Not a fit? Close the tab and owe nothing",
    ],
    metric: "$0 due to preview",
  },
  {
    id: "tweaks",
    num: "02",
    title: "Send tweaks over email between jobs",
    body: "No scheduled discovery calls or Zoom pitch decks. Reply to our email with wording changes, service areas, license numbers, or truck photos.",
    icon: Mail,
    cardTag: "Step 02 · Email Only",
    cardHeading: "Built around your crew's schedule",
    cardPoints: [
      "Clear email threads instead of 45-minute meetings",
      "Swap services, city names, photos, and hours anytime",
      "Replies within 24 hours directly to your inbox",
    ],
    metric: "0 sales calls required",
  },
  {
    id: "launch",
    num: "03",
    title: "Connect your own domain in 48 hours",
    body: "Your domain never leaves your GoDaddy, Namecheap, or Cloudflare account. Once approved, we send 2 exact DNS records to point it live with SSL.",
    icon: Globe,
    cardTag: "Step 03 · 48-Hour Launch",
    cardHeading: "You keep full control of your domain",
    cardPoints: [
      "Exact 3-step DNS guide tailored to your registrar",
      "Automatic SSL padlock certificate configured on launch",
      "Quote requests routed straight to your regular email",
    ],
    metric: "48 hrs to live",
  },
  {
    id: "care",
    num: "04",
    title: "Hosting, uptime & edits handled for $49/mo",
    body: "No bloated agency retainer. Once live, $49/month covers fast cloud hosting, SSL renewal, uptime checks, and small text or photo edits over email.",
    icon: Shield,
    cardTag: "Step 04 · Ongoing Care",
    cardHeading: "Predictable care with no long contracts",
    cardPoints: [
      "Monthly hosting billing only starts once your site is live",
      "Cancel anytime in one click via the Stripe portal",
      "Future-ready for call tracking and review widgets",
    ],
    metric: "Cancel anytime",
  },
];

export function RingbaseWorkflow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];
  const CurrentIcon = current.icon;

  return (
    <section
      id="how-it-works"
      className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
            How It Works
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
            From outdated site to live in 48 hours.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Most contractors put off a redesign because agencies drag it out for
            two months. We keep the process short, clear, and completely over
            email.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="divide-y divide-[#E4E2DC] border-y border-[#E4E2DC] lg:col-span-6">
            {STEPS.map((step, idx) => {
              const isOpen = idx === activeIdx;
              return (
                <div key={step.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIdx(idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-md"
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs font-semibold px-2 py-1 rounded-md transition-colors ${
                          isOpen
                            ? "bg-[#0F172A] text-white"
                            : "bg-[#F5F4F0] text-[#475569]"
                        }`}
                      >
                        {step.num}
                      </span>
                      <span
                        className={`text-base font-semibold sm:text-[17px] transition-colors ${
                          isOpen ? "text-[#0F172A]" : "text-[#475569]"
                        }`}
                      >
                        {step.title}
                      </span>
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
                      <p className="pb-5 pl-12 pr-4 text-sm leading-relaxed text-[#475569]">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div
              key={current.id}
              className="rounded-3xl border border-[#E4E2DC] bg-[#F5F4F0] p-6 sm:p-8 transition-opacity duration-200"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                  <CurrentIcon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs font-semibold text-[#059669] bg-white border border-[#E4E2DC] px-3 py-1 rounded-full">
                  {current.metric}
                </span>
              </div>

              <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                {current.cardTag}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#0F172A]">
                {current.cardHeading}
              </h3>

              <ul className="mt-6 space-y-3.5">
                {current.cardPoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 rounded-xl border border-[#E4E2DC] bg-white px-4 py-3.5 text-sm font-medium text-[#0F172A]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#059669]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
