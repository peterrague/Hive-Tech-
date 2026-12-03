import { cn } from "@/lib/utils";

type HoneycombPatternProps = {
  className?: string;
  tone?: "light" | "dark";
};

/** Subtle honeycomb + circuit motif derived from the brand mark. */
export function HoneycombPattern({ className, tone = "light" }: HoneycombPatternProps) {
  const stroke = tone === "light" ? "#0E1F3D" : "#F5A524";

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      viewBox="0 0 900 620"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <pattern id={`hex-grid-${tone}`} width="108" height="94" patternUnits="userSpaceOnUse">
          <path
            d="M27 1h54l27 46-27 46H27L0 47z"
            stroke={stroke}
            strokeWidth="1.2"
            opacity="0.24"
          />
          <path
            d="M81 48h54l27 46-27 46H81L54 94z"
            stroke={stroke}
            strokeWidth="1.2"
            opacity="0.12"
          />
        </pattern>
      </defs>
      <rect width="900" height="620" fill={`url(#hex-grid-${tone})`} />
      <g stroke={stroke} strokeWidth="1.5" opacity="0.22">
        <path d="M640 40v92h64v86h-70" />
        <path d="M704 132h76v70" />
        <path d="M570 218h-64v74h58" />
        <path d="M780 318h-74v58" />
        <path d="M706 376v64h-88" />
      </g>
      <g fill={stroke} opacity="0.35">
        <circle cx="640" cy="40" r="4" />
        <circle cx="704" cy="132" r="5" />
        <circle cx="570" cy="218" r="4" />
        <circle cx="780" cy="318" r="5" />
        <circle cx="706" cy="440" r="4" />
      </g>
    </svg>
  );
}
