"use client";

import { useState } from "react";

export function PaybackEstimator() {
  const [avgJob, setAvgJob] = useState(650);
  const [extraJobsPerMonth, setExtraJobsPerMonth] = useState(3);

  const monthlyUpside = avgJob * extraJobsPerMonth;
  const annualUpside = monthlyUpside * 12;
  const jobsToBreakEven = Math.max(1, Math.ceil(450 / avgJob));

  return (
    <div className="pt-8 border-t border-[#E6E1D8]">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <p className="text-[12px] text-[#5C6560]">Payback calculator</p>
        <p className="font-mono text-[12px] text-[#B85028] tabular-nums">
          $450 setup breaks even in {jobsToBreakEven}{" "}
          {jobsToBreakEven === 1 ? "job" : "jobs"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
        <div className="sm:col-span-7 space-y-5">
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="avg-job-slider" className="text-[#5C6560]">
                Average job ticket
              </label>
              <span className="font-mono font-medium tabular-nums text-[#141C18]">
                ${avgJob.toLocaleString()}
              </span>
            </div>
            <input
              id="avg-job-slider"
              type="range"
              min={200}
              max={8000}
              step={50}
              value={avgJob}
              onChange={(e) => setAvgJob(Number(e.target.value))}
              className="mt-2 w-full accent-[#B85028] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="extra-jobs-slider" className="text-[#5C6560]">
                Extra booked jobs / month
              </label>
              <span className="font-mono font-medium tabular-nums text-[#141C18]">
                {extraJobsPerMonth} {extraJobsPerMonth === 1 ? "job" : "jobs"}
              </span>
            </div>
            <input
              id="extra-jobs-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={extraJobsPerMonth}
              onChange={(e) => setExtraJobsPerMonth(Number(e.target.value))}
              className="mt-2 w-full accent-[#B85028] cursor-pointer"
            />
          </div>
        </div>

        <div className="sm:col-span-5 bg-[#F2EFEA] p-5 border border-[#E6E1D8]">
          <p className="text-[12px] text-[#5C6560]">Projected annual upside</p>
          <p className="mt-1 text-[30px] sm:text-[32px] leading-none font-medium tracking-[-0.02em] tabular-nums text-[#141C18]">
            ${annualUpside.toLocaleString()}
          </p>
          <p className="mt-2 font-mono text-[12px] tabular-nums text-[#5C6560]">
            +${monthlyUpside.toLocaleString()} / month
          </p>
        </div>
      </div>
    </div>
  );
}
