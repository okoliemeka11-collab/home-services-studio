"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, MapPin } from "lucide-react";

const DENVER_PROJECTS = [
  {
    id: "wash-park",
    hood: "Wash Park",
    title: "Class-4 Shingle Replacement",
    summary: "Completed in 1 day · Hail claim documented",
    cx: 600,
    cy: 205,
    img: "/previews/demo-roofing-hero.jpg",
  },
  {
    id: "littleton",
    hood: "Littleton",
    title: "Chimney Flashing & Leak Repair",
    summary: "Honest repair saved $16k vs full tear-off",
    cx: 505,
    cy: 300,
    img: "/previews/roofing/step-inspection.jpg",
  },
  {
    id: "arvada",
    hood: "Arvada",
    title: "Standing-Seam Metal & Gutters",
    summary: "Matte-charcoal steel · 6\" seamless gutters",
    cx: 450,
    cy: 112,
    img: "/previews/roofing/project-metal-roof.jpg",
  },
  {
    id: "golden",
    hood: "Golden",
    title: "Seamless Bronze Gutter System",
    summary: "Custom-formed on site with fascia wrap",
    cx: 270,
    cy: 185,
    img: "/previews/roofing/project-gutters.jpg",
  },
  {
    id: "centennial",
    hood: "Centennial",
    title: "Post-Storm Full Replacement",
    summary: "10-yr warranty · Triple magnetic nail sweep",
    cx: 745,
    cy: 288,
    img: "/previews/demo-roofing-hero.jpg",
  },
];

const STEP_LABELS = ["Need", "Roof Type", "Location", "Contact"];

/**
 * B13 — Interactive Denver Metro Map with clickable #E05D38 pins + Guided 4-Step Inspection Estimator
 */
