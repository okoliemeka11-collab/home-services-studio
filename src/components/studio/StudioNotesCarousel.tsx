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
      "You click through a working mockup built for your actual business before paying a dollar. If it's not a fit, no hard feelings.",
    author: "Preview First",
    role: "Check it on your own phone first",
    tag: "01 / First Look",
  },
  {
    quote:
      "No long discovery calls or sales scripts. Just reply to my email with wording edits or truck photos whenever you're off the clock.",
    author: "Handled Over Email",
    role: "Fits around field schedules",
    tag: "02 / Process",
  },
  {
    quote:
      "Your domain stays in your own GoDaddy or Namecheap account the whole time. We point two DNS records and you're live in 48 hours.",
    author: "Your Domain Stays Yours",
    role: "Cancel the care plan anytime",
    tag: "03 / Ownership",
  },
  {
    quote:
      "I work solo with no office rent or sales reps, so setup is $450 flat instead of $3,500. One extra job usually covers it.",
    author: "Honest Pricing",
    role: "$450 flat setup, $49/mo hosting and edits",
    tag: "04 / Pricing",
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
