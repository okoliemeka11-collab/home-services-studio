import Link from "next/link";

const CARDS = [
  {
    title: "Plumbing & Commercial Trades",
    body: "Built for plumbing and mechanical crews where panicked homeowners and facility managers need a 1-tap Call button, clear service areas, and zero popup clutter on mobile.",
    image: "/ringbase/card-commercial-trades.jpg",
    alt: "Two US commercial plumbing and HVAC technicians working inside a mechanical room",
    cta: "Explore Plumbing Builds",
    href: "/preview/demo-plumbing",
  },
  {
    title: "Residential HVAC & Service",
    body: "Structured for residential comfort calls, upfront license proof, real local reviews, and fast quote forms easy to tap from a driveway or hallway when the AC quits.",
    image: "/ringbase/card-residential-trades.jpg",
    alt: "US residential HVAC technician reviewing a tablet beside an outdoor condenser",
    cta: "Explore HVAC Builds",
    href: "/preview/demo-hvac",
  },
];

export function RingbaseDualSplit() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <h2 className="text-center text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[36px]">
          Built for the Trades, Built for Your Calls
        </h2>

        {/* Exact ServiceTitan 2-column equal white split */}
        <div className="mt-11 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-[6px] border border-[#ECEEF0] bg-white shadow-[0_8px_28px_rgba(17,19,21,0.06)] transition-shadow duration-200 hover:shadow-[0_16px_42px_rgba(17,19,21,0.12)]"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#1A1D21]">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <h3 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111315] sm:text-[28px]">
                  {card.title}
                </h3>
                <p className="mt-3.5 text-[16px] leading-[1.58] text-[#3A3F45]">
                  {card.body}
                </p>

                <div className="mt-auto pt-8">
                  <span className="inline-flex h-[60px] w-full items-center justify-center rounded-[6px] border border-[#111315]/25 bg-white text-[15px] font-semibold text-[#111315] transition-colors group-hover:bg-[#111315] group-hover:text-white group-hover:border-[#111315]">
                    {card.cta}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
