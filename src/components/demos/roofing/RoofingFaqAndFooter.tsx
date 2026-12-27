"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Minus, Phone, Plus } from "lucide-react";

const FAQS = [
  {
    q: "Do you push full replacements when a small repair works?",
    a: "Never. Every inspection includes timestamped roof photos showing exact condition so you can decide calmly whether targeted flashing repair or replacement makes sense.",
  },
  {
    q: "Can you help document Colorado hail damage for insurance?",
    a: "Yes. We map hail strikes, soft-metal hits, and wind creases cleanly and meet your adjuster on site so nothing legitimate is overlooked.",
  },
  {
    q: "How long does a typical Denver roof replacement take?",
    a: "Most architectural shingle homes are torn off, dried in, installed, and triple-swept for nails in 1 to 2 days.",
  },
  {
    q: "What warranty covers workmanship?",
    a: "All full replacements include our written 10-year Front Range workmanship warranty alongside manufacturer lifetime material coverage.",
  },
  {
    q: "Do you handle seamless gutters and fascia too?",
    a: "Yes—our crews custom-form 5\" and 6\" heavy-gauge aluminum gutters on site, color-matched to your trim.",
  },
  {
    q: "Are you licensed and insured in Colorado?",
    a: "100% yes. Front Range Roofing holds CO Roofing Contractor License #RC-88241, full liability coverage, and GAF Certified status.",
  },
];

/**
 * B14 — 50/50 Split FAQ Accordion with 1px #CDC3B9 dividers
 * B15 — Centered Closing CTA with 3 horizontal checkmark items
 * B16 — #EFEBE9 Footer with center #E8C0B0 vertical divider + interactive FR kinetic monogram
 */
