"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone } from "lucide-react";

const FAMILY_SPECS = [
  {
    code: "2-HR AC REPAIR",
    title: "Same-Day Emergency Diagnostics",
    metric: "90 min avg",
    desc: "Fully stocked Valley trucks diagnose capacitors, coils, boards, and refrigerant issues on the first visit—zero sales commissions.",
    img: "/previews/hvac/hero-phoenix-hardware.jpg",
  },
  {
    code: "SEER2 HEAT PUMPS",
    title: "Variable-Speed Desert Systems",
    metric: "Up to 28% less",
    desc: "Quiet inverter-driven heat pumps engineered specifically to slash peak SRP & APS July electric bills.",
    img: "/previews/demo-hvac-hero.jpg",
  },
  {
    code: "CASITA MINI-SPLITS",
    title: "Ductless Garage & Studio Cooling",
    metric: "1-day install",
    desc: "Whisper-quiet targeted cooling for detached studios, casitas, garages, and home offices without tearing open drywall.",
    img: "/previews/hvac/card-heatpump-unit.jpg",
  },
  {
    code: "SMART ZONING",
    title: "Precision Room-by-Room Balance",
    metric: "±1°F accuracy",
    desc: "Load-calculated airflow balancing and smart thermostat integration eliminate stubborn hot west-facing bedrooms.",
    img: "/previews/hvac/lineup-zoning.jpg",
  },
  {
    code: "TUNE-UP CLUB",
    title: "Biannual Preventive Care",
    metric: "15% repair off",
    desc: "Spring cooling & fall heating coil rinses, electrical checks, and priority front-of-line peak-summer dispatch.",
    img: "/previews/hvac/card-desert-home.jpg",
  },
];

/**
 * S1 — Pure #000000 Hardware Hero with GSAP scrub parallax
 * S4 — Asymmetric 2-col "What is Summit?" white intro band
 * S5 — Pure #000000 System Family Lineup with 5 interactive bottom spec tabs
 */
