const METRICS = [
  {
    value: "< 1.2s",
    label: "Mobile first paint target",
    sub: "Zero bloated preloaders or popup walls",
  },
  {
    value: "48 hrs",
    label: "Approval to live domain",
    sub: "Two quick DNS records on your registrar",
  },
  {
    value: "$450",
    label: "Flat one-time setup",
    sub: "Plus $49/mo hosting and edits once live",
  },
  {
    value: "100%",
    label: "Domain stays yours",
    sub: "GoDaddy, Namecheap, or Cloudflare",
  },
];

export function RingbaseProofStrip() {
  return (
    <section
      aria-label="Core studio guarantees"
      className="border-y border-[#E4E2DC] bg-white"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-[#E4E2DC] sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {METRICS.map((m, idx) => (
            <div
              key={m.label}
              className={`py-7 sm:py-9 ${
                idx % 2 === 1 ? "pl-5 sm:pl-6 lg:px-8" : "pr-5 sm:pr-6 lg:px-8"
              } ${idx === 0 ? "lg:pl-0" : ""} ${
                idx === METRICS.length - 1 ? "lg:pr-0" : ""
              }`}
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {m.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                {m.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                {m.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
