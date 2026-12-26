"use client";

import { useState } from "react";

interface EditorialNote {
  quote: string;
  author: string;
  role: string;
  tag: string;
}

const NOTES: EditorialNote[] = [
  {
    quote:
      "You see a live, clickable preview built specifically for your business before you ever pay a dollar.",
    author: "Zero-Risk Preview",
    role: "Built first, approved on your phone",
    tag: "01 / Guarantee",
  },
  {
    quote:
      "No 45-minute discovery calls or agency retainers. Every tweak, photo swap, and launch step is handled cleanly over email.",
    author: "100% Async Workflow",
    role: "Designed around field & job schedules",
    tag: "02 / Process",
  },
  {
    quote:
      "Your domain stays in your own GoDaddy or Namecheap account at all times. We just connect two DNS records and launch in 48 hours.",
    author: "100% Domain Ownership",
    role: "Zero lock-in · Cancel care plan anytime",
    tag: "03 / Ownership",
  },
  {
    quote:
      "One extra water-heater install, roof repair, or AC tune-up pays for the entire $450 makeover on day one.",
    author: "Fast Payback",
    role: "$450 flat setup · $49/mo hosting & edits",
    tag: "04 / ROI",
  },
];

export function StudioNotesCarousel() {
  const [index, setIndex] = useState(0);
  const current = NOTES[index];

  const prev = () => setIndex((i) => (i - 1 + NOTES.length) % NOTES.length);
  const next = () => setIndex((i) => (i + 1) % NOTES.length);

  return (
    <div className="lg:sticky lg:top-28">
      <div className="flex items-center justify-between pb-4 border-b border-[#E6E1D8]">
        <span className="text-[12px] text-[#5C6560]">How we work</span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[12px] tabular-nums text-[#5C6560]">
            {index + 1} / {NOTES.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous note"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D9D3C7] text-[13px] text-[#141C18] hover:bg-[#141C18] hover:text-white hover:border-[#141C18] transition cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next note"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D9D3C7] text-[13px] text-[#141C18] hover:bg-[#141C18] hover:text-white hover:border-[#141C18] transition cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="pt-6 min-h-[210px] flex flex-col justify-between">
        <p className="hanging-quote text-[22px] sm:text-[24px] leading-[1.35] tracking-[-0.015em] font-normal text-[#141C18]">
          &ldquo;{current.quote}&rdquo;
        </p>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141C18] text-[11px] font-mono text-white shrink-0">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div className="leading-[1.35] min-w-0">
              <p className="text-[13px] font-medium text-[#141C18] truncate">
                {current.author}
              </p>
              <p className="text-[12px] text-[#5C6560] truncate">
                {current.role}
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] text-[#B85028] shrink-0">
            {current.tag}
          </span>
        </div>
      </div>
    </div>
  );
}
