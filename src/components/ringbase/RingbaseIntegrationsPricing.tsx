"use client";

import { ExternalLink } from "lucide-react";
import { openPreviewRequestModal } from "@/components/studio/PreviewRequestModal";
import { buildStripePaymentUrl } from "@/lib/stripe-links";

export function RingbaseIntegrationsPricing() {
  const setupUrl = buildStripePaymentUrl("setup", { slug: "ringbase-direct" });

  return (
    <section
      id="pricing"
      className="bg-white py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <h2 className="text-center text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[36px]">
          Transparent pricing. Full domain control.
        </h2>

        {/* Exact ServiceTitan 50/50 Asymmetric Isometric Hub Split */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left 50%: Isometric 3D Hub-and-Spoke SVG Diagram */}
          <div className="flex justify-center lg:col-span-6">
            <svg
              viewBox="0 0 540 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Ringbase connected to GoDaddy, Stripe, Google Maps, and Gmail"
              className="w-full max-w-[520px] h-auto"
            >
              {/* Dashed Isometric Connector Lines */}
              <path d="M128 118 L220 166" stroke="#93C5FD" strokeWidth="2.5" strokeDasharray="6 6" />
              <path d="M412 108 L320 162" stroke="#93C5FD" strokeWidth="2.5" strokeDasharray="6 6" />
              <path d="M148 286 L225 224" stroke="#93C5FD" strokeWidth="2.5" strokeDasharray="6 6" />
              <path d="M398 284 L318 224" stroke="#93C5FD" strokeWidth="2.5" strokeDasharray="6 6" />

              {/* Decorative Sparkles */}
              <path d="M292 64 L296 76 L308 80 L296 84 L292 96 L288 84 L276 80 L288 76 Z" fill="#1E56D9" />
              <path d="M196 312 L199 321 L208 324 L199 327 L196 336 L193 327 L184 324 L193 321 Z" fill="#D94E28" />

              {/* Central #1E56D9 Ringbase Cube */}
              <g transform="translate(270, 192)">
                <polygon points="0,-58 58,-26 0,6 -58,-26" fill="#3B82F6" />
                <polygon points="-58,-26 0,6 0,68 -58,36" fill="#1E56D9" />
                <polygon points="58,-26 0,6 0,68 58,36" fill="#1540A8" />
                <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="sans-serif">
                  Ringbase
                </text>
              </g>

              {/* Top-Left Cube: GoDaddy / DNS */}
              <g transform="translate(96, 102)">
                <polygon points="0,-40 42,-18 0,4 -42,-18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="-42,-18 0,4 0,48 -42,26" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="42,-18 0,4 0,48 42,26" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1.5" />
                <text x="0" y="-13" textAnchor="middle" fill="#111315" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  DNS
                </text>
                <text x="0" y="68" textAnchor="middle" fill="#4A5058" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                  GoDaddy / Namecheap
                </text>
              </g>

              {/* Top-Right Cube: Stripe */}
              <g transform="translate(442, 92)">
                <polygon points="0,-40 42,-18 0,4 -42,-18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="-42,-18 0,4 0,48 -42,26" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="42,-18 0,4 0,48 42,26" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1.5" />
                <text x="0" y="-13" textAnchor="middle" fill="#1E56D9" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Stripe
                </text>
                <text x="0" y="68" textAnchor="middle" fill="#4A5058" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                  Secure Billing
                </text>
              </g>

              {/* Bottom-Left Cube: Google Maps */}
              <g transform="translate(114, 294)">
                <polygon points="0,-40 42,-18 0,4 -42,-18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="-42,-18 0,4 0,48 -42,26" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="42,-18 0,4 0,48 42,26" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1.5" />
                <text x="0" y="-13" textAnchor="middle" fill="#D94E28" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Maps
                </text>
                <text x="0" y="68" textAnchor="middle" fill="#4A5058" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                  1-Tap Callers
                </text>
              </g>

              {/* Bottom-Right Cube: Gmail Inbox */}
              <g transform="translate(428, 294)">
                <polygon points="0,-40 42,-18 0,4 -42,-18" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="-42,-18 0,4 0,48 -42,26" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="1.5" />
                <polygon points="42,-18 0,4 0,48 42,26" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="1.5" />
                <text x="0" y="-13" textAnchor="middle" fill="#111315" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  Email
                </text>
                <text x="0" y="68" textAnchor="middle" fill="#4A5058" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                  Direct Lead Alerts
                </text>
              </g>
            </svg>
          </div>

          {/* Right 50%: Exact Pricing Copy & Fixed >=48px Mobile Buttons */}
          <div className="lg:col-span-6">
            <h3 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[34px]">
              $450 flat setup + $49/month
            </h3>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#3A3F45] max-w-xl">
              Ringbase keeps everything wired to tools you already own. You
              inspect a live preview first, launch on your own GoDaddy,
              Namecheap, or Cloudflare domain in 48 hours, and cancel the $49/mo
              hosting and email edits anytime in one click via Stripe.
            </p>
            <p className="mt-3 text-[14px] text-[#5A626A]">
              No office rent, no sales reps, no forced phone calls.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => openPreviewRequestModal()}
                className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center rounded-[6px] bg-[#D94E28] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#BF401E] cursor-pointer"
              >
                Get Free Preview First
              </button>
              <a
                href={setupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-[6px] border border-[#111315]/25 bg-white px-6 text-[15px] font-semibold text-[#111315] transition-colors hover:border-[#111315] hover:bg-[#F5F6F7]"
              >
                <span>Ready? Pay $450</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