export function RoofingFaqAndFooter() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [spread, setSpread] = useState(false);
  const [email, setEmail] = useState("");
  const [signedUp, setSignedUp] = useState(false);

  const handleBackToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.45 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* B14: 50/50 Split FAQ Accordion */}
      <section
        id="faq"
        className="scroll-mt-24 bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9"
      >
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0] px-4 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28 lg:pl-6">
              <h2 className="font-span text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-[15px] text-[#5D5A57] max-w-[36ch]">
                Straightforward answers about Colorado hail claims, timelines,
                and warranties.
              </p>
            </div>

            <div className="border-b border-[#CDC3B9]">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="border-t border-[#CDC3B9]">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="group w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:text-[#C84B28] transition-colors"
                    >
                      <span className="text-[18px] sm:text-[21px] leading-[1.3] text-[#0B0D0E] group-hover:text-[#C84B28] transition-colors">
                        {item.q}
                      </span>
                      <span className="text-[#6B6B6B] group-hover:text-[#C84B28] transition-colors shrink-0">
                        {isOpen ? (
                          <Minus className="h-5 w-5" />
                        ) : (
                          <Plus className="h-5 w-5" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-6 text-[15px] leading-[1.6] text-[#5D5A57] pr-8">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* B15: Centered Closing CTA */}
      <section className="bg-[#F7F6F5] px-4 sm:px-9">
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0] px-4 sm:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-span text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal">
            Protect your home confidently
          </h2>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-[16px] text-[#5D5A57]">
            {[
              "24-hr photo report",
              "GAF Certified crews",
              "10-year warranty",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <Check className="h-5 w-5 text-[#E05D38] stroke-[2.2]" />
                {item}
              </span>
            ))}
          </div>
          <a
            href="#quote"
            className="mt-9 inline-flex items-center justify-center rounded-lg bg-[#E05D38] text-white px-8 py-4 text-[16px] font-medium hover:bg-[#C84B28] transition-colors"
          >
            Schedule Free Inspection
          </a>
        </div>
      </section>

      {/* B16: #EFEBE9 Architectural Footer with center rail & interactive FR kinetic monogram */}
      <footer className="bg-[#EFEBE9] border-t border-[#E8C0B0] px-4 sm:px-9 pb-24 md:pb-0">
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0]">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-[#E8C0B0]">
            {/* Left column + interactive kinetic FR monogram */}
            <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-12">
              <p className="font-quilt font-light text-[20px] leading-[1.4] text-[#0B0D0E] max-w-[460px]">
                Built for Colorado hail, wind, and snow—backed in writing by our
                Denver Metro team.
              </p>

              <button
                type="button"
                onClick={() => setSpread((s) => !s)}
                aria-label="Toggle Front Range kinetic monogram"
                className="self-start cursor-pointer group text-left"
              >
                <div className="font-span font-bold text-[#E05D38] leading-[0.82] tracking-[-0.05em] select-none transition-all duration-500">
                  <span
                    className={`block text-[64px] sm:text-[84px] transition-transform duration-500 ${
                      spread
                        ? "translate-x-4 rotate-[-3deg]"
                        : "group-hover:translate-x-1.5"
                    }`}
                  >
                    FR
                  </span>
                  <span
                    className={`block text-[28px] sm:text-[34px] uppercase tracking-[0.14em] transition-all duration-500 ${
                      spread
                        ? "translate-x-10 text-[#0B0D0E]"
                        : "text-[#E05D38]/85 group-hover:translate-x-2 group-hover:text-[#0B0D0E]"
                    }`}
                  >
                    Roofing
                  </span>
                </div>
                <span className="mt-2 block text-[11px] font-mono text-[#5D5A57] uppercase tracking-wider">
                  Click mark to animate
                </span>
              </button>
            </div>

            {/* Right column: Links + newsletter callback */}
            <div className="p-6 sm:p-10 lg:p-12 border-t lg:border-t-0 border-[#E8C0B0] grid grid-cols-1 sm:grid-cols-2 gap-10">
              <nav className="flex flex-col gap-2.5 text-[15px] font-medium text-[#E05D38]">
                <a href="#how-it-works" className="hover:underline">How It Works</a>
                <a href="#systems" className="hover:underline">Roofing Systems</a>
                <a href="#protections" className="hover:underline">Protections</a>
                <a href="#denver-map" className="hover:underline">Denver Projects</a>
                <a href="#faq" className="hover:underline">FAQ</a>
                <Link href="/" className="text-[#0B0D0E] hover:underline pt-2">
                  ← Back to Studio
                </Link>
              </nav>

              <div>
                <p className="text-[14px] font-medium text-[#0B0D0E]">
                  Seasonal storm-prep checklist
                </p>
                {signedUp ? (
                  <div className="mt-3 space-y-2.5">
                    <p className="text-[13px] text-[#E05D38]">
                      Preview Mode: Checklist queued for {email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSignedUp(false);
                        setEmail("");
                      }}
                      className="rounded-lg border border-[#B8B0A8] px-4 py-1.5 text-[12px] font-medium text-[#0B0D0E] hover:bg-black/5 cursor-pointer"
                    >
                      Sign up another email
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSignedUp(true);
                    }}
                    className="mt-3 flex flex-col gap-3"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border-b border-[#B8B0A8] bg-transparent py-2 text-[14px] text-[#0B0D0E] placeholder:text-[#7A746E] focus:border-[#E05D38] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="self-start rounded-lg bg-[#202020] text-white px-5 py-2.5 text-[13px] font-medium hover:bg-black transition-colors cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </form>
                )}
                <p className="mt-5 text-[13px] text-[#5D5A57]">
                  (303) 555-0148 · CO License{" "}
                  <span className="whitespace-nowrap">#RC-88241</span>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#E8C0B0] px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#6B6B6B]">
            <span>© {new Date().getFullYear()} Front Range Roofing &amp; Exterior</span>
            <span>Denver Metro, Colorado</span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-[#0B0D0E] font-medium hover:text-[#E05D38] transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Call / Inspect Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-[#E8C0B0] bg-white/95 backdrop-blur-md p-2.5 shadow-lg">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:+13035550148"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B0D0E] py-3 text-[13px] font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-lg bg-[#E05D38] py-3 text-[13px] font-semibold text-white"
          >
            Free Inspection
          </a>
        </div>
      </div>
    </>
  );
}