export function HvacHeroAndFamily() {
  const [specIdx, setSpecIdx] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLVideoElement>(null);
  const lineupVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (lineupVideoRef.current) {
      lineupVideoRef.current.muted = true;
      lineupVideoRef.current.play().catch(() => {});
    }
    const onSelectSpec = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      if (typeof detail === "number" && detail >= 0 && detail < FAMILY_SPECS.length) {
        setSpecIdx(detail);
      }
    };
    window.addEventListener("hvac:select-spec", onSelectSpec);
    return () => window.removeEventListener("hvac:select-spec", onSelectSpec);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = heroRef.current;
    const media = mediaRef.current;
    if (!hero || !media) return;

    media.muted = true;
    media.play().catch(() => {});

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { yPercent: 0, scale: 1.0 },
        {
          yPercent: 14,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, hero);

    return () => ctx.revert();
  }, []);

  const currentSpec = FAMILY_SPECS[specIdx];

  return (
    <>
      {/* S1: Pure Black Hardware Hero */}
      <section
        ref={heroRef}
        id="top"
        className="relative min-h-[660px] lg:h-[88vh] max-h-[840px] bg-black text-white overflow-hidden pt-[88px] sm:pt-[96px] flex flex-col justify-between"
      >
        <video
          ref={mediaRef}
          src="/videos/hvac-hero.mp4"
          poster="/previews/hvac/hero-phoenix-hardware.jpg"
          aria-label="Sleek dark architectural interior and steel shadows"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="js-span-hero-bg js-video-slot absolute inset-0 h-full w-full object-cover object-right will-change-transform opacity-90 brightness-[0.85] contrast-[1.12]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.56) 52%, rgba(0,0,0,0.46) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 my-auto pb-12 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-span font-semibold text-white text-[clamp(3.1rem,7.2vw,6.2rem)] leading-[0.95] tracking-[-0.035em]">
              Master your
              <br />
              desert climate
            </h1>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-full bg-[#F94F00] text-white px-7 py-3.5 text-[14px] font-semibold hover:bg-[#DF4700] hover:-translate-y-0.5 transition-all"
              >
                Book Same-Day AC
              </a>
              <a
                href="tel:+16025550172"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 text-white px-6 py-3.5 text-[14px] font-semibold hover:bg-white/10 hover:-translate-y-0.5 transition-all"
              >
                <Phone className="h-4 w-4" />
                (602) 555-0172
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[16px] sm:text-[18px] leading-[1.5] text-white/85 max-w-[380px] lg:ml-auto">
              Summit engineers whisper-quiet Phoenix cooling with honest
              no-commission diagnostics and 2-hour arrival windows.
            </p>
          </div>
        </div>
      </section>

      {/* S4: Asymmetric 2-Col "What is Summit?" White Intro Band */}
      <section className="bg-white text-[#1F1F1F] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-span font-medium text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.04] tracking-[-0.03em]">
              What is Summit?
            </h2>
          </div>
          <div className="lg:col-span-6 max-w-[540px]">
            <p className="text-[17px] sm:text-[20px] leading-[1.5] text-[#6F7070]">
              We replaced high-pressure HVAC sales pitches with precision
              diagnostics, load-calculated variable-speed installs, and flat
              transparent pricing across Phoenix, Scottsdale, Tempe, and Mesa.
            </p>
            <a
              href="#systems"
              className="mt-7 inline-flex items-center justify-center rounded-full border border-[#1F1F1F] text-[#1F1F1F] px-6 py-2.5 text-[14px] font-medium hover:bg-[#1F1F1F] hover:text-white hover:-translate-y-0.5 transition-all"
            >
              Explore Summit Systems
            </a>
          </div>
        </div>
      </section>

      {/* S5: Pure #000000 System Family Lineup with 5 Interactive Spec Tabs */}
      <section
        id="systems"
        className="scroll-mt-32 bg-black text-white py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F94F00] mb-3">
                System Lineup · AZ ROC #319842
              </p>
              <h2 className="font-span font-medium text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.04] tracking-[-0.03em]">
                Meet the Summit cooling family
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="font-mono text-[13px] text-[#10B981]">
                {currentSpec.metric}
              </p>
              <p className="mt-1 text-[15px] text-white/75">
                {currentSpec.desc}
              </p>
            </div>
          </div>

          <div className="relative aspect-[16/9] max-h-[500px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">
            {/* SPAN-style ambient studio lineup VIDEO (active on default tab 0) */}
            <video
              ref={lineupVideoRef}
              src="/videos/hvac-lineup.mp4"
              poster="/previews/demo-hvac-hero.jpg"
              aria-label="Minimalist dark modern room climate ambiance"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className={`js-video-slot absolute inset-0 h-full w-full object-cover brightness-[0.82] contrast-[1.12] saturate-[0.88] transition-opacity duration-300 ease-out ${
                specIdx === 0 ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
              }`}
            />
            {FAMILY_SPECS.map((spec, idx) =>
              idx === 0 ? null : (
                <img
                  key={spec.code}
                  src={spec.img}
                  alt={spec.title}
                  loading="eager"
                  decoding="sync"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
                    idx === specIdx ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
                  }`}
                />
              )
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-28 bg-gradient-to-t from-black/80 to-transparent"
            />
            <div className="relative z-[4] flex h-full items-end p-5 sm:p-7">
              <p className="font-span text-[22px] sm:text-[28px] font-medium text-white">
                {currentSpec.title}
              </p>
            </div>
          </div>

          {/* 5 Interactive Bottom Hardware Labels */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {FAMILY_SPECS.map((spec, idx) => {
              const active = idx === specIdx;
              return (
                <button
                  key={spec.code}
                  type="button"
                  onClick={() => setSpecIdx(idx)}
                  className={`py-3 px-3 rounded-xl font-mono text-[11px] uppercase tracking-[0.08em] text-center sm:text-left last:col-span-2 sm:last:col-span-1 transition-all cursor-pointer border ${
                    active
                      ? "bg-white text-black border-white font-bold"
                      : "bg-[#141414] text-white/70 border-white/10 hover:text-white hover:border-white/30"
                  }`}
                >
                  {spec.code}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
