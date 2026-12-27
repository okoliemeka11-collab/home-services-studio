"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, Phone, Star, X } from "lucide-react";

const OWNER_STORIES = [
  {
    stat: "-28%",
    label: "July APS Bill",
    quote:
      "Variable-speed SEER2 kept our west bedrooms cool at 72°F all through July without the old unit roaring on every 15 minutes.",
    owner: "Devon & Maya R.",
    area: "Scottsdale, AZ",
  },
  {
    stat: "78 min",
    label: "112°F Dispatch",
    quote:
      "Another company quoted a $13k replacement. Summit replaced a blown capacitor for a flat fee in under an hour.",
    owner: "Carlos M.",
    area: "Arcadia, Phoenix",
  },
  {
    stat: "42 dB",
    label: "Casita Mini-Split",
    quote:
      "You can barely hear it running in our studio office. Exterior line-hide trim matched our stucco cleanly in one day.",
    owner: "Priya S.",
    area: "Tempe, AZ",
  },
];

const MARQUEE_ITEMS = [
  "NATE CERTIFIED",
  "AZ ROC #319842",
  "SRP APPROVED",
  "APS REBATE PARTNER",
  "4.9★ · 418+ REVIEWS",
  "NO-COMMISSION TECHS",
];

/**
 * S10 — Dark charcoal testimonial band
 * S11 — #F3F2F2 Side-by-side Old AC System vs Summit SEER2 System
 * S13 — Continuous dual-track certification marquee
 * S14 — Full-bleed Phoenix desert banner
 * S15 — Dual dark #1A1A1A product CTA cards with dual-arrow circular hover swap
 * S16 — Booking card (#quote) + Dark #1F1F1F 5-column footer + Lenis Back to top
 */
