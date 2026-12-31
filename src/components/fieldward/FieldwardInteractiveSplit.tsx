"use client";

import { useState } from "react";
import { Check, Globe, Mail, Minus, PhoneCall, Plus, ShieldCheck, Smartphone } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

interface AccordionStep {
  id: string;
  title: string;
  body: string;
  linkLabel: string;
  uiTitle: string;
  uiBadge: string;
  uiItems: { label: string; value: string }[];
  icon: "phone" | "mobile" | "globe" | "shield" | "mail";
}

const STEPS: AccordionStep[] = [
  {
    id: "calls",
    title: "Turn Google Maps taps into calls",
    body: "Fast mobile pages with a thumb-zone Call button stop panicked homeowners from bouncing back to Google and dialing your competitor.",
    linkLabel: "Request free preview",
    uiTitle: "Incoming Call Readiness",
    uiBadge: "+8.4% LIFT",
    uiItems: [
      { label: "Sticky Mobile Call Bar", value: "Active" },
      { label: "Popup / Cookie Walls", value: "Zero" },
      { label: "First-Screen Offer Clarity", value: "< 5 sec" },
    ],
    icon: "phone",
  },
  {
    id: "preview",
    title: "Inspect a live mobile preview first",
    body: "Open a working link on your own phone before paying a dime. Check how every service, quote button, and review reads in the real world.",
    linkLabel: "See live demos",
    uiTitle: "Preview Approval Link",
    uiBadge: "$0 UPFRONT",
    uiItems: [
      { label: "Red River Plumbing Demo", value: "Live" },
      { label: "Summit Air & Heating Demo", value: "Live" },
      { label: "Front Range Roofing Demo", value: "Live" },
    ],
    icon: "mobile",
  },
  {
    id: "launch",
    title: "Launch on your domain in 48 hours",
    body: "Your domain stays permanently inside your GoDaddy, Namecheap, or Cloudflare account. Point two simple DNS records and go live fast.",
    linkLabel: "How DNS works",
    uiTitle: "48-Hour Launch Checklist",
    uiBadge: "YOUR DOMAIN",
    uiItems: [
      { label: "Registrar Password Asked", value: "Never" },
      { label: "SSL Security Certificate", value: "Auto-Included" },
      { label: "DNS Launch Records", value: "2 lines" },
    ],
    icon: "globe",
  },
  {
    id: "pricing",
    title: "Clear flat pricing, zero lock-in",
    body: "Skip $1,500+/mo agency retainers and 12-month contracts. Start with our $450 Founding Rate on Essential, scale into Growth with local SEO pages, and cancel hosting anytime.",
    linkLabel: "Jump to pricing",
    uiTitle: "Transparent Plan Summary",
    uiBadge: "NO CONTRACT",
    uiItems: [
      { label: "Essential (Founding)", value: "$450 + $49/mo" },
      { label: "Growth Dispatcher", value: "$995 + $129/mo" },
      { label: "Contract Lock-In", value: "Zero (1-click exit)" },
    ],
    icon: "shield",
  },
  {
    id: "async",
    title: "Zero retainers, zero phone calls",
    body: "Send edits between jobs over email whenever you get a spare minute. No Zoom calendars, no pushy sales reps, and zero wasted afternoons.",
    linkLabel: "Start over email",
    uiTitle: "Direct Email Workflow",
    uiBadge: "100% ASYNC",
    uiItems: [
      { label: "Initial Preview Reply", value: "Under 24 hrs" },
      { label: "Required Sales Calls", value: "0 calls" },
      { label: "Small Photo / Text Edits", value: "Email anytime" },
    ],
    icon: "mail",
  },
];

function StepIcon({ kind }: { kind: AccordionStep["icon"] }) {
  const cls = "h-4.5 w-4.5 text-[#2546F0]";
  switch (kind) {
    case "phone":
      return <PhoneCall className={cls} />;
    case "mobile":
      return <Smartphone className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "mail":
      return <Mail className={cls} />;
  }
}

export function FieldwardInteractiveSplit() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];

  return (
    <section
      id="how-it-works"
      className="bg-white py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left 40%: Hairline-Ruled Accordion (M5 Square POS mirror) */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#525866]">
            Conversion Engine
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[46px] font-semibold leading-[1.08] tracking-[-0.032em] text-[#0E1116]">
            See your whole local presence click into place
          </h2>

          <div className="mt-10 border-t border-[#E4E2DC]">
            {STEPS.map((step, idx) => {
              const isOpen = idx === activeIdx;
              return (
                <div
                  key={step.id}
                  className="border-b border-[#E4E2DC]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIdx(idx)}
                    className="flex w-full min-h-[58px] items-center justify-between gap-4 py-4 text-left cursor-pointer group"
                  >
                    <span
                      className={`text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] transition-colors ${
                        isOpen
                          ? "text-[#0E1116]"
                          : "text-[#525866] group-hover:text-[#0E1116]"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#0E1116] group-hover:bg-[#F7F6F2] transition-colors">
                      {isOpen ? (
                        <Minus className="h-4.5 w-4.5" />
                      ) : (
                        <Plus className="h-4.5 w-4.5" />
                      )}
                    </span>
                  </button>

                  {/* CSS Grid smooth accordion (never clipped max-h-*) */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 pr-6 text-[15px] leading-[1.6] text-[#525866]">
                        {step.body}
                      </p>
                      <div className="pb-5">
                        {step.id === "pricing" ? (
                          <a
                            href="#pricing"
                            className="inline-flex items-center text-[14px] font-semibold text-[#2546F0] underline underline-offset-4 hover:text-[#1B35C9]"
                          >
                            {step.linkLabel}
                          </a>
                        ) : step.id === "preview" ? (
                          <a
                            href="#live-demos"
                            className="inline-flex items-center text-[14px] font-semibold text-[#2546F0] underline underline-offset-4 hover:text-[#1B35C9]"
                          >
                            {step.linkLabel}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openPreviewRequestModal()}
                            className="inline-flex items-center text-[14px] font-semibold text-[#2546F0] underline underline-offset-4 hover:text-[#1B35C9] cursor-pointer"
                          >
                            {step.linkLabel}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 60%: Tall Lifestyle Photo + Dynamic Floating UI Card */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[24px] bg-[#0E1116] aspect-[4/4.3] sm:aspect-[4/3.6] shadow-[0_24px_64px_rgba(14,17,22,0.12)]">
            <img
              src="/fieldward/real-contractor-portrait.jpg"
              alt="Seasoned contractor inspecting residential timber roof framing outdoors"
              loading="eager"
              className="h-full w-full object-cover object-[52%_30%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/65 via-transparent to-transparent"
            />

            {/* Floating White Telemetry UI Card that updates per active accordion row */}
            <div
              key={current.id}
              className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-auto sm:w-[370px] rounded-[20px] border border-[#E4E2DC] bg-white/97 p-5 shadow-[0_24px_60px_rgba(14,17,22,0.28)] backdrop-blur-xs transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2F5FF]">
                    <StepIcon kind={current.icon} />
                  </span>
                  <p className="text-[14.5px] font-bold text-[#0E1116]">
                    {current.uiTitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#0E1116] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.06em] text-[#C8F31D]">
                  {current.uiBadge}
                </span>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-[#E4E2DC] pt-3.5">
                {current.uiItems.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 text-[13px]"
                  >
                    <span className="inline-flex items-center gap-2 text-[#525866]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#2546F0]" />
                      {row.label}
                    </span>
                    <span className="font-mono font-semibold text-[#0E1116] whitespace-nowrap">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
