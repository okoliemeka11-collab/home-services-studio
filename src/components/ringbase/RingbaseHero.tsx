"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Phone, ShieldCheck, Star } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";

interface DemoTab {
  id: "plumbing" | "hvac" | "roofing";
  label: string;
  business: string;
  city: string;
  trade: string;
  phone: string;
  rating: string;
  headline: string;
  note: string;
  image: string;
  href: string;
}

const DEMO_TABS: DemoTab[] = [
  {
    id: "plumbing",
    label: "Plumbing",
    business: "Red River Plumbing",
    city: "Austin, TX",
    trade: "Emergency Plumbing & Drain",
    phone: "(512) 555-0194",
    rating: "4.9",
    headline: "1-tap dispatch bar locked inside the mobile thumb zone.",
    note: "Built for urgent slab leaks, water heaters, and fast Google Maps callers.",
    image: "/previews/demo-plumbing-hero.jpg",
    href: "/preview/demo-plumbing",
  },
  {
    id: "hvac",
    label: "HVAC",
    business: "Summit Air & Heating",
    city: "Phoenix, AZ",
    trade: "24/7 AC Repair & Install",
    phone: "(602) 555-0172",
    rating: "4.9",
    headline: "Same-day AC booking button visible before a homeowner scrolls.",
    note: "Zero coupon popups blocking panicked callers during peak summer heat.",
    image: "/previews/demo-hvac-hero.jpg",
    href: "/preview/demo-hvac",
  },
  {
    id: "roofing",
    label: "Roofing",
    business: "Front Range Roofing",
    city: "Denver, CO",
    trade: "Storm Inspection & Replacement",
    phone: "(303) 555-0148",
    rating: "5.0",
    headline: "Clear inspection request flow with local project proof up front.",
    note: "High-contrast typography engineered to stay readable outdoors in sunlight.",
    image: "/previews/demo-roofing-hero.jpg",
    href: "/preview/demo-roofing",
  },
];

export function RingbaseHero() {
  const [inputValue, setInputValue] = useState("");
  const [activeId, setActiveId] = useState<DemoTab["id"]>("plumbing");

  const activeDemo =
    DEMO_TABS.find((tab) => tab.id === activeId) ?? DEMO_TABS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    openPreviewRequestModal({ prefill: inputValue.trim() });
  };

  return (
    <section className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DC] bg-[#F5F4F0] px-3.5 py-1.5 text-xs font-medium text-[#0F172A]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            <span>Built for US plumbers, roofers &amp; HVAC shops</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-[62px] lg:leading-[1.06]">
            Websites that make your phone ring.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Ringbase rebuilds slow, cluttered contractor sites into fast mobile
            pages built for 1-tap calls. Inspect a working mockup on your phone
            before you pay a cent.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-2.5 rounded-2xl border border-[#E4E2DC] bg-white p-2 shadow-[0_6px_24px_rgba(15,23,42,0.06)] sm:flex-row sm:items-center sm:rounded-full"
          >
            <label htmlFor="hero-intake" className="sr-only">
              Your website URL or work email
            </label>
            <input
              id="hero-intake"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Your website URL or work email"
              className="h-11 flex-1 bg-transparent px-4 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none sm:text-[15px]"
            />
            <button
              type="submit"
              className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 text-sm font-semibold text-white transition-[background-color,transform,box-shadow] duration-150 hover:bg-[#C2410C] hover:-translate-y-px hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 sm:rounded-full cursor-pointer"
            >
              <span>Get Free Preview</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </form>

          <p className="mt-3.5 text-xs font-medium text-[#64748B] sm:text-[13px]">
            No credit card required. $450 flat setup + $49/mo once live. No sales
            calls.
          </p>
        </div>

        {/* S1 Framed Warm-Stone Interactive Product Stage */}
        <div className="mt-12 rounded-3xl border border-[#E4E2DC] bg-[#F5F4F0] p-4 sm:p-6 lg:mt-14 lg:p-8">
          <div className="flex flex-col gap-4 border-b border-[#E4E2DC] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Inspect live trade demo builds"
              className="inline-flex w-full rounded-xl bg-white p-1 border border-[#E4E2DC] sm:w-auto"
            >
              {DEMO_TABS.map((tab) => {
                const selected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(tab.id)}
                    className={`flex-1 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:flex-none sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                      selected
                        ? "bg-[#0F172A] text-white"
                        : "text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Link
              href={activeDemo.href}
              className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#EA580C] transition-colors"
            >
              <span>Open full {activeDemo.label.toLowerCase()} demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div
            key={activeDemo.id}
            className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10 transition-opacity duration-200"
          >
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                <span>{activeDemo.trade}</span>
                <span aria-hidden="true">/</span>
                <span>{activeDemo.city}</span>
              </div>
              <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl">
                {activeDemo.business}
              </h2>
              <p className="mt-3 text-base font-medium leading-snug text-[#0F172A]">
                {activeDemo.headline}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {activeDemo.note}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#0F172A]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E2DC] bg-white px-3 py-1.5">
                  <Star className="h-3.5 w-3.5 fill-[#EA580C] text-[#EA580C]" />
                  <span>{activeDemo.rating} Demo Rating Layout</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E2DC] bg-white px-3 py-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
                  <span>1-Tap Mobile Call Bar</span>
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={activeDemo.href}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
                >
                  <span>Inspect Live Build</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openPreviewRequestModal({ trade: `${activeDemo.label}, US` })
                  }
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-[#0F172A] hover:border-[#0F172A]/40 transition-colors cursor-pointer"
                >
                  Request One Like This
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#0F172A] shadow-[0_18px_50px_rgba(15,23,42,0.14)]">
                {/* Realistic clean browser chrome */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#0F172A] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-300 truncate">
                    {activeDemo.business.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                    <Phone className="h-3 w-3" />
                    <span className="hidden sm:inline">{activeDemo.phone}</span>
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1E293B]">
                  <img
                    src={activeDemo.image}
                    alt={`${activeDemo.business} website preview`}
                    loading="eager"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-orange-300">
                        {activeDemo.city} · Live Demo Preview
                      </p>
                      <p className="mt-1 text-lg font-bold text-white sm:text-xl">
                        {activeDemo.business}
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white">
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call {activeDemo.phone}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