export function HvacComparisonAndFooter() {
  const [need, setNeed] = useState("Same-Day AC Repair");
  const [zip, setZip] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onSelectNeed = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === "string" && detail.length > 0) {
        setNeed(detail);
        setDone(false);
        setFormError("");
      }
    };
    window.addEventListener("hvac:select-booking-need", onSelectNeed);
    return () =>
      window.removeEventListener("hvac:select-booking-need", onSelectNeed);
  }, []);

  const jumpToSpec = (idx: number) => {
    window.dispatchEvent(new CustomEvent("hvac:select-spec", { detail: idx }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip.trim())) {
      setFormError("Please enter a valid 5-digit Arizona ZIP code.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setFormError("Please enter a valid 10-digit phone number.");
      return;
    }
    setFormError("");
    setDone(true);
  };

  const handleBackToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.45 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* S10: Dark Charcoal Hardware Macro Testimonial Band */}
      <section className="bg-[#1A1A1A] text-white py-20 sm:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[920px] text-center">
          <blockquote className="font-span text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.18] tracking-[-0.025em] font-medium">
            &ldquo;Our July electric bill dropped nearly 28% and it was the
            cleanest mechanical install I&apos;ve ever seen.&rdquo;
          </blockquote>
          <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-white/65">
            — Jordan L. · Scottsdale, AZ
          </p>
        </div>
      </section>

      {/* S11: #F3F2F2 Comparison Cards (Old AC System vs Summit SEER2) */}
      <section
        id="compare"
        className="scroll-mt-24 bg-[#F3F2F2] text-[#1F1F1F] py-20 sm:py-28 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <h2 className="font-span font-medium text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.06] tracking-[-0.03em] max-w-[640px]">
              Summit reinvented residential cooling for Arizona
            </h2>
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full border border-[#1F1F1F] px-6 py-2.5 text-[14px] font-medium hover:bg-[#1F1F1F] hover:text-white transition-colors self-start sm:self-end"
            >
              Get Honest Quote
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Old AC Card */}
            <div className="rounded-3xl bg-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 className="font-span text-[28px] font-medium text-[#1F1F1F]">
                  Old AC System
                </h3>
                <ul className="mt-5 space-y-3 text-[15px] text-[#6F7070]">
                  {[
                    "Loud single-stage starts & hot back bedrooms",
                    "Sky-high peak SRP / APS July bills",
                    "High-commission repair techs pushing replacements",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <X className="h-5 w-5 text-[#E53935] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAEAEA]">
                <img
                  src="/previews/hvac/card-old-ac.jpg"
                  alt="Old weathered boxy residential central AC unit"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Summit SEER2 Card */}
            <div className="rounded-3xl bg-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 className="font-span text-[28px] font-medium text-[#1F1F1F]">
                  Summit SEER2 System
                </h3>
                <ul className="mt-5 space-y-3 text-[15px] text-[#1F1F1F]">
                  {[
                    "Whisper-quiet variable-speed comfort within ±1°F",
                    "Up to 28% lower summer electricity bills",
                    "10-year parts warranty & zero-commission honesty",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Circle className="h-4 w-4 text-[#10B981] stroke-[3] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAEAEA]">
                <img
                  src="/previews/demo-hvac-hero.jpg"
                  alt="Modern sunlit living room with sleek smart thermostat"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S12: Phoenix Valley Owner Stories Row */}
      <section className="bg-white text-[#1F1F1F] py-20 sm:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F94F00] mb-2">
                Owner Stories · 4.9★ Across 418+ Homes
              </p>
              <h2 className="font-span font-medium text-[clamp(1.95rem,3.2vw,2.85rem)] leading-[1.08] tracking-[-0.03em]">
                Verified results across the Valley
              </h2>
            </div>
            <a
              href="#quote"
              className="text-[14px] font-semibold text-[#1F1F1F] underline underline-offset-4 hover:text-[#F94F00] transition-colors self-start sm:self-end"
            >
              Book your diagnostic →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OWNER_STORIES.map((story) => (
              <article
                key={story.owner}
                className="rounded-3xl bg-[#F3F2F2] p-7 sm:p-8 flex flex-col justify-between border border-black/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-span text-[34px] leading-none font-semibold text-[#1F1F1F] tabular-nums">
                        {story.stat}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#10B981] font-semibold">
                        {story.label}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#F94F00]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#F94F00]" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-6 text-[15px] leading-[1.6] text-[#1F1F1F]/85">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-7 pt-4 border-t border-black/10 flex items-center justify-between text-[13px]">
                  <span className="font-semibold text-[#1F1F1F]">{story.owner}</span>
                  <span className="font-mono text-[11px] text-[#6F7070]">{story.area}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* S13: Infinite Dual-Track Monochrome Certification Marquee */}
      <section className="bg-white py-12 overflow-hidden border-y border-black/10">
        <div className="span-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="mx-10 font-span text-[15px] font-semibold tracking-[0.14em] text-[#1F1F1F]/60 whitespace-nowrap"
              >
                {item}
              </span>
            )
          )}
        </div>
      </section>

      {/* S14: Full-Bleed Phoenix Service Banner */}
      <section
        id="areas"
        className="scroll-mt-24 relative min-h-[480px] flex items-center overflow-hidden bg-black text-white px-5 sm:px-8 py-20"
      >
        <img
          src="/previews/hvac/card-desert-home.jpg"
          alt="Luxury Scottsdale Arizona residence at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F94F00] mb-3">
            Serving The Entire Valley
          </p>
          <h2 className="font-span font-medium text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.03em] max-w-[560px]">
            Phoenix, Scottsdale, Tempe, Mesa, Chandler &amp; Gilbert
          </h2>
          <a
            href="#quote"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-white px-7 py-3 text-[14px] font-semibold text-white hover:bg-white hover:text-black transition-colors"
          >
            Check arrival window
          </a>
        </div>
      </section>

      {/* S15: Dual Dark #1A1A1A Product CTA Cards with dual-arrow circular hover swap */}
      <section className="bg-white py-20 sm:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="#quote"
              onClick={() => {
                setNeed("Same-Day AC Repair");
                setDone(false);
                setFormError("");
              }}
              className="group rounded-3xl bg-[#1A1A1A] text-white p-8 sm:p-10 min-h-[260px] flex flex-col justify-between hover:bg-[#101010] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F94F00]">
                  Emergency Dispatch
                </p>
                <span className="span-dual-arrow h-12 w-12 rounded-full bg-white text-[#1F1F1F] shrink-0">
                  <span className="sa-primary">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                  <span className="sa-secondary">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </span>
              </div>
              <div>
                <h3 className="font-span text-[28px] sm:text-[32px] font-medium tracking-[-0.02em]">
                  2-Hour AC Repair
                </h3>
                <p className="mt-2 text-[15px] text-white/70">
                  Same-day dispatch · 7 days a week · 6 AM – 10 PM
                </p>
              </div>
            </a>

            <a
              href="#quote"
              onClick={() => {
                setNeed("SEER2 Heat Pump Quote");
                setDone(false);
                setFormError("");
              }}
              className="group rounded-3xl bg-[#1A1A1A] text-white p-8 sm:p-10 min-h-[260px] flex flex-col justify-between hover:bg-[#101010] transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#10B981]">
                  System Upgrade
                </p>
                <span className="span-dual-arrow h-12 w-12 rounded-full bg-white text-[#1F1F1F] shrink-0">
                  <span className="sa-primary">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                  <span className="sa-secondary">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </span>
              </div>
              <div>
                <h3 className="font-span text-[28px] sm:text-[32px] font-medium tracking-[-0.02em]">
                  SEER2 Heat Pump Quote
                </h3>
                <p className="mt-2 text-[15px] text-white/70">
                  0% APR financing · SRP &amp; APS rebates handled
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Booking Section (#quote, Preview Mode) */}
      <section
        id="quote"
        className="scroll-mt-24 bg-[#F3F2F2] text-[#1F1F1F] py-20 px-5 sm:px-8"
      >
        <div className="mx-auto max-w-[680px] rounded-3xl bg-white p-7 sm:p-10 border border-black/10">
          {done ? (
            <div className="text-center py-6">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/15 text-[#10B981]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-span text-[28px] font-medium">
                Phoenix Dispatch Reserved
              </h3>
              <p className="mt-2 text-[15px] text-[#6F7070] max-w-md mx-auto">
                <strong>Preview Mode:</strong> On your live site,{" "}
                <strong>{need}</strong> for <strong>{name || "homeowner"}</strong>{" "}
                (ZIP {zip || "85018"}) notifies Summit&apos;s on-duty dispatcher
                immediately.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDone(false);
                  setZip("");
                  setName("");
                  setPhone("");
                }}
                className="mt-6 rounded-full border border-black/20 px-6 py-2.5 text-[13px] font-medium cursor-pointer"
              >
                Book another check
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F94F00] font-semibold">
                Book Summit · Preview Mode
              </p>
              <h2 className="mt-2 font-span text-[28px] sm:text-[34px] font-medium tracking-[-0.025em]">
                Schedule same-day service
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  "Same-Day AC Repair",
                  "SEER2 Heat Pump Quote",
                  "Mini-Split Install",
                  "Seasonal Tune-Up",
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setNeed(opt)}
                    className={`rounded-full px-3 sm:px-4 py-2.5 text-[11px] sm:text-[12px] font-medium cursor-pointer border transition-colors text-center ${
                      need === opt
                        ? "bg-black text-white border-black"
                        : "bg-white text-[#1F1F1F] border-black/15 hover:border-black/40"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-3.5">
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => {
                    setZip(e.target.value);
                    if (formError) setFormError("");
                  }}
                  placeholder="Valley ZIP code (e.g., 85018)"
                  className="w-full rounded-xl border border-black/15 px-4 py-3.5 text-[14px] focus:border-black focus:outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-black/15 px-4 py-3.5 text-[14px] focus:border-black focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="(602) 555-0100"
                    className="w-full rounded-xl border border-black/15 px-4 py-3.5 text-[14px] focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="mt-3 text-[12px] font-medium text-[#DF4700]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-[#F94F00] text-white py-3.5 text-[14px] font-semibold hover:bg-[#DF4700] transition-colors cursor-pointer"
              >
                Confirm Arrival Window →
              </button>
            </form>
          )}
        </div>
      </section>

      {/* S16: Dark #1F1F1F 5-Column Footer */}
      <footer className="bg-[#1F1F1F] text-white pt-16 sm:pt-20 pb-28 md:pb-12 px-5 sm:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 pb-14 border-b border-white/15 text-[13px]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 mb-4">
                Systems
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <a
                    href="#systems"
                    onClick={() => jumpToSpec(0)}
                    className="hover:text-white"
                  >
                    2-Hr AC Repair
                  </a>
                </li>
                <li>
                  <a
                    href="#systems"
                    onClick={() => jumpToSpec(1)}
                    className="hover:text-white"
                  >
                    SEER2 Heat Pumps
                  </a>
                </li>
                <li>
                  <a
                    href="#systems"
                    onClick={() => jumpToSpec(2)}
                    className="hover:text-white"
                  >
                    Mini-Splits
                  </a>
                </li>
                <li>
                  <a
                    href="#systems"
                    onClick={() => jumpToSpec(4)}
                    className="hover:text-white"
                  >
                    Tune-Up Club
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 mb-4">
                Valley Areas
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>Phoenix &amp; Arcadia</li>
                <li>Scottsdale</li>
                <li>Tempe &amp; Mesa</li>
                <li>Chandler &amp; Gilbert</li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 mb-4">
                Standards
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>AZ ROC #319842</li>
                <li>NATE Certified</li>
                <li>No-Commission Techs</li>
                <li>0% APR Financing</li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 mb-4">
                Dispatch
              </p>
              <ul className="space-y-2.5 text-white/80">
                <li>
                  <a href="tel:+16025550172" className="hover:text-[#10B981]">
                    (602) 555-0172
                  </a>
                </li>
                <li>Mon–Sun 6AM–10PM</li>
                <li>
                  <Link href="/" className="text-[#F94F00] hover:underline">
                    ← Back to Studio
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1 lg:text-right">
              <p className="font-span text-[20px] font-bold tracking-[0.18em] uppercase">
                Summit
              </p>
              <p className="mt-2 text-[12px] text-white/55">
                4.9★ · 418+ Phoenix Reviews
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/55">
            <span>© {new Date().getFullYear()} Summit Air &amp; Heating · Phoenix, AZ</span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-white font-medium hover:text-[#10B981] transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Call / Book Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-black/10 bg-white/95 backdrop-blur-md p-2.5 shadow-lg">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:+16025550172"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-black py-3 text-[13px] font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-full bg-[#F94F00] py-3 text-[13px] font-semibold text-white"
          >
            Book AC
          </a>
        </div>
      </div>
    </>
  );
}
