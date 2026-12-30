import Link from "next/link";
import { Play } from "lucide-react";

const CASE_CARDS = [
  {
    eyebrow: "Austin, TX · Plumbing Demo",
    quote: "“Built for emergency leaks and 1-tap calls”",
    summary:
      "Red River Plumbing puts click-to-call, upfront guarantees, and water-heater dispatch right inside the mobile thumb zone.",
    videoSrc: "/videos/plumbing-hero.mp4",
    poster: "/previews/demo-plumbing-hero.jpg",
    fallbackImage: null,
    href: "/preview/demo-plumbing",
  },
  {
    eyebrow: "Phoenix, AZ · HVAC Demo",
    quote: "“Same-day AC booking with zero popups”",
    summary:
      "Summit Air & Heating removes every distraction between an urgent Google Maps click and a booked repair call.",
    videoSrc: null,
    poster: "/ringbase/card-residential-trades.jpg",
    fallbackImage: "/ringbase/card-residential-trades.jpg",
    href: "/preview/demo-hvac",
  },
  {
    eyebrow: "Denver, CO · Roofing Demo",
    quote: "“Storm inspections clear on every screen”",
    summary:
      "Front Range Roofing pairs high-contrast outdoor typography with local project proof and fast estimate requests.",
    videoSrc: "/videos/roofing-hero.mp4",
    poster: "/previews/demo-roofing-hero.jpg",
    fallbackImage: null,
    href: "/preview/demo-roofing",
  },
];

export function RingbaseCaseCards() {
  return (
    <section id="demos" className="bg-white py-16 sm:py-20 scroll-mt-20">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <h2 className="text-center text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[36px]">
          Built for the trades. Ready to inspect live.
        </h2>

        {/* Exact ServiceTitan 3-column shadowed video card grid */}
        <div className="mt-11 grid grid-cols-1 gap-7 md:grid-cols-3">
          {CASE_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-[6px] border border-[#ECEEF0] bg-white shadow-[0_8px_28px_rgba(17,19,21,0.06)] transition-shadow duration-200 hover:shadow-[0_16px_42px_rgba(17,19,21,0.12)]"
            >
              {/* Top 16:9 Trade Media + Centered Signature #1E56D9 Play Circle */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1A1D21]">
                {card.videoSrc ? (
                  <video
                    src={card.videoSrc}
                    poster={card.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <img
                    src={card.fallbackImage ?? card.poster}
                    alt={card.eyebrow}
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute inset-0 bg-[#111315]/25" />
                <span className="absolute left-1/2 top-1/2 inline-flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#1E56D9] text-white shadow-[0_8px_24px_rgba(30,86,217,0.45)] transition-transform duration-200 group-hover:scale-110">
                  <Play className="h-7 w-7 fill-white ml-1" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-[14px] font-medium text-[#5A626A]">
                  {card.eyebrow}
                </p>
                <h3 className="mt-2.5 text-[21px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111315]">
                  {card.quote}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.58] text-[#3A3F45]">
                  {card.summary}
                </p>
                <span className="mt-auto pt-5 text-[14px] font-semibold text-[#1E56D9] group-hover:text-[#D94E28] transition-colors">
                  Open live demo &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
