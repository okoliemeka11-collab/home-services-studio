interface RingbaseLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function RingbaseLogo({
  variant = "dark",
  className = "",
}: RingbaseLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#111315]";
  const markBg = variant === "light" ? "#FFFFFF" : "#111315";
  const dotColor = variant === "light" ? "#111315" : "#FFFFFF";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="7" fill={markBg} />
        <path
          d="M16 7.5A8.5 8.5 0 1 1 7.5 16"
          stroke="#D94E28"
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="3" fill={dotColor} />
      </svg>
      <span
        className={`text-[21px] font-bold tracking-[-0.03em] leading-none ${textColor}`}
      >
        Ringbase
      </span>
    </span>
  );
}
