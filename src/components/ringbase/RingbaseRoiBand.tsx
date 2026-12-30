"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, durationMs = 600, active = false) {
  const [val, setVal] = useState(target);
  useEffect(() => {
    if (!active) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, active]);
  return val;
}

export function RingbaseRoiBand() {
  const bandRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [avgTicket, setAvgTicket] = useState(850);

  useEffect(() => {
    const el = bandRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const speedLift = useCountUp(8.4, 600, visible);
  const abandonRate = useCountUp(53, 600, visible);

  const firstYearCost = 450 + 49 * 12; // $1,038
  const jobsForSetup = Math.max(1, Math.ceil(450 / avgTicket));
  const jobsForYear = Math.max(1, Math.ceil(firstYearCost / avgTicket));
  const twoExtraMonthlyProfit = avgTicket * 2 * 12;

  return (
    <section
      ref={bandRef}
      aria-label="Speed research and payback estimator"
      className="bg-[#0F172A] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-400">
            Why Speed &amp; Clarity Win Calls
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Every extra second costs booked jobs.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Homeowners with a burst pipe or dead AC do not wait for slow slides.
            Independent speed research backs up why simple mobile pages convert.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#1E293B]/70 p-6 sm:p-7">
            <p className="font-mono text-xs text-slate-400">
              Deloitte / Google Study
            </p>
            <p className="mt-3 font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl">
              +{speedLift.toFixed(1)}%
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Conversion lift measured from just a 0.1s mobile site speed
              improvement in Deloitte&apos;s retail benchmark.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1E293B]/70 p-6 sm:p-7">
            <p className="font-mono text-xs text-slate-400">
              Google Mobile Benchmark
            </p>
            <p className="mt-3 font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {Math.round(abandonRate)}%
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Share of mobile visitors who leave a page that takes longer than 3
              seconds to finish loading.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-500/30 bg-[#1E293B]/90 p-6 sm:p-7">
            <p className="font-mono text-xs text-orange-300">
              Ringbase Year-1 Math
            </p>
            <p className="mt-3 font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl">
              ${firstYearCost.toLocaleString()}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Total first-year cost ($450 flat setup + 12 months at $49/mo). One
              or two saved jobs covers the whole year.
            </p>
          </div>
        </div>

        {/* Interactive Payback Estimator */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#111C33] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-400">
                Quick Payback Check
              </p>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="ticket-slider"
                  className="text-lg font-semibold text-white"
                >
                  Your average job ticket
                </label>
                <span className="font-mono text-2xl font-bold text-orange-400">
                  ${avgTicket.toLocaleString()}
                </span>
              </div>
              <input
                id="ticket-slider"
                type="range"
                min={250}
                max={12000}
                step={50}
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="mt-4 w-full h-2 rounded-full appearance-none bg-slate-700 accent-[#EA580C] cursor-pointer select-none"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                <span>$250 (service call)</span>
                <span>$3,500 (repair / water heater)</span>
                <span>$12,000 (roof / system)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="rounded-xl border border-white/10 bg-[#0F172A] p-4">
                <p className="text-xs text-slate-400">Covers $450 setup</p>
                <p className="mt-1 font-mono text-2xl font-bold text-white">
                  {jobsForSetup} {jobsForSetup === 1 ? "job" : "jobs"}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0F172A] p-4">
                <p className="text-xs text-slate-400">Covers full year 1</p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">
                  {jobsForYear} {jobsForYear === 1 ? "job" : "jobs"}
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-white/10 bg-[#0F172A] p-4">
                <p className="text-xs text-slate-400">
                  If 2 extra homeowners call per month
                </p>
                <p className="mt-1 font-mono text-xl font-bold text-white">
                  +${twoExtraMonthlyProfit.toLocaleString()}/yr gross revenue
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