export function RoofingDenverMapAndEstimator() {
  const [selectedPin, setSelectedPin] = useState("wash-park");

  // 4-Step Guided Estimator State
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState("Free Hail / Storm Inspection");
  const [roofType, setRoofType] = useState("Architectural Shingles");
  const [zip, setZip] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [stepError, setStepError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onPreselect = (e: Event) => {
      const detail = (e as CustomEvent<{ need?: string; roofType?: string }>).detail;
      if (detail?.need) setNeed(detail.need);
      if (detail?.roofType) setRoofType(detail.roofType);
      setDone(false);
      setStep(0);
      setStepError("");
    };
    window.addEventListener("roofing:preselect", onPreselect);
    return () => window.removeEventListener("roofing:preselect", onPreselect);
  }, []);

  const activeProject =
    DENVER_PROJECTS.find((p) => p.id === selectedPin) ?? DENVER_PROJECTS[0];

  const handleNextStep = () => {
    if (step === 2 && zip.trim().length < 3) {
      setStepError("Please enter your neighborhood or 5-digit ZIP code.");
      return;
    }
    setStepError("");
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 10) {
      setStepError("Please enter a valid 10-digit phone number.");
      return;
    }
    setStepError("");
    setDone(true);
  };

  return (
    <>
      {/* B13: Interactive Denver Metro Map & Local Proof Cards */}
      <section
        id="denver-map"
        className="scroll-mt-24 bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9"
      >
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0] px-4 sm:px-8 py-16 sm:py-20">
          <h2 className="font-span text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0D0E] font-normal mb-8">
            See completed roofs across Denver Metro
          </h2>

          {/* Custom Minimalist Grayscale SVG Map of Denver Metro with widescreen bounds so all 5 pins stay visible */}
          <div className="relative overflow-hidden rounded-2xl border border-[#DCD5CE] bg-[#EAE7E2]">
            <svg
              viewBox="0 0 1000 390"
              preserveAspectRatio="xMidYMid meet"
              className="block w-full h-auto min-h-[210px] sm:min-h-[300px] lg:h-[380px]"
              role="img"
              aria-label="Interactive Denver Metro project map showing Wash Park, Littleton, Arvada, Golden, and Centennial"
            >
              {/* Soft grayscale highway grid lines spanning full width */}
              <rect width="1000" height="390" fill="#EAE7E2" />
              <path d="M0 175 L1000 175" stroke="#D5D0C8" strokeWidth="9" fill="none" />
              <path d="M595 0 L570 390" stroke="#D5D0C8" strokeWidth="11" fill="none" />
              <path d="M90 50 Q460 120 940 55" stroke="#DCD7CF" strokeWidth="5" fill="none" />
              <path d="M60 320 Q500 245 960 340" stroke="#DCD7CF" strokeWidth="5" fill="none" />
              <path d="M320 0 Q355 210 290 390" stroke="#E0DCD4" strokeWidth="3.5" fill="none" />
              <path d="M770 0 Q745 210 820 390" stroke="#E0DCD4" strokeWidth="3.5" fill="none" />
              <path d="M120 0 Q145 190 95 390" stroke="#E0DCD4" strokeWidth="3" fill="none" />

              {/* Subtle city parks / green zones */}
              <rect x="572" y="185" width="56" height="38" rx="8" fill="#DFE3DC" />
              <circle cx="268" cy="182" r="28" fill="#DFE3DC" />
              <circle cx="755" cy="292" r="24" fill="#DFE3DC" />

              {/* Clickable #E05D38 Project Pins */}
              {DENVER_PROJECTS.map((proj) => {
                const active = proj.id === selectedPin;
                return (
                  <g
                    key={proj.id}
                    transform={`translate(${proj.cx}, ${proj.cy})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${proj.hood}: ${proj.title}`}
                    onClick={() => setSelectedPin(proj.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPin(proj.id);
                      }
                    }}
                    className="group cursor-pointer focus:outline-none"
                  >
                    {/* Generous transparent hit target covering pin + label gap */}
                    <rect x="-42" y="-44" width="84" height="62" fill="transparent" />
                    {active && (
                      <circle r="24" fill="#E05D38" opacity="0.22" />
                    )}
                    {!active && (
                      <circle
                        r="18"
                        fill="#E05D38"
                        opacity="0"
                        className="transition-opacity duration-200 group-hover:opacity-15"
                      />
                    )}
                    <circle
                      r={active ? 11 : 8}
                      fill={active ? "#E05D38" : "#0B0D0E"}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      className="transition-all duration-200 group-hover:fill-[#E05D38]"
                    />
                    <text
                      y={active ? -30 : -18}
                      textAnchor="middle"
                      fill="#0B0D0E"
                      stroke="#EAE7E2"
                      strokeWidth="4.5"
                      paintOrder="stroke"
                      fontSize={active ? "16" : "14"}
                      fontWeight={active ? "700" : "600"}
                      fontFamily="var(--font-jakarta), sans-serif"
                    >
                      {proj.hood}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Floating Bottom Project Highlight Bar (stacks cleanly below map on mobile & tablet so zero pins are covered) */}
            <div className="lg:absolute lg:bottom-5 lg:left-5 bg-white rounded-xl border border-[#DCD5CE] p-4 shadow-md flex items-center gap-4 lg:max-w-[360px] m-3 lg:m-0">
              <img
                src={activeProject.img}
                alt={activeProject.title}
                className="h-16 w-20 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#E05D38]">
                  <MapPin className="h-3 w-3" />
                  {activeProject.hood}, CO
                </p>
                <p className="text-[14px] font-semibold text-[#0B0D0E] leading-snug">
                  {activeProject.title}
                </p>
                <p className="text-[12px] text-[#5D5A57] leading-snug mt-0.5">
                  {activeProject.summary}
                </p>
              </div>
            </div>
          </div>

          {/* 5 Local Project Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DENVER_PROJECTS.map((proj) => {
              const active = proj.id === selectedPin;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedPin(proj.id)}
                  className={`text-left rounded-xl bg-white overflow-hidden border transition-all cursor-pointer flex flex-col ${
                    active
                      ? "border-[#E05D38] ring-1 ring-[#E05D38]"
                      : "border-[#DCD5CE] hover:border-[#0B0D0E]/40"
                  }`}
                >
                  <div className="aspect-[16/10] w-full bg-[#E9E6DD] overflow-hidden">
                    <img
                      src={proj.img}
                      alt={proj.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <p className="text-[13px] font-semibold text-[#0B0D0E] leading-snug">
                      {proj.title}
                    </p>
                    <p className="text-[12px] text-[#5D5A57] mt-1">
                      {proj.hood}, CO
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guided 4-Step Inspection Estimator (#quote) */}
      <section
        id="quote"
        className="scroll-mt-24 bg-[#F7F6F5] border-b border-[#E8C0B0] px-4 sm:px-9"
      >
        <div className="mx-auto max-w-[1360px] border-x border-[#E8C0B0] px-4 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 rounded-2xl bg-white border border-[#DCD5CE] p-6 sm:p-10">
              {done ? (
                <div className="text-center py-8">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#E05D38]/15 text-[#E05D38]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-[28px] font-normal text-[#0B0D0E]">
                    24-Hr Photo Inspection Scheduled
                  </h3>
                  <p className="mt-2 text-[15px] text-[#5D5A57] max-w-md mx-auto">
                    <strong>Preview Mode:</strong> On your live site,{" "}
                    <strong>{name || "the homeowner"}</strong>&apos;s{" "}
                    <strong>{need}</strong> request ({roofType}, ZIP{" "}
                    {zip || "80209"}) delivers straight to your Denver dispatch
                    inbox.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(false);
                      setStep(0);
                      setZip("");
                      setName("");
                      setPhone("");
                    }}
                    className="mt-6 rounded-lg bg-[#CDC3B9] px-5 py-2.5 text-[14px] font-medium text-[#0B0D0E] cursor-pointer"
                  >
                    Start another estimate
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E05D38] font-semibold">
                    Step {step + 1} of 4 · Preview Mode
                  </p>

                  {step === 0 && (
                    <div className="mt-4">
                      <h3 className="text-[26px] sm:text-[30px] leading-[1.15] text-[#0B0D0E] font-normal">
                        What can we inspect or help with?
                      </h3>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          "Free Hail / Storm Inspection",
                          "Full Roof Replacement",
                          "Active Leak / Flashing Repair",
                          "Seamless Gutters & Trim",
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setNeed(opt)}
                            className={`text-left rounded-xl p-4 border text-[15px] font-medium transition-colors cursor-pointer ${
                              need === opt
                                ? "bg-[#EFEBE9] border-[#E05D38] text-[#0B0D0E]"
                                : "bg-white border-[#DCD5CE] text-[#0B0D0E] hover:border-[#0B0D0E]/40"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="mt-4">
                      <h3 className="text-[26px] sm:text-[30px] leading-[1.15] text-[#0B0D0E] font-normal">
                        What type of roof do you have?
                      </h3>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          "Architectural Shingles",
                          "Standing-Seam Metal",
                          "Tile or Slate",
                          "Not Sure / Need Advice",
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setRoofType(opt)}
                            className={`text-left rounded-xl p-4 border text-[15px] font-medium transition-colors cursor-pointer ${
                              roofType === opt
                                ? "bg-[#EFEBE9] border-[#E05D38] text-[#0B0D0E]"
                                : "bg-white border-[#DCD5CE] text-[#0B0D0E] hover:border-[#0B0D0E]/40"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="mt-4">
                      <h3 className="text-[26px] sm:text-[30px] leading-[1.15] text-[#0B0D0E] font-normal">
                        Where in Denver Metro is your home?
                      </h3>
                      <input
                        type="text"
                        required
                        value={zip}
                        onChange={(e) => {
                          setZip(e.target.value);
                          if (stepError) setStepError("");
                        }}
                        placeholder="Neighborhood or ZIP code (e.g., 80209)"
                        className="mt-6 w-full rounded-xl border border-[#DCD5CE] px-4 py-3.5 text-[15px] text-[#0B0D0E] focus:border-[#E05D38] focus:outline-none"
                      />
                    </div>
                  )}

                  {step === 3 && (
                    <div className="mt-4">
                      <h3 className="text-[26px] sm:text-[30px] leading-[1.15] text-[#0B0D0E] font-normal">
                        Where should we send your photo report?
                      </h3>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="rounded-xl border border-[#DCD5CE] px-4 py-3.5 text-[15px] text-[#0B0D0E] focus:border-[#E05D38] focus:outline-none"
                        />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (stepError) setStepError("");
                          }}
                          placeholder="(303) 555-0100"
                          className="rounded-xl border border-[#DCD5CE] px-4 py-3.5 text-[15px] text-[#0B0D0E] focus:border-[#E05D38] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {stepError && (
                    <p role="alert" className="mt-4 text-[13px] font-medium text-[#C84B28]">
                      {stepError}
                    </p>
                  )}

                  <div className="mt-8 pt-6 border-t border-[#EFEBE9] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      disabled={step === 0}
                      onClick={() => {
                        setStepError("");
                        setStep((s) => Math.max(0, s - 1));
                      }}
                      className="rounded-lg bg-[#EFEBE9] px-5 py-3 text-[14px] font-medium text-[#0B0D0E] hover:bg-[#DCD5CE] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#EFEBE9] transition-colors cursor-pointer"
                    >
                      ← Back
                    </button>

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="rounded-lg bg-[#E05D38] px-7 py-3 text-[15px] font-medium text-white hover:bg-[#C84B28] transition-colors cursor-pointer"
                      >
                        Next Step →
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="rounded-lg bg-[#E05D38] px-7 py-3 text-[15px] font-medium text-white hover:bg-[#C84B28] transition-colors cursor-pointer"
                      >
                        Schedule Free Inspection
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>

            {/* Right-Rail Progress Tracker */}
            <aside className="lg:col-span-4 rounded-2xl bg-[#EFEBE9] p-6 sm:p-8 border border-[#DCD5CE]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5D5A57]">
                Inspection Tracker
              </p>
              <ol className="mt-5 space-y-4">
                {STEP_LABELS.map((label, idx) => {
                  const clickable = !done && idx <= step;
                  return (
                    <li key={label}>
                      <button
                        type="button"
                        disabled={!clickable}
                        onClick={() => {
                          if (clickable) {
                            setStepError("");
                            setStep(idx);
                          }
                        }}
                        className={`flex items-center gap-3 text-left ${
                          clickable ? "cursor-pointer hover:opacity-80" : "cursor-default"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-mono font-semibold shrink-0 ${
                            idx < step || done
                              ? "bg-[#E05D38] text-white"
                              : idx === step
                                ? "bg-[#0B0D0E] text-white"
                                : "bg-white text-[#5D5A57] border border-[#CDC3B9]"
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span
                          className={`text-[15px] ${
                            idx === step ? "font-semibold text-[#0B0D0E]" : "text-[#5D5A57]"
                          }`}
                        >
                          {label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-7 pt-5 border-t border-[#CDC3B9] text-[13px] text-[#5D5A57] leading-relaxed">
                Zero spam, zero obligation. Receive clear roof photos and honest
                options within 24 hours.
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
