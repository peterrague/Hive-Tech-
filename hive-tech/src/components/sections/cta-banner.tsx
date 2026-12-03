import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { HoneycombPattern } from "@/components/brand/honeycomb-pattern";
import { Button } from "@/components/ui/button";
import { healthCheckHref, siteConfig, whatsappUrl } from "@/lib/site";

type CtaBannerProps = {
  title?: string;
  description?: string;
};

export function CtaBanner({
  title = "Find out where your IT stands in 30 minutes.",
  description = "No sales pitch, no obligation. A plain-language look at your devices, network, backups and security — with the first three things to fix.",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy py-16 lg:py-24" aria-labelledby="cta-heading">
      <HoneycombPattern tone="dark" className="opacity-45" />
      <div className="container-hive relative">
        <div className="mx-auto max-w-3xl text-center">
          <CheckCircle2 className="mx-auto size-9 text-gold" aria-hidden="true" />
          <h2
            id="cta-heading"
            className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg" className="w-full sm:w-auto">
              <Link href={healthCheckHref}>
                Book Free IT Health Check <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg" className="w-full sm:w-auto">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>
          <p className="mt-6 text-xs text-white/55">
            {siteConfig.hours} · {siteConfig.location} · On-site across Nairobi & neighbouring counties
          </p>
        </div>
      </div>
    </section>
  );
}
