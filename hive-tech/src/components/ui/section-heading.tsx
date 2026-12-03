import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  inverted?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-deep",
          inverted && "text-gold-soft",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]",
          inverted && "text-white",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-slate-text sm:text-lg",
            inverted && "text-white/75",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
