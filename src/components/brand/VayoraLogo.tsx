import React from "react";

interface VayoraLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  showSubtext?: boolean;
  className?: string;
}

export function VayoraMonogram({
  variant = "dark",
  className = "w-8 h-8",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const primary = variant === "light" ? "#FFFFFF" : "#102C46";
  const accent = variant === "light" ? "#A7D8F5" : "#0964C6";

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Horizon arc */}
      <path
        d="M4 25.5C9.5 21.5 14.5 20.5 18 20.5C21.5 20.5 26.5 21.5 32 25.5"
        stroke={accent}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Stylized V journey path */}
      <path
        d="M7.5 9.5L18 27L28.5 9.5"
        stroke={primary}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* North/compass star accent */}
      <circle cx="18" cy="8.5" r="2" fill={accent} />
    </svg>
  );
}

export function VayoraLogo({
  variant = "dark",
  compact = false,
  showSubtext = true,
  className = "",
}: VayoraLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#102C46]";
  const subColor = variant === "light" ? "text-[#A7D8F5]" : "text-[#526577]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <VayoraMonogram variant={variant} className={compact ? "w-7 h-7" : "w-9 h-9"} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-bold tracking-[0.14em] ${
            compact ? "text-lg" : "text-xl"
          } ${textColor}`}
        >
          VAYORA
        </span>
        {showSubtext && !compact && (
          <span
            className={`text-[9.5px] font-medium tracking-[0.2em] uppercase mt-0.5 ${subColor}`}
          >
            Travel &amp; Experiences
          </span>
        )}
      </span>
    </span>
  );
}
