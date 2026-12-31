"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronRight,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  ThermometerSun,
  X,
} from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { demoHvac } from "@/data/prospects/demo-hvac";
import type { DynamicPreviewProfile } from "@/lib/dynamic-previews";

export function HvacFlagshipPage({
  prospect,
}: {
  prospect?: DynamicPreviewProfile;
} = {}) {
  const isCustom = Boolean(prospect);
  const businessName = prospect?.businessName ?? demoHvac.businessName;
  const shortBrand = prospect?.shortBrand ?? "summit air";
  const city = prospect?.city ?? demoHvac.city;
  const state = prospect?.state ?? demoHvac.state;
  const phone = prospect?.phone ?? demoHvac.phone;
  const phoneHref = prospect?.phoneHref ?? demoHvac.phoneHref;
  const licenseNumber = prospect?.licenseNumber ?? demoHvac.licenseNumber;
  const rating = prospect?.rating ?? "4.9";
  const reviewCount = prospect?.reviewCount ?? "418";
  const regionLabel = isCustom ? `${city}, ${state}` : "Phoenix Valley";
  const slug = prospect?.slug ?? demoHvac.slug;
  const steps = [
    {
      num: "01",
      title: "2-Hour Arrival Window",
      text: "Text alerts when your tech is 20 minutes away so you never wait around the house.",
      img: "/fieldward/real-hvac-tech.jpg",
    },
    {
      num: "02",
      title: "Honest Diagnostics",
      text: "Zero sales commissions. We show the failed part first and repair before replacing.",
      img: "/demos/hvac/hvac-thermostat-interior.jpg",
    },
    {
      num: "03",
      title: "Upfront Flat Price",
      text: "Approve your exact repair or SEER2 heat pump quote before we begin any work.",
      img: "/demos/hvac/hvac-hero.jpg",
    },
    {
      num: "04",
      title: "Balanced Comfort",
      text: "Every room load-calculated and airflow-tested so summer bills stay noticeably lower.",
      img: "/demos/hvac/hvac-home-exterior.jpg",
    },
  ];
  const useCases = [
    {
      title: "Same-Day AC Repair",
      sub: "Capacitors, coils & warm vents fixed today",
      img: "/fieldward/real-hvac-tech.jpg",
    },
    {
      title: "Heat Pumps & SEER2",
      sub: isCustom
        ? `Variable-speed upgrades for lower ${state} bills`
        : "Variable-speed upgrades for lower SRP bills",
      img: "/demos/hvac/hvac-thermostat-interior.jpg",
    },
    {
      title: "Ductless Mini-Splits",
      sub: "Quiet cooling for garages & additions in 1 day",
      img: "/demos/hvac/hvac-hero.jpg",
    },
  ];
  const reviews = isCustom
    ? [
        {
          author: "Carlos M.",
          location: city,
          rating: 5,
          service: "Same-Day AC Repair",
          text: `Our AC went out in the afternoon and ${businessName} had us cool again before dinner with honest flat-rate pricing.`,
        },
        {
          author: "Rachel B.",
          location: city,
          rating: 5,
          service: "Heat Pump Upgrade",
          text: `Zero high-pressure sales pitch. They showed us the exact issue, laid out clean options, and wrapped up right on time.`,
        },
        {
          author: "Trevor S.",
          location: city,
          rating: 5,
          service: "Seasonal Tune-Up",
          text: `Arrived right inside the text window, walked through airflow readings, and left everything spotless.`,
        },
      ]
    : demoHvac.reviews;

  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [zip, setZip] = useState("");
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

  const handleStepNext = () => {
    trackRef.current?.scrollBy({ left: 360, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailOrPhone.trim().length < 5) {
      setError("Please enter a phone number or email.");
      return;
    }
    if (!/^\d{5}$/.test(zip.trim())) {
      setError(`Enter a valid 5-digit ${city} ZIP code.`);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-[#FFFFFF] text-[#1E1713] overflow-x-clip">
        <PreviewBanner
          businessName={businessName}
          isDemo={!isCustom}
          slug={slug}
          contactEmail={prospect?.contactEmail}
        />

        {/* Mill-faithful Terracotta Announcement Bar */}
        <div className="bg-[#C85A2B] px-4 py-3 text-center text-[13px] font-medium text-white">
          {isCustom
            ? `Same-day AC repair across ${city}, ${state} · `
            : "Same-day AC repair across Phoenix, Scottsdale & Tempe · "}
          <a
            href={`tel:${phoneHref}`}
            className="font-semibold underline underline-offset-2"
          >
            Call {phone}
          </a>
        </div>

        {/* Sticky Minimal Header */}
        <header className="sticky top-0 z-40 h-[68px] border-b border-[#EAE3D8] bg-[#FFFFFF]/95 backdrop-blur-xs">
          <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 sm:px-8">
            <a href="#top" className="inline-flex items-center gap-2 text-[#0F2D27]">
              <ThermometerSun className="h-5 w-5 text-[#C85A2B]" />
              <span className="font-quilt text-[22px] font-semibold tracking-[-0.02em]">
                {shortBrand}
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#1E1713]">
              <a href="#how" className="hover:text-[#0F2D27]">
                How It Works
              </a>
              <a href="#services" className="hover:text-[#0F2D27]">
                Systems
              </a>
              <a href="#reviews" className="hover:text-[#0F2D27]">
                Reviews
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href="#quote"
                className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#0F2D27] px-5 text-[13.5px] font-semibold text-white hover:bg-[#19463D] transition-colors"
              >
                Book Service
              </a>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
                className="inline-flex md:hidden h-[44px] w-[44px] items-center justify-center rounded-full border border-[#1E1713]/15 cursor-pointer"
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
                className="fixed inset-0 z-[200] flex justify-end bg-[#0F2D27]/75 md:hidden"
                onClick={() => setMenuOpen(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-full w-full max-w-[320px] flex-col justify-between bg-[#F8F6F1] p-6 text-[#1E1713]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E4DDD2] pb-4">
                      <span className="font-quilt text-[22px] font-semibold text-[#0F2D27]">
                        {shortBrand}
                      </span>
                      <button
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#1E1713]/15 cursor-pointer"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <nav className="mt-6 flex flex-col">
                      {[
                        ["How It Works", "#how"],
                        ["Systems", "#services"],
                        ["Reviews", "#reviews"],
                        ["Book Service", "#quote"],
                      ].map(([label, href]) => (
                        <a
                          key={href}
                          href={href}
                          onClick={() => setMenuOpen(false)}
                          className="border-b border-[#E4DDD2] py-4 text-[17px] font-semibold"
                        >
                          {label}
                        </a>
                      ))}
                    </nav>
                  </div>
                  <a
                    href={`tel:${phoneHref}`}
                    className="flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#0F2D27] text-[15px] font-semibold text-white"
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
          {/* S1: Mill-faithful 3-Column Vertical Photo Triptych Hero */}
          <section className="relative h-[580px] sm:h-[680px] lg:h-[740px] w-full overflow-hidden bg-[#0F2D27]">
            <div className="grid h-full w-full grid-cols-1 lg:grid-cols-3">
              <img
                src="/demos/hvac/hvac-hero.jpg"
                alt={`Bright sunlit ${city} living room staying cool`}
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
              <img
                src="/fieldward/real-hvac-tech.jpg"
                alt="HVAC technician inspecting an outdoor Carrier condenser unit"
                loading="eager"
                className="hidden lg:block h-full w-full object-cover object-center"
              />
              <img
                src="/demos/hvac/hvac-thermostat-interior.jpg"
                alt="Modern brushed steel smart thermostat on clean interior wall"
                loading="eager"
                className="hidden lg:block h-full w-full object-cover object-center"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1E1713]/75 via-[#1E1713]/45 to-[#1E1713]/35"
            />

            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center">
              <h1 className="max-w-[820px] font-quilt text-[42px] sm:text-[62px] lg:text-[74px] font-normal leading-[1.03] tracking-[-0.02em] text-white">
                {isCustom ? (
                  <>
                    Fast {city} cooling.
                    <br />
                    Skip the sales pitch.
                  </>
                ) : (
                  <>
                    Beat 112° heat.
                    <br />
                    Skip the sales pitch.
                  </>
                )}
              </h1>
              <p className="mt-5 max-w-[540px] text-[15.5px] sm:text-[17.5px] leading-[1.55] text-white/90">
                Honest, no-commission AC repair and quiet heat pump upgrades
                across {regionLabel}.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#quote"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0F2D27] px-7 text-[14.5px] font-semibold text-white hover:bg-[#19463D] transition-colors"
                >
                  Book Same-Day Service
                </a>
                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/65 bg-white/10 px-7 text-[14.5px] font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition-colors"
                >
                  Explore Systems
                </a>
              </div>
            </div>
          </section>

          {/* S2: Minimal Trust Strip */}
          <section className="border-b border-[#EAE3D8] bg-[#F8F6F1] py-6">
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5C524C]">
              <span className="whitespace-nowrap">{licenseNumber}</span>
              <span>NATE Certified</span>
              <span>No-Commission Techs</span>
              <span>0% APR Financing</span>
              <span>{rating} ★ Google Rating</span>
            </div>
          </section>

          {/* S3: Mill-faithful 4-Step Numbered Process Carousel */}
          <section id="how" className="py-16 sm:py-24 scroll-mt-20">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-[32px] sm:text-[46px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#1E1713]">
                    Cooling service the smart way
                  </h2>
                  <p className="mt-2.5 text-[16px] text-[#5C524C]">
                    Four straightforward steps from warm vents back to whisper-quiet air.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleStepNext}
                  aria-label="Scroll steps right"
                  className="hidden sm:inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-[#D8CFC2] bg-white text-[#0F2D27] hover:border-[#0F2D27] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div
                ref={trackRef}
                className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {steps.map((st) => (
                  <article
                    key={st.num}
                    className="w-[290px] sm:w-[330px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-[#EAE3D8] bg-[#F8F6F1]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#1E1713]">
                      <img
                        src={st.img}
                        alt={st.title}
                        loading="eager"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <span className="font-mono text-[12px] font-bold text-[#C85A2B]">
                        {st.num}
                      </span>
                      <h3 className="mt-1.5 text-[20px] font-semibold text-[#1E1713]">
                        {st.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.55] text-[#5C524C]">
                        {st.text}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* S4: Oversized Impact Stat + Wide Interior w/ Overlapping Service Card + 3-Col Guarantees */}
          <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24">
            <div className="mx-auto max-w-[780px] text-center">
              <p className="font-quilt text-[38px] sm:text-[56px] leading-[1.06] tracking-[-0.02em]">
                <span className="text-[#0F2D27]">
                  {isCustom ? `${reviewCount}+ ${city} homes` : "418+ Valley homes"}
                </span>{" "}
                <span className="text-[#1E1713]">kept cool every summer</span>
              </p>
              <p className="mt-3 text-[16px] text-[#5C524C]">
                {isCustom
                  ? `Licensed ${state} cooling specialists serving ${city} and nearby neighborhoods.`
                  : "Licensed Arizona cooling specialists serving Phoenix, Scottsdale, Mesa, and Gilbert."}
              </p>
            </div>

            <div className="relative mt-10">
              <div className="overflow-hidden rounded-[24px] bg-[#F8F6F1] aspect-[16/9] max-h-[560px]">
                <img
                  src="/demos/hvac/hvac-hero.jpg"
                  alt={`Calm sunlit ${city} living room`}
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="relative mx-auto -mt-12 sm:-mt-16 max-w-3xl rounded-[22px] border border-[#EAE3D8] bg-white p-6 sm:p-8 shadow-[0_24px_60px_rgba(30,23,19,0.12)] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[22px] font-semibold text-[#1E1713]">
                    Same-Day AC Repair &amp; Tune-Up
                  </p>
                  <p className="mt-1 text-[14px] text-[#5C524C]">
                    Flat diagnostic quoted before work · 10-year parts warranty on installs
                  </p>
                </div>
                <a
                  href="#quote"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-full bg-[#0F2D27] px-7 text-[14.5px] font-semibold text-white hover:bg-[#19463D] transition-colors"
                >
                  Request service
                </a>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#EAE3D8] pt-8 sm:grid-cols-3">
              {demoHvac.guarantees.map((g) => (
                <div key={g.title} className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#0F2D27] mt-0.5" />
                  <div>
                    <h3 className="text-[15.5px] font-semibold text-[#1E1713]">
                      {g.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.55] text-[#5C524C]">
                      {g.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* S5: Full-Bleed Lifestyle Banner */}
          <section className="relative h-[480px] sm:h-[580px] w-full overflow-hidden bg-[#0F2D27]">
            <img
              src="/demos/hvac/hvac-home-exterior.jpg"
              alt={`Modern white stucco ${city} home exterior under blue sky`}
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#1E1713]/80 via-[#1E1713]/35 to-transparent"
            />
            <div className="absolute inset-0 mx-auto flex max-w-[1400px] items-end px-5 pb-12 sm:px-8 sm:pb-16">
              <div className="max-w-[460px] text-white">
                <h2 className="text-[36px] sm:text-[46px] font-semibold leading-[1.08] tracking-[-0.025em]">
                  Seasonal Maintenance Club
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.55] text-white/90">
                  Spring cooling and fall heating tune-ups, coil rinsing,
                  priority peak-summer dispatch, and 15% off repairs.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="#quote"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-white px-6 text-[14.5px] font-semibold text-[#0F2D27] hover:bg-[#F8F6F1]"
                  >
                    Join the club
                  </a>
                  <span className="font-mono text-[13px] text-white/85">
                    0% APR on new installs
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* S6: 3-Column Equal Vertical Use-Case Cards */}
          <section id="services" className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24 scroll-mt-20">
            <h2 className="text-center text-[32px] sm:text-[46px] font-semibold tracking-[-0.025em] text-[#1E1713]">
              Built for {city} homes
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {useCases.map((u) => (
                <a
                  key={u.title}
                  href="#quote"
                  className="group relative h-[380px] sm:h-[430px] overflow-hidden rounded-[20px] bg-[#0F2D27]"
                >
                  <img
                    src={u.img}
                    alt={u.title}
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-[#1E1713]/70 via-transparent to-[#1E1713]/35"
                  />
                  <div className="absolute left-6 top-6 right-6 text-white">
                    <h3 className="font-quilt text-[28px] leading-[1.12]">
                      {u.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-white/85">{u.sub}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* S7: Asymmetric Social Proof Bento Grid */}
          <section id="reviews" className="bg-[#F8F6F1] py-16 sm:py-24 scroll-mt-20">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
              <div className="mx-auto max-w-[600px] text-center">
                <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.025em] text-[#1E1713]">
                  What {isCustom ? city : "Valley"} homeowners say
                </h2>
                <p className="mt-2 text-[15.5px] text-[#5C524C]">
                  {isCustom
                    ? `Real heating and cooling repairs across ${regionLabel}.`
                    : "Real repairs from Arcadia, Scottsdale, and Tempe."}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {/* Dark Rating Summary Card */}
                <div className="flex flex-col justify-between rounded-[22px] bg-[#0F2D27] p-7 text-white">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5C199]">
                    Google Verified
                  </p>
                  <div className="my-6">
                    <p className="text-[54px] font-semibold leading-none tracking-[-0.03em]">
                      {rating}
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-[#C85A2B]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-2 text-[14px] text-white/75">
                      {reviewCount} reviews across {regionLabel}
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-white/60">
                    {licenseNumber}
                  </p>
                </div>

                {reviews.map((rev) => (
                  <article
                    key={rev.author}
                    className="flex flex-col justify-between rounded-[22px] border border-[#E4DDD2] bg-white p-7"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-[#C85A2B]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="mt-4 text-[14.5px] leading-[1.6] text-[#2B231E]">
                        &ldquo;{rev.text}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#EAE3D8] pt-4">
                      <p className="text-[14px] font-semibold text-[#1E1713]">
                        {rev.author}
                      </p>
                      <p className="text-[12.5px] text-[#5C524C]">
                        {rev.service} · {rev.location}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* S8: Dark Desert Pine Pre-Footer Capture Band */}
          <section id="quote" className="bg-[#0F2D27] py-16 sm:py-20 text-white scroll-mt-20">
            <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-2">
              <div>
                <h2 className="text-[30px] sm:text-[40px] font-semibold leading-[1.12] tracking-[-0.02em]">
                  Need AC repair or a quote today?
                </h2>
                <p className="mt-2.5 text-[15.5px] text-white/75">
                  Leave your phone or email plus ZIP code. No commission sales reps.
                </p>
              </div>

              <div>
                {submitted ? (
                  <div className="rounded-[20px] bg-white/10 p-6 border border-white/15">
                    <p className="text-[18px] font-semibold">
                      Request received for {zip}.
                    </p>
                    <p className="mt-1 text-[14px] text-white/80">
                      Demo preview: our dispatcher would contact{" "}
                      <strong>{emailOrPhone}</strong> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmailOrPhone("");
                        setZip("");
                      }}
                      className="mt-4 rounded-full border border-white/30 px-5 py-2 text-[13px] font-semibold cursor-pointer"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3">
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input
                        type="text"
                        value={emailOrPhone}
                        onChange={(e) => {
                          setEmailOrPhone(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="Phone number or email"
                        aria-label="Phone number or email"
                        className="h-[50px] flex-1 rounded-full bg-white px-5 text-[14.5px] text-[#1E1713] placeholder:text-[#786D66] focus:outline-none"
                      />
                      <input
                        type="text"
                        maxLength={5}
                        value={zip}
                        onChange={(e) => {
                          setZip(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="ZIP"
                        aria-label="ZIP code"
                        className="h-[50px] w-full sm:w-[110px] rounded-full bg-white px-5 text-[14.5px] text-[#1E1713] placeholder:text-[#786D66] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex h-[50px] shrink-0 items-center justify-center rounded-full bg-[#C85A2B] px-7 text-[14.5px] font-semibold text-white hover:bg-[#AE4B21] transition-colors cursor-pointer"
                      >
                        Submit
                      </button>
                    </div>
                    {error && (
                      <p role="alert" className="text-[13px] font-medium text-[#FFD3C0]">
                        {error}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>

        {/* Minimal 4-Col Warm Footer */}
        <footer className="relative z-10 bg-[#F8F6F1] text-[#1E1713]">
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 px-4 py-12 sm:px-8 lg:grid-cols-4">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C524C]">
                Services
              </h3>
              <ul className="mt-3 space-y-2 text-[14px]">
                {demoHvac.services.map((s) => (
                  <li key={s.title}>
                    <a href="#quote" className="hover:text-[#C85A2B]">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C524C]">
                {regionLabel}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#5C524C]">
                {isCustom
                  ? `${city} & Surrounding ${state} Areas`
                  : demoHvac.serviceAreas.slice(0, 4).join(" · ")}
              </p>
              {!isCustom && (
                <p className="mt-1 text-[14px] leading-[1.7] text-[#5C524C]">
                  {demoHvac.serviceAreas.slice(4).join(" · ")}
                </p>
              )}
            </div>
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C524C]">
                Hours
              </h3>
              <p className="mt-3 text-[14px] text-[#5C524C]">{demoHvac.hours}</p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C524C]">
                Dispatch
              </h3>
              <a
                href={`tel:${phoneHref}`}
                className="mt-3 inline-block text-[16px] font-semibold text-[#0F2D27]"
              >
                {phone}
              </a>
              <p className="mt-2 font-mono text-[11.5px] whitespace-nowrap text-[#5C524C]">
                {licenseNumber}
              </p>
            </div>
          </div>
          <div className="border-t border-[#E4DDD2] px-4 py-5 sm:px-8">
            <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#5C524C]">
              <p>
                © 2026 {businessName} ·{" "}
                {isCustom ? "Concept Preview by Fieldward" : "Sample Demo Site"}
              </p>
              <a href="#top" className="hover:text-[#0F2D27]">
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>
    </SmoothScrollEngine>
  );
}
