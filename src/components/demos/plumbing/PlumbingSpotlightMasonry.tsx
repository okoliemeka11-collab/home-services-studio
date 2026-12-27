"use client";

import { Star, ShieldCheck } from "lucide-react";

/**
 * Q7 — Asymmetric 3-column customer spotlight masonry (col-span-2 intro + 1:1 coral card, then 6 cards)
 * Q8 — Weighted scale-[0.99] -> group-hover:scale-110 (0.6s ease-out-expo)
 * Q9 — Exact colored rounded-3xl frames (#E05A3A, #144F54, #F4C4A8, #A4DFE7)
 * Q10 — Dark-scrimmed serif pull-quote testimonial cards
 */
export function PlumbingSpotlightMasonry() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1088px] px-5 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-start">
          {/* Row 1 Left: 2-column intro */}
          <div className="sm:col-span-2 flex flex-col justify-center lg:py-10 lg:pr-12">
            <h2 className="font-quilt font-normal text-[#0B0D0E] text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.02em]">
              Trusted in 312+ Austin homes
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#5A5F62] max-w-[52ch]">
              From South Congress bungalows to Westlake new builds, homeowners
              keep our number saved because we show up on time, protect your
              floors, and stand behind every joint we sweat.
            </p>
          </div>

          {/* Row 1 Right: 1:1 Coral Frame */}
          <article className="group">
            <div className="aspect-square overflow-hidden rounded-3xl border-[6px] border-[#E05A3A] bg-[#F5F1EB]">
              <img
                src="/previews/plumbing/tab-tankless.jpg"
                alt="Wall-hung tankless water heater install in South Austin"
                className="h-full w-full object-cover scale-[0.99] group-hover:scale-110 transition-transform duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
              />
            </div>
            <p className="mt-3 text-[14px] font-medium text-[#0B0D0E]">
              Tankless Install · South Congress
            </p>
          </article>

          {/* Row 2 Card 1: Dark Quote Card (Hannah M.) */}
          <article className="relative aspect-[4/4.6] overflow-hidden rounded-3xl bg-[#111315] text-white p-7 flex flex-col justify-between">
            <div className="flex items-center gap-1 text-[#FFB454]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FFB454]" />
              ))}
            </div>
            <blockquote className="font-quilt text-[21px] sm:text-[23px] leading-[1.3] font-light">
              &ldquo;Water heater died Sunday night. Marcus arrived at 8 AM sharp
              and had hot water running before lunch. Zero mess left behind.&rdquo;
            </blockquote>
            <div className="flex items-center gap-2.5 text-[13px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 shrink-0">
                <ShieldCheck className="h-4 w-4 text-[#8CE7F5]" />
              </span>
              <div>
                <p className="font-medium text-white">Hannah M.</p>
                <p className="text-white/65 text-[12px]">Verified · South Congress</p>
              </div>
            </div>
          </article>

          {/* Row 2 Card 2: Moss/River Slate Frame */}
          <article className="group">
            <div className="aspect-[3/4] overflow-hidden rounded-3xl border-[6px] border-[#144F54] bg-[#F5F1EB]">
              <img
                src="/previews/plumbing/craft-manifold.jpg"
                alt="Precision sweated copper manifold piping with pressure gauge"
                className="h-full w-full object-cover scale-[0.99] group-hover:scale-110 transition-transform duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
              />
            </div>
            <p className="mt-3 text-[14px] font-medium text-[#0B0D0E]">
              Copper Manifold Repipe · Westlake
            </p>
          </article>

          {/* Row 2 Card 3: Warm Sand/Peach Frame */}
          <article className="group">
            <div className="aspect-square overflow-hidden rounded-3xl border-[6px] border-[#F4C4A8] bg-[#F5F1EB]">
              <img
                src="/previews/plumbing/tab-drain-bath.jpg"
                alt="Modern freestanding tub plumbing upgrade in Mueller"
                className="h-full w-full object-cover scale-[0.99] group-hover:scale-110 transition-transform duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
              />
            </div>
            <p className="mt-3 text-[14px] font-medium text-[#0B0D0E]">
              Primary Bath Rough-In · Mueller
            </p>
          </article>

          {/* Row 3 Card 1: Turquoise/River Mist Frame */}
          <article className="group">
            <div className="aspect-[7/8] overflow-hidden rounded-3xl border-[6px] border-[#A4DFE7] bg-[#F5F1EB]">
              <img
                src="/previews/plumbing/tab-slab-home.jpg"
                alt="Spotless honed limestone home protected by non-invasive slab leak repair"
                className="h-full w-full object-cover scale-[0.99] group-hover:scale-110 transition-transform duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
              />
            </div>
            <p className="mt-3 text-[14px] font-medium text-[#0B0D0E]">
              Zero-Dig Slab Repair · Cedar Park
            </p>
          </article>

          {/* Row 3 Card 2: Dark Quote Card (David R.) */}
          <article className="relative aspect-[4/4.6] overflow-hidden rounded-3xl bg-[#144F54] text-white p-7 flex flex-col justify-between">
            <div className="flex items-center gap-1 text-[#FFB454]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FFB454]" />
              ))}
            </div>
            <blockquote className="font-quilt text-[21px] sm:text-[23px] leading-[1.3] font-light">
              &ldquo;Two other companies quoted a full yard dig. Red River ran a
              camera, cleared the roots in 45 minutes, and saved us thousands.&rdquo;
            </blockquote>
            <div className="flex items-center gap-2.5 text-[13px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 shrink-0">
                <ShieldCheck className="h-4 w-4 text-[#8CE7F5]" />
              </span>
              <div>
                <p className="font-medium text-white">David R.</p>
                <p className="text-white/75 text-[12px]">Verified · Cedar Park, TX</p>
              </div>
            </div>
          </article>

          {/* Row 3 Card 3: Dark Quote Card (Tanya K.) */}
          <article className="relative aspect-square overflow-hidden rounded-3xl bg-[#0B0D0E] text-white p-7 flex flex-col justify-between">
            <div className="flex items-center gap-1 text-[#FFB454]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FFB454]" />
              ))}
            </div>
            <blockquote className="font-quilt text-[20px] sm:text-[22px] leading-[1.32] font-light">
              &ldquo;Super communicative from the first text to final invoice.
              The price matched the written quote to the penny.&rdquo;
            </blockquote>
            <div className="flex items-center gap-2.5 text-[13px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 shrink-0">
                <ShieldCheck className="h-4 w-4 text-[#E05A3A]" />
              </span>
              <div>
                <p className="font-medium text-white">Tanya K.</p>
                <p className="text-white/65 text-[12px]">Verified · Round Rock, TX</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
