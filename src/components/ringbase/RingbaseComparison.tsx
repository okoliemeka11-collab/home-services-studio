import { Check, X } from "lucide-react";

const ROWS = [
  {
    feature: "Upfront cost",
    agency: "$3,000 to $8,000+ before seeing anything",
    ringbase: "$450 flat only after approving your preview",
  },
  {
    feature: "Turnaround time",
    agency: "6 to 12 weeks of waiting and revisions",
    ringbase: "48 hours from approval to live domain",
  },
  {
    feature: "Sales meetings",
    agency: "Mandatory discovery calls & pitch decks",
    ringbase: "All over email around your job schedule",
  },
  {
    feature: "Mobile experience",
    agency: "Bloated themes, popups & tiny phone links",
    ringbase: "Fast mobile pages built for 1-tap calls",
  },
  {
    feature: "Domain ownership",
    agency: "Often bundled or locked inside agency account",
    ringbase: "Stays 100% in your own GoDaddy / Namecheap",
  },
  {
    feature: "Monthly care",
    agency: "$300 to $1,000/mo rigid retainer contracts",
    ringbase: "$49/mo hosting & small edits, cancel anytime",
  },
];

export function RingbaseComparison() {
  return (
    <section
      id="compare"
      className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
            Side-by-Side
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
            Why contractors skip traditional web agencies.
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E4E2DC]">
          <div className="hidden grid-cols-12 border-b border-[#E4E2DC] bg-[#F5F4F0] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#475569] sm:grid">
            <div className="col-span-3">Category</div>
            <div className="col-span-4">Typical Local Agency</div>
            <div className="col-span-5 text-[#0F172A]">Ringbase</div>
          </div>

          <div className="divide-y divide-[#E4E2DC]">
            {ROWS.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-6"
              >
                <div className="font-semibold text-sm text-[#0F172A] sm:col-span-3">
                  {row.feature}
                </div>
                <div className="flex items-start gap-2 text-sm text-[#64748B] sm:col-span-4">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                  <span>{row.agency}</span>
                </div>
                <div className="flex items-start gap-2 text-sm font-medium text-[#0F172A] sm:col-span-5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>{row.ringbase}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
