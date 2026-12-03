import Image from "next/image";

import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "navy" | "light";
  className?: string;
  priority?: boolean;
};

export function Logo({ variant = "navy", className, priority = false }: LogoProps) {
  return (
    <Image
      src={variant === "light" ? "/brand/hive-tech-logo-light.png" : "/brand/hive-tech-logo.png"}
      alt="Hive Tech Consultancy"
      width={1474}
      height={422}
      priority={priority}
      sizes="(max-width: 640px) 176px, (max-width: 1024px) 186px, 224px"
      className={cn("h-auto w-auto object-contain", className)}
    />
  );
}
