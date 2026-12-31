interface FieldwardLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function FieldwardLogo({
  variant = "dark",
  className = "",
}: FieldwardLogoProps) {
  const isLight = variant === "light";
  const boxFill = isLight ? "#FFFFFF" : "#0E1116";
  const fStroke = isLight ? "#0E1116" : "#FFFFFF";
  const wordColor = isLight ? "text-white" : "text-[#0E1116]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="7.5" fill={boxFill} />
        <path
          d="M9.5 23V9H21"
          stroke={fStroke}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.8 16.5H23L19 21.5"
          stroke="#2546F0"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-[19px] sm:text-[20px] font-bold tracking-[-0.035em] leading-none ${wordColor}`}
      >
        Fieldward
      </span>
    </span>
  );
}
