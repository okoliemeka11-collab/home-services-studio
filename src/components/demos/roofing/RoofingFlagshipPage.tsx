"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Home, Menu, Phone, X } from "lucide-react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { demoRoofing } from "@/data/prospects/demo-roofing";
import type { DynamicPreviewProfile } from "@/lib/dynamic-previews";

export function RoofingFlagshipPage({
  prospect,
}: {
  prospect?: DynamicPreviewProfile;
} = {}) {
  const isCustom = Boolean(prospect);
  const businessName = prospect?.businessName ?? demoRoofing.businessName;
  const shortBrand = prospect?.shortBrand ?? "Front Range";
  const city = prospect?.city ?? demoRoofing.city;
  const state = prospect?.state ?? demoRoofing.state;
  const phone = prospect?.phone ?? demoRoofing.phone;
  const phoneHref = prospect?.phoneHref ?? demoRoofing.phoneHref;
  const licenseNumber = prospect?.licenseNumber ?? demoRoofing.licenseNumber;
  const rating = prospect?.rating ?? "4.9";
  const reviewCount = prospect?.reviewCount ?? "248";
  const yearsLabel = prospect?.yearsLabel ?? "18 Years";
  const regionLabel = isCustom ? `${city}, ${state}` : "Denver Metro";
  const slug = prospect?.slug ?? demoRoofing.slug;
  const systems = [
    {
      id: "class4",
      title: "Class-4 Impact Shingles",
      desc: isCustom
        ? `Built for ${state} storms, high wind uplift, and heavy rain with lifetime manufacturer material coverage.`
        : "Built for Front Range hail, wind uplift, and snow load with lifetime manufacturer material coverage.",
      specs: [
        "UL 2218 Class-4 hail impact rating",
        `Most ${city} homes completed in 1 to 2 days`,
        "Triple magnetic nail sweep after tear-off",
      ],
      materials: "Architectural asphalt shingles, ice & water shield, synthetic underlayment",
      img: "/fieldward/real-roofer-work.jpg",
    },
    {
      id: "metal",
      title: "Standing-Seam Metal",
      desc: `Clean architectural lines and decades of weather resistance for modern ${state} homes and porches.`,
      specs: [
        "Concealed fastener weatherproof panels",
        isCustom
          ? "High-wind rated standing-seam interlocks"
          : "Clean snow shedding through winter freezes",
        "Custom trim fabricated on site",
      ],
      materials: "24-gauge painted steel, matching flashings, custom ridge caps",
      img: "/demos/roofing/roof-exterior-craft.jpg",
    },
    {
      id: "repair",
      title: "Leak & Flashing Repair",
      desc: "Honest repair-first advice backed by high-resolution roof photos when you do not need a full replacement.",
      specs: [
        "Chimney flashing, skylights & ridge vents",
        "24-hour digital photo inspection report",
        "10-year workmanship warranty on installs",
      ],
      materials: "Step flashing, EPDM pipe boots, color-matched replacement shingles",
      img: "/demos/roofing/roof-detail-modern.jpg",
    },
  ];
  const showcaseProjects = isCustom
    ? [
        {
          title: `${city} Roof Replacement`,
          note: "Class-4 architectural shingles installed in 1 day",
          img: "/fieldward/real-roofer-work.jpg",
        },
        {
          title: `${city} Exterior & Gables`,
          note: "Full tear-off, flashing rebuild & magnetic nail sweep",
          img: "/demos/roofing/roof-exterior-craft.jpg",
        },
        {
          title: `${state} Storm Assessment`,
          note: "Drone & attic photo report ready in under 24 hours",
          img: "/demos/roofing/roof-detail-modern.jpg",
        },
      ]
    : [
        {
          title: "Wash Park Replacement",
          note: "Class-4 architectural shingles installed in 1 day",
          img: "/fieldward/real-roofer-work.jpg",
        },
        {
          title: "Littleton Exterior & Gables",
          note: "Full tear-off, flashing rebuild & magnetic nail sweep",
          img: "/demos/roofing/roof-exterior-craft.jpg",
        },
        {
          title: "Arvada Storm Assessment",
          note: "Drone & attic photo report ready in under 24 hours",
          img: "/demos/roofing/roof-detail-modern.jpg",
        },
      ];
  const reviews = isCustom
    ? [
        {
          author: "Greg P.",
          location: city,
          rating: 5,
          service: "Storm Inspection",
          text: `${businessName} sent clear roof photos within 24 hours and gave us straight repair advice instead of pushing a full tear-off.`,
        },
        {
          author: "Laura K.",
          location: city,
          rating: 5,
          service: "Full Roof Replacement",
          text: `Crew arrived early, protected our landscaping, and left the driveway spotless after a magnetic nail sweep.`,
        },
        {
          author: "Daniel W.",
          location: city,
          rating: 5,
          service: "Flashing & Leak Repair",
          text: `Tracked down a stubborn chimney leak two other roofers missed and fixed it permanently on the first visit.`,
        },
      ]
    : demoRoofing.reviews;

  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [menuOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (formPhone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (address.trim().length < 4) {
      setError("Please enter your street address or city.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-[#FFFFFF] text-[#181A1E] overflow-x-clip">
        <PreviewBanner
          businessName={businessName}
          isDemo={!isCustom}
          slug={slug}
          contactEmail={prospect?.contactEmail}
        />

        {/* Marvin-faithful Floating 58px White Header Bar inside hero frame */}
        <header className="sticky top-0 z-40 bg-transparent px-3 pt-3 sm:px-4 sm:pt-4 pointer-events-none">
          <div className="pointer-events-auto mx-auto flex h-[58px] max-w-[1400px] items-center justify-between rounded-[4px] border border-[#E2DFD7] bg-white px-4 sm:px-6 shadow-[0_10px_30px_rgba(24,26,30,0.08)]">
            <a href="#top" className="inline-flex items-center gap-2 text-[#181A1E]">
              <Home className="h-4.5 w-4.5 text-[#B45309]" />
              <span className="text-[16px] sm:text-[17px] font-bold uppercase tracking-[0.08em]">
                {shortBrand}
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-[#2B2E33]">
              <a href="#systems" className="hover:text-[#B45309] transition-colors">
                Systems
              </a>
              <a href="#projects" className="hover:text-[#B45309] transition-colors">
                Projects
              </a>
              <a href="#reviews" className="hover:text-[#B45309] transition-colors">
                Reviews
              </a>
              <a href="#areas" className="hover:text-[#B45309] transition-colors">
                {regionLabel}
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={`tel:${phoneHref}`}
                className="hidden lg:inline-flex text-[13.5px] font-medium text-[#2B2E33] hover:text-[#B45309]"
              >
                {phone}
              </a>
              <a
                href="#inspection"
                className="hidden sm:inline-flex h-[40px] items-center justify-center rounded-[4px] bg-[#B45309] px-4 text-[13px] font-semibold text-white hover:bg-[#92400E] transition-colors"
              >
                Free Storm Inspection
              </a>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
                className="inline-flex md:hidden h-[42px] w-[42px] items-center justify-center rounded-[4px] border border-[#E2DFD7] text-[#181A1E] cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Drawer Portal */}
        {mounted && menuOpen
          ? createPortal(
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${businessName} menu`}
                className="fixed inset-0 z-[200] flex justify-end bg-[#181A1E]/75 md:hidden"
                onClick={() => setMenuOpen(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-full w-full max-w-[320px] flex-col justify-between bg-[#F6F4EF] p-6 text-[#181A1E]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E2DFD7] pb-4">
                      <span className="text-[16px] font-bold uppercase tracking-[0.08em]">
                        {shortBrand}
                      </span>
                      <button
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-[#D8D3C7] cursor-pointer"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <nav className="mt-6 flex flex-col">
                      {[
                        ["Systems", "#systems"],
                        ["Projects", "#projects"],
                        ["Reviews", "#reviews"],
                        ["Free Inspection", "#inspection"],
                      ].map(([label, href]) => (
                        <a
                          key={href}
                          href={href}
                          onClick={() => setMenuOpen(false)}
                          className="border-b border-[#E2DFD7] py-4 text-[17px] font-semibold"
                        >
                          {label}
                        </a>
                      ))}
                    </nav>
                  </div>
                  <a
                    href={`tel:${phoneHref}`}
                    className="flex min-h-[50px] items-center justify-center gap-2 rounded-[4px] bg-[#B45309] text-[15px] font-semibold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    Call {phone}
                  </a>
                </div>
              </div>,
              document.body
            )
          : null}

        <main id="top" className="-mt-[70px] sm:-mt-[74px]">
          {/* S1: Marvin-faithful Edge-to-Edge Architectural Hero */}
          <section className="relative h-[640px] sm:h-[760px] lg:h-[800px] w-full overflow-hidden bg-[#181A1E]">
            <img
              src="/demos/roofing/roof-hero.jpg"
              alt="Golden-hour American pitched shingle roof against sunset sky"
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#181A1E]/80 via-[#181A1E]/25 to-[#181A1E]/35"
            />

            <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-end px-5 pb-12 sm:px-8 sm:pb-16">
              <div className="max-w-[680px]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                  {yearsLabel} in {city} · {rating} ★ ({reviewCount} Reviews) · Class-4 Impact Rated
                </p>
                <h1 className="mt-3 font-serif text-[40px] sm:text-[54px] lg:text-[62px] font-normal leading-[1.08] tracking-[-0.015em] text-white">
                  {isCustom
                    ? `Architectural roofs engineered for ${state} storms.`
                    : "Architectural roofs engineered for Colorado storms."}
                </h1>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#inspection"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-[#B45309] px-7 text-[14.5px] font-semibold text-white hover:bg-[#92400E] transition-colors"
                  >
                    Schedule Free Inspection
                  </a>
                  <a
                    href="#systems"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[4px] border border-white/50 bg-[#181A1E]/35 px-6 text-[14.5px] font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    Explore Systems
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* S2: Centered Editorial Statement Lead */}
          <section className="mx-auto max-w-[780px] px-5 py-16 text-center sm:py-24">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
              Zero-Pressure Roofing
            </p>
            <p className="mt-4 text-[18px] sm:text-[21px] leading-[1.58] text-[#2B2E33]">
              After severe weather hits {regionLabel}, we send a full photo
              inspection report straight to your inbox within 24 hours. No
              door-knocking, no scare tactics, just honest repair-versus-replace
              guidance.
            </p>
          </section>

          {/* S3: Marvin-faithful Asymmetric 40/60 System Showcase Stack */}
          <section id="systems" className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24 scroll-mt-24">
            <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.02em] text-[#181A1E]">
              Three Roofing Systems. One Workmanship Standard.
            </h2>

            <div className="mt-12 space-y-20">
              {systems.map((sys) => (
                <article
                  key={sys.id}
                  className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div className="lg:col-span-5">
                    <div className="h-[3px] w-[140px] bg-[#B45309]" />
                    <h3 className="mt-5 text-[28px] sm:text-[32px] font-medium tracking-[-0.02em] text-[#181A1E]">
                      {sys.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.6] text-[#4A4E55]">
                      {sys.desc}
                    </p>

                    <div className="mt-6 border-t border-[#E2DFD7]">
                      {sys.specs.map((sp) => (
                        <div
                          key={sp}
                          className="border-b border-[#E2DFD7] py-3.5 text-[14.5px] text-[#181A1E]"
                        >
                          {sp}
                        </div>
                      ))}
                    </div>

                    <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                      Materials
                    </p>
                    <p className="mt-1.5 text-[14px] text-[#4A4E55]">
                      {sys.materials}
                    </p>

                    <a
                      href="#inspection"
                      className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-[4px] bg-[#181A1E] px-6 text-[14px] font-semibold text-white hover:bg-[#2F333B] transition-colors"
                    >
                      <span>Request quote</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F6F4EF]">
                      <img
                        src={sys.img}
                        alt={sys.title}
                        loading="eager"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* S4: 50/50 Hairline-Bordered Services Frame */}
          <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24">
            <h2 className="text-center text-[28px] sm:text-[34px] font-medium text-[#181A1E]">
              Complete Exterior Protection
            </h2>
            <div className="mt-8 grid grid-cols-1 border border-[#E2DFD7] md:grid-cols-2">
              <div className="border-b border-[#E2DFD7] p-8 sm:p-12 md:border-b-0 md:border-r">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B45309]">
                  Free 24-Hr Report
                </p>
                <h3 className="mt-2 text-[24px] font-medium text-[#181A1E]">
                  Photo Storm Inspections
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A4E55]">
                  High-resolution roof and attic photos delivered to your email
                  so you see every hail strike or flashing crack firsthand.
                </p>
                <a
                  href="#inspection"
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#181A1E] underline underline-offset-4 hover:text-[#B45309]"
                >
                  Book free inspection <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="p-8 sm:p-12">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B45309]">
                  Custom-Formed On Site
                </p>
                <h3 className="mt-2 text-[24px] font-medium text-[#181A1E]">
                  Continuous Aluminum Gutters
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A4E55]">
                  Heavy-gauge 5-inch and 6-inch gutters, leaf guards, and trim
                  fascia color-matched to your exterior roofline.
                </p>
                <a
                  href="#inspection"
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#181A1E] underline underline-offset-4 hover:text-[#B45309]"
                >
                  Request gutter quote <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </section>

          {/* S5: Deep Charcoal #181A1E Case-Study / Project Showcase Band */}
          <section id="projects" className="bg-[#181A1E] py-16 sm:py-24 text-white scroll-mt-20">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
              <div className="max-w-[600px]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8A464]">
                  Local Work
                </p>
                <h2 className="mt-2 text-[32px] sm:text-[42px] font-medium leading-[1.1] tracking-[-0.02em]">
                  {isCustom
                    ? `Built for ${state} wind, hail & storms.`
                    : "Built for Colorado hail, wind & snow."}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {showcaseProjects.map((proj) => (
                  <article key={proj.title}>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-black/40">
                      <img
                        src={proj.img}
                        alt={proj.title}
                        loading="eager"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <h3 className="mt-4 text-[18px] font-medium text-white">
                      {proj.title}
                    </h3>
                    <p className="mt-1 text-[14px] text-white/65">{proj.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* S6: Editorial Review Carousel */}
          <section id="reviews" className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24 scroll-mt-20">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DFD7] pb-5">
              <h2 className="text-[28px] sm:text-[34px] font-medium text-[#181A1E]">
                Homeowner Reviews
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() =>
                    setReviewIdx((i) => (i - 1 + reviews.length) % reviews.length)
                  }
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[4px] border border-[#D8D3C7] hover:border-[#181A1E] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() => setReviewIdx((i) => (i + 1) % reviews.length)}
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[4px] border border-[#D8D3C7] hover:border-[#181A1E] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {reviews.map((rev, idx) => (
                <article
                  key={rev.author}
                  className={`border-t-2 pt-5 transition-colors ${
                    idx === reviewIdx ? "border-[#B45309]" : "border-[#E2DFD7]"
                  }`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#666666]">
                    {rev.service}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#2B2E33]">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                  <p className="mt-4 text-[13.5px] font-semibold text-[#181A1E]">
                    {rev.author} · {rev.location}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* S7: Marvin-faithful 3-Tile Dark Pre-Footer Action Strip */}
          <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  title: "Free Inspection",
                  desc: "Get a digital photo report within 24 hours of hail or wind.",
                  href: "#inspection",
                },
                {
                  title: "Claim Support",
                  desc: "Clear damage photos and adjuster walkthroughs when insurance applies.",
                  href: "#inspection",
                },
                {
                  title: "10-Year Warranty",
                  desc: "Written workmanship coverage backed by GAF certified crews.",
                  href: "#systems",
                },
              ].map((tile) => (
                <a
                  key={tile.title}
                  href={tile.href}
                  className="group flex min-h-[180px] flex-col justify-between bg-[#181A1E] p-7 text-white transition-colors hover:bg-[#23262C]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-[22px] font-medium">{tile.title}</h3>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-white text-[#181A1E] transition-transform group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-6 text-[14px] leading-[1.55] text-white/70">
                    {tile.desc}
                  </p>
                </a>
              ))}
            </div>
          </section>
        </main>

        {/* S8: Warm Limestone Footer with Inline Storm Inspection Form */}
        <footer id="inspection" className="relative z-10 bg-[#F6F4EF] border-t border-[#E2DFD7] text-[#181A1E] scroll-mt-16">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 py-14 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-[24px] font-medium">
                Book your free roof inspection
              </h3>
              <p className="mt-2 text-[14.5px] text-[#4A4E55]">
                No obligation, no door-knockers. Photos emailed within 24 hours.
              </p>

              {submitted ? (
                <div className="mt-5 border border-[#D8D3C7] bg-white p-5">
                  <p className="font-semibold">
                    Inspection request saved for {address}.
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#4A4E55]">
                    Demo preview: {name} would receive a call at {formPhone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setFormPhone("");
                      setAddress("");
                    }}
                    className="mt-3 text-[13px] font-semibold underline underline-offset-4 cursor-pointer"
                  >
                    Reset form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                    className="h-[46px] w-full rounded-[4px] border border-[#D8D3C7] bg-white px-3.5 text-[14px] focus:border-[#181A1E] focus:outline-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={formPhone}
                      onChange={(e) => {
                        setFormPhone(e.target.value);
                        if (error) setError("");
                      }}
                      className="h-[46px] w-full rounded-[4px] border border-[#D8D3C7] bg-white px-3.5 text-[14px] focus:border-[#181A1E] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="City or address"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (error) setError("");
                      }}
                      className="h-[46px] w-full rounded-[4px] border border-[#D8D3C7] bg-white px-3.5 text-[14px] focus:border-[#181A1E] focus:outline-none"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="text-[13px] font-medium text-[#B45309]">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center rounded-[4px] bg-[#181A1E] text-[14px] font-semibold text-white hover:bg-[#2F333B] cursor-pointer"
                  >
                    Request Free Photo Report
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-3 lg:pl-8">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                Services
              </h4>
              <ul className="mt-3 space-y-2 text-[14px]">
                {demoRoofing.services.map((s) => (
                  <li key={s.title}>
                    <a href="#systems" className="hover:text-[#B45309]">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div id="areas" className="lg:col-span-4">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                {regionLabel} Service Areas
              </h4>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#4A4E55]">
                {isCustom
                  ? `${city} · Surrounding ${state} Communities`
                  : demoRoofing.serviceAreas.join(" · ")}
              </p>
              <p className="mt-4 font-mono text-[11.5px] whitespace-nowrap text-[#666666]">
                {licenseNumber}
              </p>
            </div>
          </div>

          <div className="border-t border-[#E2DFD7] px-4 py-5 sm:px-8">
            <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#666666]">
              <p>
                © 2026 {businessName} ·{" "}
                {isCustom ? "Concept Preview by Fieldward" : "Sample Demo Site"}
              </p>
              <a href="#top" className="hover:text-[#181A1E]">
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>
    </SmoothScrollEngine>
  );
}
