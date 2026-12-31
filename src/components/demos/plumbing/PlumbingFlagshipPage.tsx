"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ChevronRight,
  Droplets,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { demoPlumbing } from "@/data/prospects/demo-plumbing";
import type { DynamicPreviewProfile } from "@/lib/dynamic-previews";

export function PlumbingFlagshipPage({
  prospect,
}: {
  prospect?: DynamicPreviewProfile;
} = {}) {
  const isCustom = Boolean(prospect);
  const businessName = prospect?.businessName ?? demoPlumbing.businessName;
  const shortBrand = prospect?.shortBrand ?? "Red River";
  const city = prospect?.city ?? demoPlumbing.city;
  const state = prospect?.state ?? demoPlumbing.state;
  const phone = prospect?.phone ?? demoPlumbing.phone;
  const phoneHref = prospect?.phoneHref ?? demoPlumbing.phoneHref;
  const licenseNumber = prospect?.licenseNumber ?? demoPlumbing.licenseNumber;
  const rating = prospect?.rating ?? "4.9";
  const reviewCount = prospect?.reviewCount ?? "312";
  const yearsLabel = prospect?.yearsLabel ?? "14 Years";
  const regionLabel = isCustom ? `${city}, ${state}` : "Greater Austin";
  const slug = prospect?.slug ?? demoPlumbing.slug;
  const categories = [
    {
      id: "leaks",
      title: "Emergency Leaks",
      sub: `60-min ${city} dispatch`,
      img: "/demos/plumbing/plumb-water-heater.jpg",
    },
    {
      id: "heaters",
      title: "Water Heaters",
      sub: "Same-day tankless install",
      img: "/fieldward/fw-clean-plumbing-editorial.jpg",
    },
    {
      id: "drains",
      title: "Drain Cleaning",
      sub: "Camera-checked clearing",
      img: "/demos/plumbing/plumb-kitchen-sink.jpg",
    },
    {
      id: "fixtures",
      title: "Kitchen & Bath",
      sub: "Clean drop-cloth guarantee",
      img: "/demos/plumbing/plumb-bath-remodel.jpg",
    },
  ];
  const differenceCards = [
    {
      title: `${yearsLabel} in ${city}`,
      text: isCustom
        ? `Serving homeowners across ${city} and surrounding ${state} neighborhoods with licensed local plumbing crews.`
        : "Serving South Congress, Round Rock, Cedar Park, Lakeway, and Georgetown since 2012 with licensed local crews.",
    },
    {
      title: `${rating} Stars · ${reviewCount} Reviews`,
      text: "Homeowners rate us consistently for arriving inside our promised window and leaving kitchens spotless.",
    },
    {
      title: "No Surprise Hourly Billing",
      text: "You review and approve the exact written flat-rate price before we ever turn a wrench.",
    },
    {
      title: "Shoe Covers & Cleanup",
      text: "Every tech lays drop cloths and wears shoe covers so your utility room stays cleaner than we found it.",
    },
    {
      title: "Local Master Plumbers",
      text: `Background-checked ${licenseNumber} employees. Never mystery subcontractors.`,
    },
    {
      title: "2-Year Warranty",
      text: "Every qualifying repair and fixture install is backed in writing for two full years on parts and labor.",
    },
  ];
  const serviceTiers = [
    {
      id: "emergency",
      name: "Emergency Leak & Pipe Repair",
      price: "From $189 diagnostic",
      note: `60-minute target response across ${regionLabel}`,
      img: "/demos/plumbing/plumb-water-heater.jpg",
      swatches: ["#0E2439", "#C87A19"],
      detail: "Burst pipes, slab leaks, shutoff valves, copper and PEX repipes.",
    },
    {
      id: "tankless",
      name: "Tankless Water Heater Install",
      price: "Upfront flat quote",
      note: "Rheem, Navien & Rinnai same-day replacement",
      img: "/fieldward/fw-clean-plumbing-editorial.jpg",
      swatches: ["#C87A19", "#64748B"],
      detail: "Old unit hauled away, permits handled, hot water running same day.",
    },
    {
      id: "drain",
      name: "Main Drain & Hydro-Jetting",
      price: "Free camera check",
      note: "Root removal with zero unnecessary yard digging",
      img: "/demos/plumbing/plumb-kitchen-sink.jpg",
      swatches: ["#0E2439", "#475569"],
      detail: "See live camera footage of your line before approving any repair.",
    },
    {
      id: "remodel",
      name: "Faucet, Shower & Bath Upgrades",
      price: "Written quote first",
      note: "Fixtures, disposals, toilets & whole-home filtration",
      img: "/demos/plumbing/plumb-bath-remodel.jpg",
      swatches: ["#B8860B", "#1F2937"],
      detail: "Modern brass, matte-black, and brushed nickel fixtures installed right.",
    },
  ];
  const reviews = isCustom
    ? [
        {
          author: "Marcus T.",
          location: city,
          rating: 5,
          service: "Emergency Pipe Repair",
          text: `Showed up fast, explained the exact flat-rate quote up front, and cleaned up thoroughly before leaving.`,
        },
        {
          author: "Hannah R.",
          location: city,
          rating: 5,
          service: "Water Heater Replacement",
          text: `${businessName} replaced our failed water heater the same day with zero surprise fees on the invoice.`,
        },
        {
          author: "David L.",
          location: city,
          rating: 5,
          service: "Drain Camera & Clearing",
          text: `Walked us through the live camera footage first and cleared the main line cleanly without tearing up the yard.`,
        },
      ]
    : demoPlumbing.reviews;
  const serviceAreasText = isCustom
    ? `${city} · Surrounding ${state} Communities`
    : demoPlumbing.serviceAreas.join(" · ");
  const footerTagline = isCustom
    ? `Honest flat-rate plumbing across ${city}, ${state}.`
    : demoPlumbing.tagline;

  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeTier, setActiveTier] = useState(0);
  const [name, setName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [zip, setZip] = useState("");
  const [issue, setIssue] = useState("Emergency Leak");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [menuOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    const digits = formPhone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!/^\d{5}$/.test(zip.trim())) {
      setError(`Please enter a 5-digit ${city} ZIP code.`);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-[#FAF8F5] text-[#0E2439] overflow-x-clip">
        <PreviewBanner
          businessName={businessName}
          isDemo={!isCustom}
          slug={slug}
          contactEmail={prospect?.contactEmail}
        />

        {/* Moen-faithful Dual-Tier Sticky White Header */}
        <header className="sticky top-0 z-40 bg-white border-b border-[#E5DDD0]">
          {/* Top Utility Bar */}
          <div className="hidden sm:flex mx-auto max-w-[1400px] items-center justify-between px-6 lg:px-8 h-[36px] text-[12px] text-[#52606D] border-b border-[#EFE9DF]">
            <div className="flex items-center gap-5">
              <span>24/7 Emergency Dispatch</span>
              <span className="whitespace-nowrap font-mono text-[11px]">
                {licenseNumber}
              </span>
            </div>
            <a
              href={`tel:${phoneHref}`}
              className="font-semibold text-[#0E2439] hover:text-[#C87A19] transition-colors"
            >
              Call {phone}
            </a>
          </div>

          {/* Main Navigation Bar */}
          <div className="mx-auto flex h-[64px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-[#0E2439]"
            >
              <Droplets className="h-5 w-5 text-[#C87A19]" />
              <span className="text-[20px] font-bold uppercase tracking-[0.06em]">
                {shortBrand}
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#0E2439]">
              <a href="#services" className="hover:text-[#C87A19] transition-colors">
                Services
              </a>
              <a href="#reviews" className="hover:text-[#C87A19] transition-colors">
                Reviews
              </a>
              <a href="#difference" className="hover:text-[#C87A19] transition-colors">
                Guarantees
              </a>
              <a href="#areas" className="hover:text-[#C87A19] transition-colors">
                Service Areas
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={`tel:${phoneHref}`}
                className="inline-flex md:hidden h-[44px] items-center gap-1.5 rounded-full border border-[#0E2439]/20 px-3.5 text-[13px] font-semibold text-[#0E2439]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
              <a
                href="#estimate"
                className="hidden sm:inline-flex h-[44px] items-center justify-center rounded-full bg-[#0E2439] px-5 text-[13.5px] font-semibold text-white hover:bg-[#193A59] transition-colors"
              >
                Request Estimate
              </a>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
                className="inline-flex md:hidden h-[44px] w-[44px] items-center justify-center rounded-full border border-[#0E2439]/15 text-[#0E2439] cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Drawer Portal */}
        {mounted && menuOpen
          ? createPortal(
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${businessName} menu`}
                className="fixed inset-0 z-[200] flex justify-end bg-[#0E2439]/70 md:hidden"
                onClick={() => setMenuOpen(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-full w-full max-w-[320px] flex-col justify-between bg-[#FAF8F5] p-6 text-[#0E2439] shadow-2xl"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E5DDD0] pb-4">
                      <span className="text-[18px] font-bold uppercase tracking-[0.06em]">
                        {shortBrand}
                      </span>
                      <button
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#0E2439]/15 cursor-pointer"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <nav className="mt-6 flex flex-col">
                      {[
                        ["Services", "#services"],
                        ["Reviews", "#reviews"],
                        ["Guarantees", "#difference"],
                        ["Service Areas", "#areas"],
                        ["Request Estimate", "#estimate"],
                      ].map(([label, href]) => (
                        <a
                          key={href}
                          href={href}
                          onClick={() => setMenuOpen(false)}
                          className="border-b border-[#E5DDD0] py-4 text-[17px] font-semibold"
                        >
                          {label}
                        </a>
                      ))}
                    </nav>
                  </div>
                  <a
                    href={`tel:${phoneHref}`}
                    className="flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#0E2439] text-[15px] font-semibold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    Call {phone}
                  </a>
                </div>
              </div>,
              document.body
            )
          : null}

        <main id="top">
          {/* S1: Moen-faithful Full-Bleed Architectural Hero with Bottom-Split Layout */}
          <section className="relative h-[580px] sm:h-[640px] lg:h-[680px] w-full overflow-hidden bg-[#0E2439]">
            <img
              src="/demos/plumbing/plumb-hero.jpg"
              alt={`Modern ${city} kitchen remodel with matte-black faucet and marble island`}
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E2439]/85 via-[#0E2439]/25 to-[#0E2439]/15"
            />

            <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <h1 className="max-w-[700px] font-serif text-[40px] sm:text-[56px] lg:text-[68px] font-normal leading-[1.04] tracking-[-0.02em] text-white">
                Honest {city} plumbing built to last.
              </h1>

              <div className="mt-5 max-w-[400px] lg:mt-0 lg:pb-1">
                <p className="text-[15px] sm:text-[16px] leading-[1.55] text-white/90">
                  Upfront flat-rate pricing before we turn a wrench. Backed by a
                  2-year workmanship warranty across {regionLabel}.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#estimate"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#C87A19] px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#A86411]"
                  >
                    Get Flat-Rate Estimate
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* S2: Portrait Category Card Strip */}
          <section id="services" className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-22 scroll-mt-24">
            <div className="text-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52606D]">
                Licensed Plumbing Services
              </p>
              <h2 className="mt-2.5 font-serif text-[32px] sm:text-[42px] leading-[1.1] text-[#0E2439]">
                Emergency fixes, water heaters, and clean upgrades.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat) => (
                <a
                  key={cat.id}
                  href="#estimate"
                  className="group relative aspect-[3/4] overflow-hidden rounded-[12px] bg-[#0E2439]"
                >
                  <img
                    src={cat.img}
                    alt={cat.title}
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E2439]/80 via-[#0E2439]/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="text-[20px] font-semibold leading-tight">
                        {cat.title}
                      </p>
                      <p className="mt-1 text-[13px] text-white/80">{cat.sub}</p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#0E2439] transition-transform group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* S3: Moen-faithful 50/50 Split Banner */}
          <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-22">
            <div className="grid grid-cols-1 overflow-hidden rounded-[16px] lg:grid-cols-2">
              <div className="flex flex-col items-center justify-center bg-[#EFE9DF] p-10 text-center sm:p-16">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C87A19]">
                  Zero Hourly Surprises
                </p>
                <h2 className="mt-3 font-serif text-[36px] sm:text-[46px] leading-[1.08] text-[#0E2439]">
                  The Flat-Rate Promise
                </h2>
                <p className="mt-4 max-w-[400px] text-[15.5px] leading-[1.6] text-[#3F4E5C]">
                  Every leak, heater swap, and drain clear comes with a written
                  price before work begins. The quote matches your invoice to
                  the penny.
                </p>
                <a
                  href="#estimate"
                  className="mt-7 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0E2439] px-7 text-[14.5px] font-semibold text-white hover:bg-[#193A59] transition-colors"
                >
                  Request Written Quote
                </a>
              </div>

              <div className="relative min-h-[380px] sm:min-h-[480px] bg-[#0E2439]">
                <img
                  src="/demos/plumbing/plumb-bath-remodel.jpg"
                  alt={`Clean ${city} bathroom remodel with freestanding soaking tub`}
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
                <div className="hidden sm:block absolute bottom-6 left-6 w-[220px] rounded-[12px] bg-white p-4 shadow-xl border border-[#E5DDD0]">
                  <div className="flex items-center gap-1 text-[#C87A19]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2 text-[22px] font-bold text-[#0E2439]">
                    {rating} / 5.0
                  </p>
                  <p className="text-[12px] text-[#52606D]">
                    {reviewCount} verified {city} reviews
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* S4: Featured Reviews & Projects Strip */}
          <section id="reviews" className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24 scroll-mt-24">
            <div className="text-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52606D]">
                {regionLabel} Homeowners
              </p>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] leading-[1.1] text-[#0E2439]">
                {isCustom
                  ? `Trusted across ${city} & surrounding ${state} neighborhoods.`
                  : "Trusted across South Congress, Cedar Park & Round Rock."}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {reviews.map((rev, idx) => {
                const imgs = [
                  "/fieldward/fw-clean-plumbing-editorial.jpg",
                  "/demos/plumbing/plumb-water-heater.jpg",
                  "/demos/plumbing/plumb-kitchen-sink.jpg",
                ];
                return (
                  <article
                    key={rev.author}
                    className="overflow-hidden rounded-[12px] border border-[#E5DDD0] bg-white"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE9DF]">
                      <img
                        src={imgs[idx]}
                        alt={rev.service}
                        loading="eager"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-1 text-[#C87A19]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <h3 className="mt-3 text-[18px] font-semibold text-[#0E2439]">
                        {rev.service}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.6] text-[#3F4E5C]">
                        &ldquo;{rev.text}&rdquo;
                      </p>
                      <p className="mt-4 font-mono text-[12px] text-[#52606D]">
                        {rev.author} · {rev.location}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* S5: Moen-faithful 3x2 Frosted Trust Grid over Atmospheric Backdrop */}
          <section id="difference" className="relative py-20 sm:py-26 overflow-hidden scroll-mt-20">
            <img
              src="/demos/plumbing/plumb-kitchen-sink.jpg"
              alt="Clean modern kitchen sink fixture"
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0E2439]/78"
            />

            <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5D3A2]">
                The {shortBrand} Difference
              </p>
              <h2 className="mt-3 max-w-[680px] font-serif text-[36px] sm:text-[50px] leading-[1.06] text-white">
                For anyone who relies on running water. Choose {shortBrand}.
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {differenceCards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[12px] bg-[#FAF8F5]/95 p-6 shadow-md"
                  >
                    <h3 className="text-[18px] font-semibold text-[#0E2439]">
                      {card.title}
                    </h3>
                    <div className="my-3 h-px w-full bg-[#D8CFC2]" />
                    <p className="text-[14.5px] leading-[1.6] text-[#3F4E5C]">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* S6: Interactive Service Switcher (Moen Bestsellers Swatch Mirror) + Estimate Form */}
          <section id="estimate" className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24 scroll-mt-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left 7: Interactive Service Selector */}
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52606D]">
                  Most Requested Jobs
                </p>
                <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] leading-[1.1] text-[#0E2439]">
                  Select a service to see pricing info.
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {serviceTiers.map((tier, idx) => {
                    const active = idx === activeTier;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => {
                          setActiveTier(idx);
                          setIssue(tier.name);
                        }}
                        className={`overflow-hidden rounded-[12px] border text-left transition-all cursor-pointer bg-white ${
                          active
                            ? "border-[#0E2439] ring-1 ring-[#0E2439]"
                            : "border-[#E5DDD0] hover:border-[#0E2439]/40"
                        }`}
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE9DF]">
                          <img
                            src={tier.img}
                            alt={tier.name}
                            loading="eager"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[15.5px] font-semibold text-[#0E2439]">
                              {tier.name}
                            </h3>
                            <ChevronRight className="h-4 w-4 shrink-0 text-[#C87A19]" />
                          </div>
                          <p className="mt-1 text-[13.5px] font-semibold text-[#C87A19]">
                            {tier.price}
                          </p>
                          <p className="mt-1 text-[12.5px] text-[#52606D]">
                            {tier.detail}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5">
                            {tier.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="h-3.5 w-3.5 rounded-full border border-black/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                            <span className="ml-1 text-[11px] font-mono text-[#52606D]">
                              {tier.note}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right 5: Working Inline-Validated Estimate Form */}
              <div className="lg:col-span-5 rounded-[16px] border border-[#E5DDD0] bg-white p-7 sm:p-9 shadow-[0_16px_48px_rgba(14,36,57,0.06)]">
                {submitted ? (
                  <div>
                    <ShieldCheck className="h-8 w-8 text-[#C87A19]" />
                    <h3 className="mt-3 font-serif text-[30px] text-[#0E2439]">
                      Request received.
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#3F4E5C]">
                      Thanks, {name}. Our {city} dispatcher would text or call{" "}
                      <strong>{formPhone}</strong> within 15 minutes regarding{" "}
                      <strong>{issue}</strong> in {zip}.
                    </p>
                    <p className="mt-3 rounded-[8px] bg-[#FAF8F5] border border-[#E5DDD0] px-3 py-2 text-[12px] font-mono text-[#52606D]">
                      Demo preview: no real dispatch was sent.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setFormPhone("");
                        setZip("");
                      }}
                      className="mt-5 inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#0E2439] px-6 text-[14px] font-semibold text-[#0E2439] cursor-pointer"
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C87A19]">
                      Same-Day Dispatch
                    </p>
                    <h3 className="mt-2 font-serif text-[30px] text-[#0E2439]">
                      Request a flat-rate quote
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#52606D]">
                      No obligation. Written price before any work starts.
                    </p>

                    <div className="mt-6 space-y-4">
                      <div>
                        <label htmlFor="plumb-name" className="block text-[12px] font-semibold text-[#0E2439] mb-1">
                          Your Name *
                        </label>
                        <input
                          id="plumb-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (error) setError("");
                          }}
                          placeholder="Jordan Rivera"
                          className="w-full h-[46px] rounded-[8px] border border-[#D8CFC2] px-3.5 text-[14px] focus:border-[#0E2439] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="plumb-phone" className="block text-[12px] font-semibold text-[#0E2439] mb-1">
                            Phone Number *
                          </label>
                          <input
                            id="plumb-phone"
                            type="tel"
                            value={formPhone}
                            onChange={(e) => {
                              setFormPhone(e.target.value);
                              if (error) setError("");
                            }}
                            placeholder={phone}
                            className="w-full h-[46px] rounded-[8px] border border-[#D8CFC2] px-3.5 text-[14px] focus:border-[#0E2439] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="plumb-zip" className="block text-[12px] font-semibold text-[#0E2439] mb-1">
                            ZIP Code *
                          </label>
                          <input
                            id="plumb-zip"
                            type="text"
                            maxLength={5}
                            value={zip}
                            onChange={(e) => {
                              setZip(e.target.value);
                              if (error) setError("");
                            }}
                            placeholder="78704"
                            className="w-full h-[46px] rounded-[8px] border border-[#D8CFC2] px-3.5 text-[14px] focus:border-[#0E2439] focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="plumb-issue" className="block text-[12px] font-semibold text-[#0E2439] mb-1">
                          Service Needed
                        </label>
                        <select
                          id="plumb-issue"
                          value={issue}
                          onChange={(e) => setIssue(e.target.value)}
                          className="w-full h-[46px] rounded-[8px] border border-[#D8CFC2] bg-white px-3.5 text-[14px] focus:border-[#0E2439] focus:outline-none"
                        >
                          <option>Emergency Leak</option>
                          {serviceTiers.map((t) => (
                            <option key={t.id}>{t.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {error && (
                      <p role="alert" className="mt-3 text-[13px] font-medium text-[#B84A24]">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-6 flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#0E2439] text-[14.5px] font-semibold text-white hover:bg-[#193A59] transition-colors cursor-pointer"
                    >
                      Book Callback
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>

        {/* Moen-faithful Footer with 4px Brass-to-Navy Gradient Top Rule */}
        <footer id="areas" className="relative z-10 bg-[#EFE9DF] text-[#0E2439]">
          <div className="h-[4px] w-full bg-gradient-to-r from-[#C87A19] via-[#7C5332] to-[#0E2439]" />
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 py-14 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[20px] font-bold uppercase tracking-[0.06em]">
                <Droplets className="h-5 w-5 text-[#C87A19]" />
                {isCustom ? businessName : "Red River Plumbing"}
              </p>
              <p className="mt-3 max-w-[420px] text-[14.5px] leading-[1.6] text-[#3F4E5C]">
                {footerTagline} Licensed, bonded, and ready 24/7.
              </p>
              <a
                href={`tel:${phoneHref}`}
                className="mt-5 inline-flex min-h-[45px] items-center justify-center gap-2 rounded-full bg-[#0E2439] px-6 text-[14px] font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                {phone}
              </a>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
                Services
              </h3>
              <ul className="mt-3 space-y-2 text-[14px]">
                {demoPlumbing.services.map((s) => (
                  <li key={s.title}>
                    <a href="#estimate" className="hover:text-[#C87A19]">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
                {regionLabel}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#3F4E5C]">
                {serviceAreasText}
              </p>
              <p className="mt-4 font-mono text-[11.5px] whitespace-nowrap text-[#52606D]">
                {licenseNumber}
              </p>
            </div>
          </div>
          <div className="border-t border-[#D8CFC2] px-4 py-5 sm:px-8">
            <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#52606D]">
              <p>
                © 2026 {businessName} ·{" "}
                {isCustom ? "Concept Preview by Fieldward" : "Sample Demo Site"}
              </p>
              <a href="#top" className="hover:text-[#0E2439]">
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>
    </SmoothScrollEngine>
  );
}
