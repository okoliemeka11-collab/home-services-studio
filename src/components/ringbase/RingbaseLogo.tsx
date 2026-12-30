interface RingbaseLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function RingbaseLogo({
  variant = "dark",
  className = "",
}: RingbaseLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#0F172A]";
  const tileBg = variant === "light" ? "#FFFFFF" : "#0F172A";
  const ringStroke = "#EA580C";
  const coreDot = variant === "light" ? "#0F172A" : "#FFFFFF";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="28" height="28" rx="7" fill={tileBg} />
        <path
          d="M14 6.5A7.5 7.5 0 1 1 6.5 14"
          stroke={ringStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="2.7" fill={coreDot} />
      </svg>
      <span
        className={`text-[19px] font-bold tracking-[-0.03em] leading-none ${textColor}`}
      >
        Ringbase
      </span>
    </span>
  );
}
