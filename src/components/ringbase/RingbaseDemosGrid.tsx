import Link from "next/link";
import { Check, ExternalLink } from "lucide-react";

const DEMOS = [
  {
    trade: "Plumbing · Austin, TX",
    title: "Red River Plumbing",
    summary:
      "Designed for emergency leaks, drain clearing, and water heaters where mobile callers want to dial in one tap.",
    image: "/previews/demo-plumbing-hero.jpg",
    href: "/preview/demo-plumbing",
    fixes: [
      "Sticky 1-tap Call & Dispatch bottom bar",
      "Upfront guarantee cards above the fold",
      "Clean fast load on weak cellular signal",
    ],
  },
  {
    trade: "HVAC · Phoenix, AZ",
    title: "Summit Air & Heating",
    summary:
      "Built for 24/7 AC repair surges with zero popup interruptions blocking same-day booking.",
    image: "/previews/demo-hvac-hero.jpg",
    href: "/preview/demo-hvac",
    fixes: [
      "Same-day AC booking button on first load",
      "Clear license & arrival window proof",
      "Mobile form wired straight to inbox",
    ],
  },
  {
    trade: "Roofing · Denver, CO",
    title: "Front Range Roofing",
    summary:
      "Structured around storm inspection requests, high-contrast outdoor readability, and clean job proof.",
    image: "/previews/demo-roofing-hero.jpg",
    href: "/preview/demo-roofing",
    fixes: [
      "Free inspection request right at the fold",
      "Project & service-area proof sections",
      "High-contrast type built for sunlight",
    ],
  },
];

export function RingbaseDemosGrid() {
  return (
    <section
      id="demos"
      className="border-t border-[#E4E2DC] bg-[#F5F4F0] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
              Live Trade Demos
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
              Inspect 3 live builds on your phone right now.
            </h2>
          </div>
          <p className="text-sm text-[#475569] max-w-xs">
            No static image galleries. Tap any build below and test every
            button, tab, and form yourself.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMOS.map((demo) => (
            <article
              key={demo.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E2DC] bg-white transition-colors duration-200 hover:border-[#0F172A]/30"
            >
              <Link href={demo.href} className="block relative aspect-[16/10] overflow-hidden bg-[#0F172A]">
                <img
                  src={demo.image}
                  alt={`${demo.title} live preview`}
                  loading="eager"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#0F172A]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
                  {demo.trade}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
                  {demo.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {demo.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E4E2DC] pt-5">
                  {demo.fixes.map((fix) => (
                    <li
                      key={fix}
                      className="flex items-start gap-2.5 text-xs font-medium text-[#0F172A] sm:text-[13px]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                      <span>{fix}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    href={demo.href}
                    className="inline-flex w-full h-10 items-center justify-center gap-2 rounded-lg border border-[#E4E2DC] bg-[#F5F4F0] text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A]"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
