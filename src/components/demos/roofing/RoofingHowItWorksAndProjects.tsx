"use client";

const STEPS = [
  {
    num: "01",
    title: "Free 24-hr photo report",
    copy: "We walk your roof, inspect flashing and decking, and email a high-res photo report—never high-pressure door-knocking.",
    img: "/previews/roofing/step-inspection.jpg",
    alt: "Close-up of charcoal shingles and precision copper chimney flashing",
    linkLabel: "Book inspection",
    href: "#quote",
  },
  {
    num: "02",
    title: "Insurance & flat scope",
    copy: "Need a hail claim? We document every impact clearly and meet your adjuster on site so nothing gets missed.",
    img: "/previews/demo-roofing-hero.jpg",
    alt: "Denver architectural shingle roof replacement",
    linkLabel: "See protections",
    href: "#protections",
  },
  {
    num: "03",
    title: "1–2 day certified install",
    copy: "Dedicated local GAF Certified crews tarp your garden, install Class-4 hail-rated systems, and upgrade ice & water shield.",
    img: "/previews/roofing/project-metal-roof.jpg",
    alt: "Colorado mountain-modern standing seam metal roof",
    linkLabel: "Explore systems",
    href: "#systems",
  },
  {
    num: "04",
    title: "Magnetic nail sweep",
    copy: "We run magnetic sweepers across driveways, patios, and lawns twice before final walkthrough and 10-year warranty handoff.",
    img: "/previews/roofing/step-cleanup.jpg",
    alt: "Spotless Denver Craftsman driveway, lawn, and new architectural shingle roof after cleanup",
    linkLabel: "View local work",
    href: "#denver-map",
  },
];

const SYSTEMS = [
  {
    title: "Class-4 Hail Shingles",
    desc: "Impact-resistant architectural shingles engineered for Front Range hailstorms—often qualifying for homeowner insurance discounts.",
    img: "/previews/demo-roofing-hero.jpg",
    alt: "Class-4 architectural shingle roof in Denver",
    need: "Full Roof Replacement",
    roofType: "Architectural Shingles",
  },
  {
    title: "Standing-Seam Metal",
    desc: "Architectural matte-charcoal steel roofs built to shed heavy snow loads and resist wind uplift for 50+ years.",
    img: "/previews/roofing/project-metal-roof.jpg",
    alt: "Standing-seam metal roof in Colorado pines",
    need: "Full Roof Replacement",
    roofType: "Standing-Seam Metal",
  },
  {
    title: "Flashing & Seamless Gutters",
    desc: "Custom-formed 5\" & 6\" heavy-gauge aluminum gutters, chimney flashing, skylights, and targeted leak repairs.",
    img: "/previews/roofing/project-gutters.jpg",
    alt: "Seamless dark-bronze aluminum gutters",
    need: "Seamless Gutters & Trim",
    roofType: "Not Sure / Need Advice",
  },
];

/**
 * B8 — 4-Column "How It Works" grid with internal 1px #E8C0B0 hairlines
 * B9 — 3-Column Roofing Systems showcase
 */
export function RoofingHowItWorksAndProjects() {
  const preselectEstimate = (need: string, roofType: string) => {
    window.dispatchEvent(
      new CustomEvent("roofing:preselect", { detail: { need, roofType } })
    );
  };

  return (
    <>
      {/* Section 1: 4-Column How It Works Rail */}
      <section
        id="how-it-works"
        className="scroll-mt-24 bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9"
      >
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end px-4 sm:px-8 py-14 border-b border-[#E8C0B0]">
            <h2 className="lg:col-span-2 font-span text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal max-w-[680px]">
              Colorado&apos;s most transparent roofing &amp; exterior process
            </h2>
            <div className="flex lg:justify-end">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-lg bg-[#CDC3B9] text-[#0B0D0E] px-6 py-3.5 text-[15px] font-medium hover:bg-[#B8ACA0] transition-colors duration-150"
              >
                Get your 24-hr photo report
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col p-5 sm:p-7 border-b last:border-b-0 sm:odd:border-r sm:[&:nth-child(3)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 border-[#E8C0B0]"
              >
                <div className="flex-1 flex flex-col">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E05D38] font-semibold">
                    Step {step.num}
                  </span>
                  <h3 className="mt-2.5 text-[21px] xl:text-[22px] leading-[1.2] tracking-[-0.02em] text-[#0B0D0E]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.55] text-[#5D5A57]">
                    {step.copy}
                  </p>
                  <a
                    href={step.href}
                    className="mt-auto pt-4 inline-block self-start text-[15px] font-medium text-[#E05D38] underline underline-offset-4 hover:text-[#C84B28]"
                  >
                    {step.linkLabel}
                  </a>
                </div>

                <div className="mt-7 overflow-hidden rounded-[10px] aspect-[1.6/1] bg-[#E9E6DD]">
                  <img
                    src={step.img}
                    alt={step.alt}
                    className="h-full w-full object-cover hover:scale-[1.04] transition-transform duration-700"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: 3-Column Roofing Systems Showcase */}
      <section
        id="systems"
        className="scroll-mt-24 bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9"
      >
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0]">
          <div className="px-4 sm:px-8 py-14 border-b border-[#E8C0B0]">
            <h2 className="font-span text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal max-w-[660px]">
              Repair-first honesty or full architectural replacement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-8 py-12">
            {SYSTEMS.map((sys) => (
              <article key={sys.title} className="group flex flex-col">
                <div className="overflow-hidden rounded-[10px] aspect-[4/3] bg-[#E9E6DD]">
                  <img
                    src={sys.img}
                    alt={sys.alt}
                    className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                </div>
                <h3 className="mt-5 text-[23px] leading-[1.2] tracking-[-0.02em] text-[#0B0D0E]">
                  {sys.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-[#5D5A57] flex-1">
                  {sys.desc}
                </p>
                <a
                  href="#quote"
                  onClick={() => preselectEstimate(sys.need, sys.roofType)}
                  className="mt-4 inline-block text-[16px] font-medium text-[#E05D38] underline underline-offset-4 hover:text-[#C84B28] self-start"
                >
                  Request estimate
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
