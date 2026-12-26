import Link from "next/link";
import { getDemoProspects } from "@/data/prospects";
import { StudioHeader } from "@/components/studio/StudioHeader";
import { StudioNotesCarousel } from "@/components/studio/StudioNotesCarousel";
import { PaybackEstimator } from "@/components/studio/PaybackEstimator";
import { StudioFooter } from "@/components/studio/StudioFooter";

export default function StudioHomePage() {
  const demos = getDemoProspects();

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#141C18] overflow-x-hidden">
      <StudioHeader />

      <main>
        {/* Above-the-Fold Hero Fold (Halaska Studio DNA) */}
        <section
          id="makeovers"
          className="min-h-[100dvh] pt-28 sm:pt-32 pb-8 flex flex-col justify-between gap-12"
        >
          {/* 2-Column Editorial Intro Grid */}
          <div className="px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-[68em]">
              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.55] tracking-[-0.011em]">
                <p className="text-[#141C18] font-medium">
                  I rebuild outdated websites for US plumbers, roofers, HVAC,
                  and home service crews—turning missed mobile clicks into
                  booked calls in days.
                </p>
                <p className="text-[#5C6560]">
                  Every site ships with instant 1-tap click-to-call, your real
                  Google reviews front and center, a working quote form, and
                  crisp trade photography built specifically for your city.
                </p>
              </div>

              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.55] tracking-[-0.011em] text-[#5C6560]">
                <p>
                  Everything is handled 100% asynchronously over email—no long
                  discovery calls or bloated agency retainers. You inspect a
                  live preview on your own phone before paying a dime.
                </p>
                <p>
                  Simple flat pricing: <span className="text-[#141C18] font-medium">$450 setup</span>{" "}
                  and <span className="text-[#141C18] font-medium">$49/month</span>{" "}
                  for cloud hosting and unlimited small edits. Cancel anytime;
                  your domain stays 100% yours.
                </p>
              </div>
            </div>
          </div>

          {/* Edge-to-Edge Horizontal Proof Reel (sharp 0px tiles) */}
          <div className="w-full">
            <div className="flex items-center justify-between px-4 sm:px-6 mb-3 text-[12px] text-[#5C6560]">
              <span>Selected demo makeovers</span>
              <span className="font-mono tabular-nums">
                {demos.length} live previews →
              </span>
            </div>

            <div className="studio-strip-mask flex gap-2 overflow-x-auto px-4 sm:px-6 pb-2 snap-x snap-mandatory">
              {demos.map((demo) => (
                <Link
                  key={demo.slug}
                  href={`/preview/${demo.slug}`}
                  className="group shrink-0 snap-start w-[86vw] sm:w-[62vw] lg:w-[44vw] max-w-[680px] block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFEA]">
                    <img
                      src={demo.heroImage}
                      alt={`${demo.businessName} — ${demo.city}, ${demo.state}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-4 text-[13px] leading-snug">
                    <div className="min-w-0">
                      <span className="font-medium text-[#141C18] group-hover:opacity-60 transition-opacity">
                        {demo.businessName}
                      </span>
                      <span className="text-[#5C6560]">
                        {" "}
                        — {demo.city}, {demo.state}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C6560] shrink-0 group-hover:text-[#B85028] transition-colors">
                      {demo.trade} ↗
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3-Column Hairline-Ruled Offer / Process Row */}
        <section id="offer" className="px-4 sm:px-6 pt-20 sm:pt-24">
          <p className="text-[12px] leading-4 text-[#5C6560] mb-4">
            What we build with you
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
            {[
              {
                title: "01. See your live preview",
                body: "Send over your business name or current site URL. We audit your mobile friction points and build a clickable makeover tailored to your trade and city—at zero cost upfront.",
                deliverables:
                  "Mobile audit, bespoke preview URL, trade photography",
              },
              {
                title: "02. Dial in every detail by email",
                body: "Open the preview on your phone and reply with any wording tweaks, service updates, or truck photos you want swapped. Zero Zoom calls required.",
                deliverables:
                  "Copy edits, service areas, Google reviews, quote form",
              },
              {
                title: "03. Launch on your domain in 48 hrs",
                body: "Approve the final look, connect two simple DNS records with our step-by-step guide, and let us handle hosting, SSL, and future updates.",
                deliverables:
                  "$450 flat launch, $49/mo hosting & unlimited small edits",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col border-t border-[#E6E1D8] pt-4"
              >
                <h2 className="text-[15px] font-medium text-[#141C18]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5C6560]">
                  {item.body}
                </p>
                <p className="mt-auto pt-5 text-[12px] leading-4 text-[#141C18]">
                  {item.deliverables}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2-Column Split Proof & Pricing Ledger */}
        <section id="pricing" className="px-4 sm:px-6 pt-24 sm:pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">
            {/* Left Column: Makeovers Index + Pricing Ledger + Payback Calculator */}
            <div className="space-y-14 min-w-0">
              {/* Hairline Client / Demo Index Table */}
              <div>
                <p className="text-[12px] leading-4 text-[#5C6560] mb-3">
                  Live demos &amp; trade builds
                </p>
                <ul className="border-b border-[#E6E1D8]">
                  {demos.map((demo) => (
                    <li
                      key={demo.slug}
                      className="border-t border-[#E6E1D8]"
                    >
                      <Link
                        href={`/preview/${demo.slug}`}
                        className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 text-[14px] leading-5 hover:opacity-55 transition-opacity"
                      >
                        <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                          <span className="font-medium text-[#141C18] whitespace-nowrap">
                            {demo.businessName}{" "}
                            <span className="text-[#5C6560] font-normal">↗</span>
                          </span>
                          <span className="text-[#5C6560] text-[13px] sm:text-[14px]">
                            {demo.city}, {demo.state} · {demo.reviewCount}+ reviews
                          </span>
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C6560] shrink-0">
                          {demo.trade}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Transparent Pricing Ledger */}
              <div>
                <p className="text-[12px] leading-4 text-[#5C6560] mb-3">
                  Transparent flat pricing
                </p>
                <div className="border-b border-[#E6E1D8]">
                  <div className="border-t border-[#E6E1D8] py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-[16px] font-medium text-[#141C18]">
                        Complete Website Makeover
                      </h3>
                      <p className="mt-1 text-[13px] text-[#5C6560]">
                        Custom mobile-first design, click-to-call, Google reviews,
                        quote form &amp; domain launch.
                      </p>
                    </div>
                    <p className="text-[28px] font-medium tracking-[-0.02em] tabular-nums text-[#141C18] shrink-0">
                      $450
                      <span className="text-[12px] font-normal text-[#5C6560] ml-1.5">
                        one-time
                      </span>
                    </p>
                  </div>

                  <div className="border-t border-[#E6E1D8] py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-[16px] font-medium text-[#141C18]">
                        Hosting &amp; Care Plan
                      </h3>
                      <p className="mt-1 text-[13px] text-[#5C6560]">
                        Fast cloud hosting, SSL certificate, uptime monitoring,
                        and unlimited small text/photo edits.
                      </p>
                    </div>
                    <p className="text-[28px] font-medium tracking-[-0.02em] tabular-nums text-[#141C18] shrink-0">
                      $49
                      <span className="text-[12px] font-normal text-[#5C6560] ml-1.5">
                        / month
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="mailto:okoli.emeka11@gmail.com?subject=Free%20Website%20Preview%20for%20My%20Business"
                    className="studio-pill-cta h-[42px] px-6 text-[14px]"
                  >
                    <span className="cta-inner">
                      <span aria-hidden="true" className="cta-arrow-in">
                        →
                      </span>
                      <span className="cta-copy">Request your free preview</span>
                      <span aria-hidden="true" className="cta-arrow-out">
                        →
                      </span>
                    </span>
                  </a>
                  <span className="text-[12px] text-[#5C6560]">
                    Reply in under 24h · okoli.emeka11@gmail.com
                  </span>
                </div>
              </div>

              {/* Editorial Payback Estimator */}
              <PaybackEstimator />
            </div>

            {/* Right Column: Sticky Editorial Carousel */}
            <div className="order-first lg:order-last min-w-0">
              <StudioNotesCarousel />
            </div>
          </div>
        </section>
      </main>

      <StudioFooter />
    </div>
  );
}
