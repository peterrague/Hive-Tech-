import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs, healthCheckHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Practical answers about Hive Tech managed IT: response times, pricing, onboarding, data protection, AGPO, schools, clinics and SACCOs.",
  alternates: { canonical: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Straight answers for busy managers."
        description="If you are a principal, clinic manager, SACCO administrator or business owner, this is the practical stuff you probably want to know first."
      >
        <Button asChild variant="gold" size="lg">
          <Link href={healthCheckHref}>
            Book Free IT Health Check <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-hive grid gap-12 lg:grid-cols-[0.68fr_1fr]">
          <aside>
            <div className="rounded-2xl border border-line bg-cloud p-7 lg:sticky lg:top-28">
              <h2 className="text-xl font-bold text-navy">Still unsure?</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-text">
                The free 30-minute IT health check is the easiest next step. We look at
                what you have, explain the risks in plain language and suggest what to fix first.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-navy/85">
                <li>• No obligation</li>
                <li>• 30 minutes, call or on site</li>
                <li>• A clear first step, not a sales script</li>
              </ul>
              <Button asChild variant="navy" className="mt-6 w-full">
                <Link href={healthCheckHref}>Book a health check</Link>
              </Button>
              <p className="mt-4 text-xs text-slate-text">
                Or go straight to <Link href="/pricing" className="font-semibold text-navy underline decoration-gold underline-offset-4">published pricing</Link>.
              </p>
            </div>
          </aside>

          <div className="rounded-2xl border border-line bg-white px-6 shadow-[0_2px_16px_-8px_rgba(14,31,61,0.18)] sm:px-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
