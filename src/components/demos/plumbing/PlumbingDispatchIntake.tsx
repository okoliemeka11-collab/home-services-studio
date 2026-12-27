"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";

type Urgency = "Emergency Now" | "Tankless Upgrade" | "Drain / Slab Check";

/**
 * Q17 — Texas Standards minimalist text band
 * Q18 — Wide breakout Austin home backdrop + floating warm-cream address-first booking card
 * Q19–Q20 — Dark #0B0D0E split footer with callback form, 3-col directory, and Back to top Lenis glide
 */
export function PlumbingDispatchIntake() {
  const [urgency, setUrgency] = useState<Urgency>("Emergency Now");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bookError, setBookError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [cbName, setCbName] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbError, setCbError] = useState("");
  const [cbDone, setCbDone] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 10) {
      setBookError("Please enter a valid 10-digit phone number.");
      return;
    }
    setBookError("");
    setSubmitted(true);
  };

  const handleCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (cbPhone.replace(/\D/g, "").length < 10) {
      setCbError("Enter a 10-digit callback number.");
      return;
    }
    setCbError("");
    setCbDone(true);
  };

  const jumpToSystem = (idx: number) => {
    window.dispatchEvent(new CustomEvent("plumbing:select-system", { detail: idx }));
  };

  const handleBackToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.45 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white">
      {/* Q17 — Texas Standards Minimalist Band */}
      <section className="mx-auto max-w-[1088px] px-5 sm:px-6 py-20 sm:py-24 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#0B0D0E]/65">
          Texas Standards
        </p>
        <h3 className="mt-4 font-quilt font-normal text-[#0B0D0E] text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.18] tracking-[-0.015em] max-w-[580px] mx-auto">
          Licensed TX Master Plumber{" "}
          <span className="whitespace-nowrap">#M-41892</span>, code-grade
          copper &amp; PEX-A
        </h3>
        <p className="mt-3 text-[15px] leading-[1.6] text-[#5A5F62] max-w-[520px] mx-auto">
          Serving Austin, Round Rock, Cedar Park, Pflugerville, Lakeway, Buda,
          Kyle, and Georgetown with insured, permit-ready workmanship.
        </p>
        <div className="mt-7">
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-full border border-[#0B0D0E] px-6 py-3 text-[14px] font-medium text-[#0B0D0E] hover:bg-black/5 transition-colors"
          >
            Check arrival availability
          </a>
        </div>
      </section>

      {/* Q18 — Wide Breakout Lifestyle Photo + Floating Warm Cream Address Booking Card */}
      <section id="quote" className="scroll-mt-24 mx-auto max-w-[1280px] px-4 sm:px-6 pb-20 sm:pb-28">
        <div className="relative overflow-hidden rounded-3xl min-h-[540px] flex items-center justify-center p-5 sm:p-10 lg:p-14">
          <img
            src="/previews/plumbing/tab-slab-home.jpg"
            alt="Austin modern home interior protected by Red River Plumbing"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 w-full max-w-[560px] rounded-3xl bg-[#FAF6F0] p-7 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="text-center py-6">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#144F54]/15 text-[#144F54]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-quilt text-[28px] text-[#0B0D0E]">
                  Dispatch Window Reserved
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5A5F62] max-w-sm mx-auto">
                  <strong>Preview Mode:</strong> On your live site, this{" "}
                  <strong>{urgency}</strong> request for{" "}
                  <strong>{name || "a homeowner"}</strong> at{" "}
                  <strong>{address || "your Austin address"}</strong> alerts the
                  on-call plumber instantly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setAddress("");
                    setName("");
                    setPhone("");
                  }}
                  className="mt-6 rounded-full border border-[#0B0D0E] px-6 py-2.5 text-[13px] font-medium text-[#0B0D0E] hover:bg-black/5 cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook}>
                <p className="text-[11px] font-bold uppercase tracking-[0.175em] text-[#144F54]">
                  Book Service · Preview Mode
                </p>
                <h2 className="mt-2 font-quilt text-[clamp(1.65rem,2.8vw,2.2rem)] leading-[1.12] text-[#0B0D0E]">
                  Get your flat-rate arrival window
                </h2>

                {/* 1-Tap Urgency Selector */}
                <div className="mt-5 grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5 sm:gap-2">
                  {(
                    [
                      { value: "Emergency Now", short: "Emergency" },
                      { value: "Tankless Upgrade", short: "Tankless" },
                      { value: "Drain / Slab Check", short: "Drain / Slab" },
                    ] as { value: Urgency; short: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setUrgency(opt.value)}
                      className={`rounded-full px-2 sm:px-3.5 py-2 text-[11px] sm:text-[12px] font-medium transition-colors cursor-pointer border whitespace-nowrap ${
                        urgency === opt.value
                          ? "bg-[#0B0D0E] text-white border-[#0B0D0E]"
                          : "bg-white text-[#0B0D0E] border-black/15 hover:border-black/40"
                      }`}
                    >
                      <span className="sm:hidden">{opt.short}</span>
                      <span className="hidden sm:inline">{opt.value}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-5 space-y-3.5">
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Austin address or ZIP (78704)"
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[14px] text-[#0B0D0E] placeholder:text-[#7A7E82] focus:border-[#0B0D0E] focus:outline-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[14px] text-[#0B0D0E] placeholder:text-[#7A7E82] focus:border-[#0B0D0E] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (bookError) setBookError("");
                      }}
                      placeholder="(512) 555-0100"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[14px] text-[#0B0D0E] placeholder:text-[#7A7E82] focus:border-[#0B0D0E] focus:outline-none"
                    />
                  </div>
                </div>

                {bookError && (
                  <p role="alert" className="mt-3 text-[12px] font-medium text-[#C94828]">
                    {bookError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-5 w-full rounded-full bg-[#0B0D0E] text-white py-3.5 text-[14px] font-medium hover:bg-[#2B2E30] transition-colors cursor-pointer"
                >
                  Check Arrival Window →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Q19–Q20 — Dark #0B0D0E Split Footer */}
      <footer className="bg-[#0B0D0E] text-white pt-16 sm:pt-20 pb-28 md:pb-12">
        <div className="mx-auto max-w-[1088px] px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            {/* Q19 Left Callback Form */}
            <div className="lg:col-span-5 max-w-[340px]">
              <p className="font-quilt text-[22px] leading-[1.25] text-white">
                Need a quick callback from our Austin dispatcher?
              </p>
              {cbDone ? (
                <div className="mt-4 space-y-3">
                  <p className="text-[13px] text-[#8CE7F5]">
                    Preview Mode: Callback logged for {cbName || "homeowner"} at{" "}
                    {cbPhone || "your number"}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCbDone(false);
                      setCbName("");
                      setCbPhone("");
                    }}
                    className="rounded-full border border-white/25 px-5 py-2 text-[12px] font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Request another callback
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCallback} className="mt-5 space-y-3">
                  <input
                    type="text"
                    required
                    value={cbName}
                    onChange={(e) => setCbName(e.target.value)}
                    placeholder="First name"
                    className="w-full rounded-xl bg-[#26282A] border border-white/10 px-4 py-3 text-[14px] text-white placeholder:text-white/45 focus:border-white/40 focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={cbPhone}
                    onChange={(e) => {
                      setCbPhone(e.target.value);
                      if (cbError) setCbError("");
                    }}
                    placeholder="(512) 555-0100"
                    className="w-full rounded-xl bg-[#26282A] border border-white/10 px-4 py-3 text-[14px] text-white placeholder:text-white/45 focus:border-white/40 focus:outline-none"
                  />
                  {cbError && (
                    <p role="alert" className="text-[12px] text-[#FF9E87]">
                      {cbError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full sm:w-auto rounded-full bg-white text-[#0B0D0E] px-7 py-2.5 text-[14px] font-medium hover:bg-[#D8D8D8] transition-colors cursor-pointer"
                  >
                    Submit
                  </button>
                </form>
              )}
              <p className="mt-4 text-[12px] text-white/55">
                Zero spam. Used strictly for Austin service coordination.
              </p>
            </div>

            {/* Q20 Right 3-Column Link Directory */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[14px]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55 mb-4">
                  Services
                </p>
                <ul className="space-y-2.5 text-white/85">
                  <li>
                    <a
                      href="#systems"
                      onClick={() => jumpToSystem(0)}
                      className="hover:text-white"
                    >
                      Emergency Dispatch
                    </a>
                  </li>
                  <li>
                    <a
                      href="#systems"
                      onClick={() => jumpToSystem(1)}
                      className="hover:text-white"
                    >
                      Tankless Heaters
                    </a>
                  </li>
                  <li>
                    <a
                      href="#systems"
                      onClick={() => jumpToSystem(2)}
                      className="hover:text-white"
                    >
                      Hydro-Jet Drains
                    </a>
                  </li>
                  <li>
                    <a href="#how-it-works" className="hover:text-white">
                      Slab Leak Detection
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55 mb-4">
                  Austin Areas
                </p>
                <ul className="space-y-2.5 text-white/85">
                  <li>South Congress</li>
                  <li>Westlake &amp; Lakeway</li>
                  <li>Cedar Park</li>
                  <li>Round Rock</li>
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55 mb-4">
                  Need Help?
                </p>
                <ul className="space-y-2.5 text-white/85">
                  <li>
                    <a href="tel:+15125550194" className="hover:text-[#8CE7F5]">
                      (512) 555-0194
                    </a>
                  </li>
                  <li>24/7 Live Dispatch</li>
                  <li>TX Master #M-41892</li>
                  <li>
                    <Link href="/" className="text-[#FF9E87] hover:underline">
                      ← Back to Studio
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/60">
            <span className="font-quilt text-[18px] text-white font-medium">
              Red River
            </span>
            <span>© {new Date().getFullYear()} Red River Plumbing &amp; Drain · Austin, TX</span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-white hover:text-[#8CE7F5] transition-colors cursor-pointer font-medium"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Thumb-Zone Call / Book Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-black/10 bg-white/95 backdrop-blur-md p-2.5 shadow-lg">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:+15125550194"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#144F54] py-3 text-[13px] font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-full bg-[#0B0D0E] py-3 text-[13px] font-semibold text-white"
          >
            Book Dispatch
          </a>
        </div>
      </div>
    </div>
  );
}
