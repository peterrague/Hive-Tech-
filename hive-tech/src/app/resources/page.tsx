import type { Metadata } from "next";
import { ArrowRight, BookOpen, CalendarDays, FileText, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { healthCheckHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Practical IT guides for Kenyan SMEs, schools, clinics and SACCOs — cyber hygiene, data protection and managed IT basics.",
  alternates: { canonical: "/resources" },
};

const guides = [
  {
    icon: ShieldCheck,
    title: "Cyber hygiene basics for a small office",
    text: "MFA, patching, phishing awareness and the three settings that stop most incidents.",
  },
  {
    icon: FileText,
    title: "The Data Protection Act, 2019: what schools and clinics should do first",
    text: "A plain-language starting point for handling student and patient records.",
  },
  {
    icon: BookOpen,
    title: "Break-fix vs managed IT: which is costing you more?",
    text: "A simple way to compare the real cost of reactive support with a monthly retainer.",
  },
  {
    icon: CalendarDays,
    title: "A five-minute backup check you can do this week",
    text: "Why a backup that has never been restored is only a hope, not a plan.",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Plain-language IT guides, coming soon."
        description="We are writing short, practical notes for the people who run schools, clinics, SACCOs and small firms — not for IT specialists."
      >
        <Button asChild variant="gold" size="lg">
          <Link href={healthCheckHref}>
            Book Free IT Health Check <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-hive">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Four guides we&apos;re writing first
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-text">
            Short notes you can act on this week. Each one will be published here as it&apos;s ready.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {guides.map(({ icon: Icon, title, text }) => (
              <Card key={title}>
                <CardHeader>
                  <Icon className="size-6 text-gold-deep" aria-hidden="true" />
                  <CardTitle className="mt-2 text-lg">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-slate-text">{text}</p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    Guide in progress
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-10 text-sm text-slate-text">
            Need an answer now?{" "}
            <Link href="/faq" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4">
              Check the FAQ
            </Link>{" "}
            or ask us directly — we answer in plain language.
          </p>
        </div>
      </section>
    </>
  );
}
