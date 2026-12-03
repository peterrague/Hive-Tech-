import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatKES } from "@/lib/utils";
import { healthCheckHref, tiers } from "@/lib/site";

export function PricingCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tiers.map((tier) => {
        const featured = tier.key === "business";
        return (
          <Card
            key={tier.key}
            className={
              featured
                ? "relative border-2 border-gold shadow-[0_18px_45px_-28px_rgba(14,31,61,0.55)] md:-translate-y-2"
                : ""
            }
          >
            {featured ? (
              <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-deep">
                Most popular
              </span>
            ) : null}
            <CardHeader>
              <CardTitle className="text-xl">{tier.name}</CardTitle>
              <CardDescription>{tier.users}</CardDescription>
              <p className="pt-4 text-sm leading-relaxed text-slate-text">{tier.summary}</p>
            </CardHeader>
            <CardContent className="flex h-full flex-col">
              <p className="flex items-baseline gap-1.5">
                <span className="text-3xl font-bold tracking-tight text-navy">
                  KES {formatKES(tier.price)}
                </span>
                <span className="text-sm text-slate-text">/ month</span>
              </p>
              <p className="mt-1 text-xs text-slate-text">Excluding VAT</p>

              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                {tier.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-navy/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={featured ? "gold" : "outline"}
                className="mt-8 w-full"
              >
                <Link href={`${healthCheckHref}&plan=${tier.key}`}>
                  Start with a health check <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
